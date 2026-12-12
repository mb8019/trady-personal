import kr.dogfoot.hwplib.reader.HWPReader;
import kr.dogfoot.hwplib.writer.HWPWriter;
import kr.dogfoot.hwplib.object.HWPFile;
import kr.dogfoot.hwplib.object.bodytext.Section;
import kr.dogfoot.hwplib.object.bodytext.paragraph.*;
import kr.dogfoot.hwplib.object.bodytext.paragraph.text.*;
import kr.dogfoot.hwplib.object.bodytext.control.*;
import kr.dogfoot.hwplib.object.bodytext.control.table.*;
import kr.dogfoot.hwplib.object.bodytext.control.gso.*;
import kr.dogfoot.hwplib.object.bodytext.control.gso.shapecomponent.*;
import kr.dogfoot.hwplib.object.bodytext.control.gso.shapecomponent.renderingnfo.*;
import kr.dogfoot.hwplib.object.docinfo.*;
import kr.dogfoot.hwplib.object.docinfo.bindata.*;
import kr.dogfoot.hwplib.object.docinfo.tabdef.*;
import kr.dogfoot.hwplib.object.docinfo.borderfill.BorderType;
import com.google.gson.*;
import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.nio.file.*;
import java.util.*;

/**
 * Builds a report .hwp by reusing the paragraphs, tables and pictures of a template .hwp
 * as prototypes (so every font, border and spacing stays exactly as in the template)
 * and filling them with the content of a JSON spec.
 *
 * usage: java Build <template.hwp> <spec.json> <out.hwp>
 */
public class Build {
  static HWPFile f;
  static Section sec;
  static Paragraph[] T; // pristine clones of the template paragraphs, by index
  static JsonObject spec;
  static int tocParaShapeId = -1;
  static List<String> warnings = new ArrayList<>();

  public static void main(String[] a) throws Exception {
    f = HWPReader.fromFile(a[0]);
    spec = JsonParser.parseString(Files.readString(Path.of(a[1]))).getAsJsonObject();
    sec = f.getBodyText().getSectionList().get(0);
    T = new Paragraph[sec.getParagraphCount()];
    for (int i = 0; i < T.length; i++) T[i] = sec.getParagraph(i).clone();

    images();
    cover(spec.getAsJsonObject("cover"));
    infoTable(spec.getAsJsonObject("info"));          // paragraph 53 (before indices shift)
    // body: everything after "1. 서론" (paragraph 55) is regenerated
    int firstBody = 56;
    while (sec.getParagraphCount() > firstBody) sec.deleteParagraph(sec.getParagraphCount() - 1);
    for (JsonElement e : spec.getAsJsonArray("body")) block(e.getAsJsonObject());
    toc(spec.getAsJsonArray("toc"));                    // paragraphs 26..52
    summary(spec.getAsJsonObject("summary"));
    // drop cover blank lines (highest index first) so a cover photo still fits on one page
    JsonObject cv = spec.getAsJsonObject("cover");
    if (cv.has("drop")) {
      List<Integer> d = new ArrayList<>();
      for (JsonElement e : cv.getAsJsonArray("drop")) d.add(e.getAsInt());
      d.sort(Collections.reverseOrder());
      for (int i : d) sec.deleteParagraph(i);
    }
    // the last paragraph of a section must carry the "last in list" flag; autosetter handles it
    HWPWriter.toFile(f, a[2]);
    for (String w : warnings) System.err.println("WARN " + w);
    System.out.println("ok " + a[2]);
  }

  // ---------------------------------------------------------------- text helpers
  static List<Object[]> runs(JsonElement e, int defaultCs) {
    List<Object[]> out = new ArrayList<>();
    if (e == null || e.isJsonNull()) return out;
    if (e.isJsonPrimitive()) { out.add(new Object[]{e.getAsString(), defaultCs}); return out; }
    for (JsonElement r : e.getAsJsonArray()) {
      JsonArray ra = r.getAsJsonArray();
      out.add(new Object[]{ra.get(0).getAsString(), ra.size() > 1 ? ra.get(1).getAsInt() : defaultCs});
    }
    return out;
  }

  /** Replace all text of a paragraph that has no controls. Empty runs => empty paragraph. */
  static void setRuns(Paragraph p, List<Object[]> rs) throws Exception {
    int firstCs = rs.isEmpty() ? firstCs(p) : (int) rs.get(0)[1];
    StringBuilder all = new StringBuilder();
    for (Object[] r : rs) all.append((String) r[0]);
    p.deleteText();
    p.deleteCharShape();
    p.createCharShape();
    if (all.length() == 0) {
      p.getCharShape().addParaCharShape(0, firstCs);
    } else {
      p.createText();
      int pos = 0;
      for (Object[] r : rs) {
        String s = (String) r[0];
        if (s.isEmpty()) continue;
        p.getCharShape().addParaCharShape(pos, (int) r[1]);
        p.getText().addString(s);
        pos += s.length();
      }
    }
    p.deleteLineSeg();
    p.deleteRangeTag();
  }

  static List<Object[]> one(String s, int cs) { List<Object[]> l = new ArrayList<>(); l.add(new Object[]{s, cs}); return l; }

  static int firstCs(Paragraph p) {
    if (p.getCharShape() == null || p.getCharShape().getPositonShapeIdPairList().isEmpty()) return 0;
    return (int) p.getCharShape().getPositonShapeIdPairList().get(0).getShapeId();
  }

  /** Replace the plain characters in front of the first control char, keeping controls. */
  static void setLeadingText(Paragraph p, String s) throws Exception {
    ArrayList<HWPChar> cl = p.getText().getCharList();
    int i = 0;
    while (i < cl.size() && cl.get(i).getType() == HWPCharType.Normal) i++;
    for (int k = 0; k < i; k++) cl.remove(0);
    p.getText().insertString(0, s);
  }

  // ---------------------------------------------------------------- cover
  static void cover(JsonObject c) throws Exception {
    // paragraph 5: boxed project name
    ControlTable t = (ControlTable) sec.getParagraph(5).getControlList().get(0);
    Cell cell = t.getRowList().get(0).getCellList().get(0);
    setRuns(cell.getParagraphList().getParagraph(0), List.of(new Object[]{"프로젝트명 : ", 27}, new Object[]{c.get("name").getAsString(), 31}));
    setRuns(cell.getParagraphList().getParagraph(1), one(c.get("subtitle").getAsString(), 31));
    setRuns(sec.getParagraph(14), one(c.get("school").getAsString(), 31));
    if (c.has("extra")) setRuns(sec.getParagraph(15), one(c.get("extra").getAsString(), 31));
    setRuns(sec.getParagraph(17), one(c.get("participants").getAsString(), 32));
    setRuns(sec.getParagraph(21), one(c.get("date").getAsString(), 31));
    sec.getParagraph(5).deleteLineSeg();
    // optional cover photo: the picture paragraph is copied from a document the user edited in Hangul
    if (c.has("photo")) {
      JsonObject ph = c.getAsJsonObject("photo");
      HWPFile src = HWPReader.fromFile(ph.get("from").getAsString());
      Paragraph sp = src.getBodyText().getSectionList().get(0).getParagraph(ph.get("srcPara").getAsInt()).clone();
      int at = ph.get("para").getAsInt();
      Paragraph tp = sec.getParagraph(at);
      sp.getHeader().setParaShapeId(tp.getHeader().getParaShapeId());
      sp.getHeader().setStyleId(tp.getHeader().getStyleId());
      int cs = firstCs(tp);
      sp.deleteCharShape(); sp.createCharShape(); sp.getCharShape().addParaCharShape(0, cs);
      for (Control k : sp.getControlList()) if (k instanceof ControlPicture)
        setPicture((ControlPicture) k, ph.get("id").getAsInt(), ph.get("width").getAsInt(), "");
      sp.deleteLineSeg(); sp.deleteRangeTag();
      sec.deleteParagraph(at);
      sec.insertParagraph(at, sp);
    }
  }

  // ---------------------------------------------------------------- info table (page 1)
  static void infoTable(JsonObject spec) throws Exception {
    Paragraph p = sec.getParagraph(53);
    // floating team photo (top-right, over the photo cell): replace it, or drop it when none is given
    int picIdx = -1;
    for (int i = 0; i < p.getControlList().size(); i++) if (p.getControlList().get(i) instanceof ControlPicture) picIdx = i;
    boolean inCell = spec.has("photo") && spec.getAsJsonObject("photo").has("cell");
    if (picIdx >= 0 && spec.has("photo") && !inCell) {
      JsonObject ph = spec.getAsJsonObject("photo");
      ControlPicture pic = (ControlPicture) p.getControlList().get(picIdx);
      int id = ph.get("id").getAsInt();
      int[] px = imgPx.get(id);
      int h = ph.get("height").getAsInt(), w = (int) Math.round((double) h * px[0] / px[1]);
      setPicture(pic, id, w, "");
      pic.getHeader().setxOffset(ph.get("x").getAsLong() + (ph.get("boxWidth").getAsLong() - w) / 2);
    } else if (picIdx >= 0) {
      p.getControlList().remove(picIdx);
      ArrayList<HWPChar> cl = p.getText().getCharList();
      int ext = -1;
      for (int i = 0; i < cl.size(); i++) if (cl.get(i).getType() == HWPCharType.ControlExtend) { ext++; if (ext == picIdx) { cl.remove(i); break; } }
    }
    ControlTable proto = null; int ti = -1;
    for (int i = 0; i < p.getControlList().size(); i++) if (p.getControlList().get(i) instanceof ControlTable) { proto = (ControlTable) p.getControlList().get(i); ti = i; }
    ControlTable nt = buildTable(proto, spec);
    p.getControlList().set(ti, nt);
    if (inCell) {
      // photo inside the photo cell: an inline (treat-as-char) picture paragraph copied from a Hangul-saved file
      JsonObject ph = spec.getAsJsonObject("photo");
      JsonArray rc = ph.getAsJsonArray("cell");
      Cell target = null;
      for (Row r : nt.getRowList()) for (Cell c : r.getCellList())
        if (c.getListHeader().getRowIndex() == rc.get(0).getAsInt() && c.getListHeader().getColIndex() == rc.get(1).getAsInt()) target = c;
      Paragraph tp = target.getParagraphList().getParagraph(0);
      HWPFile src = HWPReader.fromFile(ph.get("from").getAsString());
      Paragraph sp = src.getBodyText().getSectionList().get(0).getParagraph(ph.get("srcPara").getAsInt()).clone();
      ArrayList<HWPChar> cl = sp.getText().getCharList();
      while (!cl.isEmpty() && cl.get(0).getType() == HWPCharType.Normal) cl.remove(0);
      while (!cl.isEmpty() && cl.get(cl.size() - 1).getType() == HWPCharType.Normal) cl.remove(cl.size() - 1);
      sp.getHeader().setParaShapeId(tp.getHeader().getParaShapeId());
      sp.getHeader().setStyleId(tp.getHeader().getStyleId());
      int cs = firstCs(tp);
      sp.deleteCharShape(); sp.createCharShape(); sp.getCharShape().addParaCharShape(0, cs);
      int id = ph.get("id").getAsInt();
      int[] px = imgPx.get(id);
      int w = (int) Math.round((double) ph.get("height").getAsInt() * px[0] / px[1]);
      for (Control k : sp.getControlList()) if (k instanceof ControlPicture) setPicture((ControlPicture) k, id, w, "");
      sp.deleteLineSeg(); sp.deleteRangeTag();
      target.getParagraphList().deleteParagraph(0);
      target.getParagraphList().insertParagraph(0, sp);
    }
    p.deleteLineSeg();
  }

  // ---------------------------------------------------------------- body blocks
  static void block(JsonObject b) throws Exception {
    String t = b.get("t").getAsString();
    switch (t) {
      case "para": {
        Paragraph p = T[b.get("proto").getAsInt()].clone();
        setRuns(p, runs(b.get("runs"), firstCs(p)));
        if (b.has("ps")) p.getHeader().setParaShapeId(b.get("ps").getAsInt());
        p.getHeader().getDivideSort().setDividePage(b.has("pageBreak") && b.get("pageBreak").getAsBoolean());
        add(p);
        break;
      }
      case "table": {
        Paragraph p = T[b.get("proto").getAsInt()].clone();
        ControlTable proto = null; int ti = -1;
        for (int i = 0; i < p.getControlList().size(); i++) if (p.getControlList().get(i) instanceof ControlTable) { proto = (ControlTable) p.getControlList().get(i); ti = i; }
        p.getControlList().set(ti, buildTable(proto, b));
        if (b.has("lead")) setLeadingText(p, b.get("lead").getAsString());
        if (b.has("ps")) p.getHeader().setParaShapeId(b.get("ps").getAsInt());
        p.getHeader().getDivideSort().setDividePage(b.has("pageBreak") && b.get("pageBreak").getAsBoolean());
        p.deleteLineSeg();
        add(p);
        break;
      }
      case "fig": {
        Paragraph p = T[b.get("proto").getAsInt()].clone();
        JsonArray imgs = b.getAsJsonArray("images");
        int k = 0;
        for (Control c : p.getControlList()) if (c instanceof ControlPicture) {
          if (k >= imgs.size()) throw new RuntimeException("prototype has more pictures than images");
          JsonObject im = imgs.get(k++).getAsJsonObject();
          setPicture((ControlPicture) c, im.get("id").getAsInt(), im.get("width").getAsInt(), im.get("caption").getAsString());
        }
        if (k != imgs.size()) throw new RuntimeException("image count mismatch for proto " + b.get("proto"));
        if (b.has("ps")) p.getHeader().setParaShapeId(b.get("ps").getAsInt());
        p.getHeader().getDivideSort().setDividePage(false);
        p.deleteLineSeg();
        add(p);
        break;
      }
      default: throw new RuntimeException("unknown block " + t);
    }
  }

  static void add(Paragraph p) {
    sec.insertParagraph(sec.getParagraphCount(), p);
  }

  // ---------------------------------------------------------------- tables
  /**
   * spec: { cols:[w...], rows:[minH...], from: optional default proto cell [r,c],
   *         cells:[{r,c,rs,cs,from:[r,c],paras:[runs...],bf,ps,va}] }
   * Every new cell is a clone of a template cell (borders, fill, margins, paragraph style).
   */
  static ControlTable buildTable(ControlTable proto, JsonObject spec) throws Exception {
    ControlTable t = (ControlTable) proto.clone();
    Map<String, Cell> protoCells = new HashMap<>();
    for (Row r : proto.getRowList()) for (Cell c : r.getCellList())
      protoCells.put(c.getListHeader().getRowIndex() + "," + c.getListHeader().getColIndex(), c);

    JsonArray cols = spec.getAsJsonArray("cols");
    int nCols = cols.size();
    long[] colW = new long[nCols];
    for (int i = 0; i < nCols; i++) colW[i] = cols.get(i).getAsLong();
    JsonArray rowsMin = spec.getAsJsonArray("rows");
    int nRows = rowsMin.size();
    long[] rowH = new long[nRows];
    for (int i = 0; i < nRows; i++) rowH[i] = rowsMin.get(i).getAsLong();

    List<Cell> built = new ArrayList<>();
    List<long[]> needs = new ArrayList<>(); // {r, rs, neededHeight}
    for (JsonElement ce : spec.getAsJsonArray("cells")) {
      JsonObject cs = ce.getAsJsonObject();
      int r = cs.get("r").getAsInt(), c = cs.get("c").getAsInt();
      int rs = cs.has("rs") ? cs.get("rs").getAsInt() : 1, csp = cs.has("cs") ? cs.get("cs").getAsInt() : 1;
      JsonArray from = cs.has("from") ? cs.getAsJsonArray("from") : spec.getAsJsonArray("from");
      Cell pc = protoCells.get(from.get(0).getAsInt() + "," + from.get(1).getAsInt());
      if (pc == null) throw new RuntimeException("no proto cell " + from);
      Cell cell = pc.clone();
      ListHeaderForCell lh = cell.getListHeader();
      lh.setRowIndex(r); lh.setColIndex(c); lh.setRowSpan(rs); lh.setColSpan(csp);
      long w = 0; for (int i = c; i < c + csp; i++) w += colW[i];
      lh.setWidth(w);
      if (cs.has("bf")) lh.setBorderFillId(cs.get("bf").getAsInt());
      if (cs.has("margin")) { JsonArray m = cs.getAsJsonArray("margin"); lh.setLeftMargin(m.get(0).getAsInt()); lh.setRightMargin(m.get(1).getAsInt()); lh.setTopMargin(m.get(2).getAsInt()); lh.setBottomMargin(m.get(3).getAsInt()); }
      Paragraph pp = pc.getParagraphList().getParagraph(0);
      int defCs = cs.has("csId") ? cs.get("csId").getAsInt() : firstCs(pp);
      ParagraphList pl = cell.getParagraphList();
      pl.deleteAllParagraphs();
      JsonArray paras = cs.getAsJsonArray("paras");
      long contentH = 0;
      long avail = w - lh.getLeftMargin() - lh.getRightMargin();
      for (JsonElement pe : paras) {
        Paragraph np = pp.clone();
        if (np.getControlList() != null) np.getControlList().clear();
        List<Object[]> rr = runs(pe, defCs);
        setRuns(np, rr);
        if (cs.has("ps")) np.getHeader().setParaShapeId(cs.get("ps").getAsInt());
        np.getHeader().getDivideSort().setValue((short) 0);
        pl.addParagraph(np);
        contentH += paraHeight(np, rr, avail);
      }
      lh.setParaCount(pl.getParagraphCount());
      long need = contentH + lh.getTopMargin() + lh.getBottomMargin();
      if (cs.has("minH")) need = Math.max(need, cs.get("minH").getAsLong());
      needs.add(new long[]{r, rs, need});
      built.add(cell);
    }
    // grow rows to fit content (single-row cells first, then spanning cells on their last row)
    for (long[] n : needs) if (n[1] == 1) rowH[(int) n[0]] = Math.max(rowH[(int) n[0]], n[2]);
    for (long[] n : needs) if (n[1] > 1) {
      long sum = 0; for (int i = (int) n[0]; i < n[0] + n[1]; i++) sum += rowH[i];
      if (sum < n[2]) rowH[(int) (n[0] + n[1] - 1)] += n[2] - sum;
    }
    for (Cell c : built) {
      ListHeaderForCell lh = c.getListHeader();
      long h = 0; for (int i = lh.getRowIndex(); i < lh.getRowIndex() + lh.getRowSpan(); i++) h += rowH[i];
      lh.setHeight(h);
    }
    // assemble rows
    t.getRowList().clear();
    Table tb = t.getTable();
    tb.getCellCountOfRowList().clear();
    for (int r = 0; r < nRows; r++) {
      Row row = t.addNewRow();
      List<Cell> inRow = new ArrayList<>();
      for (Cell c : built) if (c.getListHeader().getRowIndex() == r) inRow.add(c);
      inRow.sort(Comparator.comparingInt(c -> c.getListHeader().getColIndex()));
      row.getCellList().addAll(inRow);
      tb.addCellCountOfRow(inRow.size());
    }
    tb.setRowCount(nRows);
    tb.setColumnCount(nCols);
    tb.getZoneInfoList().clear();
    long tw = 0; for (long w : colW) tw += w;
    long th = 0; for (long h : rowH) th += h;
    t.getHeader().setWidth(tw);
    t.getHeader().setHeight(th);
    return t;
  }

  // rough text metrics (맑은 고딕-like): em widths per character class
  static double charEm(char ch) {
    if (ch >= 0xAC00 && ch <= 0xD7A3) return 0.93;
    if (ch >= 0x3130 && ch <= 0x318F) return 0.93;
    if (ch >= 0x4E00 && ch <= 0x9FFF) return 1.0;
    if (ch == ' ') return 0.30;
    if (ch >= '0' && ch <= '9') return 0.56;
    if (ch >= 'A' && ch <= 'Z') return 0.64;
    if (ch >= 'a' && ch <= 'z') return 0.52;
    if (".,:;'!|".indexOf(ch) >= 0) return 0.28;
    if ("()[]{}·-/\"".indexOf(ch) >= 0) return 0.38;
    if (ch == '●' || ch == '→' || ch == '↔' || ch == '%' || ch == '~') return 0.9;
    return 0.7;
  }

  static long paraHeight(Paragraph p, List<Object[]> rs, long avail) {
    ParaShape ps = f.getDocInfo().getParaShapeList().get(p.getHeader().getParaShapeId());
    double maxSize = 0, width = 0;
    for (Object[] r : rs) {
      CharShape cs = f.getDocInfo().getCharShapeList().get((int) r[1]);
      double size = cs.getBaseSize();
      maxSize = Math.max(maxSize, size);
      for (char ch : ((String) r[0]).toCharArray()) width += charEm(ch) * size * cs.getRatios().getHangul() / 100.0;
    }
    if (maxSize == 0) maxSize = f.getDocInfo().getCharShapeList().get(firstCs(p)).getBaseSize();
    long availText = avail - ps.getLeftMargin() - ps.getRightMargin();
    int lines = Math.max(1, (int) Math.ceil(width * 1.06 / Math.max(1, availText)));
    double lh;
    String sort = ps.getProperty1().getLineSpaceSort().toString();
    if (sort.startsWith("Fixed")) lh = ps.getLineSpace() / 2.0;
    else if (sort.startsWith("Ratio")) lh = maxSize * ps.getLineSpace() / 100.0;
    else lh = maxSize * 1.6;
    return (long) (lines * lh + ps.getTopParaSpace() / 2.0 + ps.getBottomParaSpace() / 2.0);
  }

  // ---------------------------------------------------------------- pictures
  static Map<Integer, int[]> imgPx = new HashMap<>();

  static void images() throws Exception {
    DocInfo di = f.getDocInfo();
    di.getBinDataList().clear();
    f.getBinData().getEmbeddedBinaryDataList().clear();
    for (JsonElement e : spec.getAsJsonArray("images")) {
      JsonObject im = e.getAsJsonObject();
      int id = im.get("id").getAsInt();
      Path path = Path.of(im.get("path").getAsString());
      byte[] data = Files.readAllBytes(path);
      BufferedImage bi = ImageIO.read(path.toFile());
      imgPx.put(id, new int[]{bi.getWidth(), bi.getHeight()});
      String ext = path.getFileName().toString().replaceAll(".*\\.", "").toLowerCase();
      BinData bd = di.addNewBinData();
      bd.getProperty().setType(BinDataType.Embedding);
      bd.getProperty().setCompress(BinDataCompress.NoCompress);
      bd.getProperty().setState(BinDataState.NotAccess);
      bd.setBinDataID(id);
      bd.setExtensionForEmbedding(ext);
      f.getBinData().addNewEmbeddedBinaryData(String.format("BIN%04X.%s", id, ext), data, BinDataCompress.NoCompress);
    }
  }

  static void setPicture(ControlPicture pic, int binId, int width, String caption) throws Exception {
    int[] px = imgPx.get(binId);
    if (px == null) throw new RuntimeException("no image " + binId);
    int w = width, h = (int) Math.round((double) width * px[1] / px[0]);
    var hd = pic.getHeader();
    hd.setWidth(w); hd.setHeight(h);
    ShapeComponent sc = pic.getShapeComponent();
    sc.setOffsetX(0); sc.setOffsetY(0);
    sc.setWidthAtCreate(w); sc.setHeightAtCreate(h);
    sc.setWidthAtCurrent(w); sc.setHeightAtCurrent(h);
    sc.setRotateAngle(0); sc.setRotateXCenter(w / 2); sc.setRotateYCenter(h / 2);
    RenderingInfo ri = sc.getRenderingInfo();
    identity(ri.getTranslationMatrix());
    for (ScaleRotateMatrixPair pr : ri.getScaleRotateMatrixPairList()) { identity(pr.getScaleMatrix()); identity(pr.getRotateMatrix()); }
    var scp = pic.getShapeComponentPicture();
    scp.getLeftTop().setX(0); scp.getLeftTop().setY(0);
    scp.getRightTop().setX(w); scp.getRightTop().setY(0);
    scp.getLeftBottom().setX(0); scp.getLeftBottom().setY(h);
    scp.getRightBottom().setX(w); scp.getRightBottom().setY(h);
    scp.setLeftAfterCutting(0); scp.setTopAfterCutting(0);
    scp.setRightAfterCutting(px[0] * 75); scp.setBottomAfterCutting(px[1] * 75);
    scp.setImageWidth(px[0] * 75L); scp.setImageHeight(px[1] * 75L);
    scp.getPictureInfo().setBinItemID(binId);
    if (pic.getCaption() != null) {
      pic.getCaption().getListHeader().setTextWidth(w);
      Paragraph cp = pic.getCaption().getParagraphList().getParagraph(0);
      setRuns(cp, one(caption, firstCs(cp)));
    }
  }

  static void identity(Matrix m) {
    double[] id = {1, 0, 0, 0, 1, 0};
    for (int i = 0; i < 6; i++) m.setValue(i, id[i]);
  }

  // ---------------------------------------------------------------- table of contents
  static void toc(JsonArray items) throws Exception {
    // right-aligned tab with dot leader, added as a new tab definition + paragraph shape
    DocInfo di = f.getDocInfo();
    TabDef td = di.addNewTabDef();
    TabInfo tab = td.addNewTabInfo();
    JsonObject cfg = spec.getAsJsonObject("tocTab");
    tab.setPosition(cfg.get("pos").getAsLong());
    tab.setTabSort(TabSort.Right);
    tab.setFillSort(BorderType.Dot);
    int tabDefId = di.getTabDefList().size() - 1;
    ParaShape base = di.getParaShapeList().get(5);
    ParaShape ps = base.clone();
    di.getParaShapeList().add(ps);
    ps.setTabDefId(tabDefId);
    tocParaShapeId = di.getParaShapeList().size() - 1;

    // template TOC body = paragraphs 26..52 (27 paragraphs)
    for (int k = 0; k < 27; k++) sec.deleteParagraph(26);
    int at = 26;
    Paragraph tabSrc = findTabChar();
    for (JsonElement e : items) {
      JsonObject it = e.getAsJsonObject();
      Paragraph p = T[27].clone();
      String text = it.has("text") ? it.get("text").getAsString() : "";
      setRuns(p, text.isEmpty() ? List.of() : one(text, 19));
      if (it.has("page")) {
        // append an inline tab char cloned from the template, then the page number
        HWPCharControlInline tc = (HWPCharControlInline) tabCharClone(tabSrc);
        String page = it.get("page").getAsString();
        CharShape tcs = f.getDocInfo().getCharShapeList().get(19);
        double used = 0;
        for (char ch : (text + page).toCharArray()) used += charEm(ch) * tcs.getBaseSize();
        long width = Math.max(600, cfg.get("pos").getAsLong() / 2 - (long) used); // TabDef positions are stored doubled
        byte[] add = new byte[12];
        add[0] = (byte) (width & 0xff); add[1] = (byte) ((width >> 8) & 0xff);
        add[2] = (byte) ((width >> 16) & 0xff); add[3] = (byte) ((width >> 24) & 0xff);
        add[4] = 3; // leader: dot
        add[5] = 2; // type: right
        tc.setAddition(add);
        p.getText().getCharList().add(tc);
        p.getText().addString(page);
        p.getHeader().setParaShapeId(tocParaShapeId);
      }
      sec.insertParagraph(at++, p);
    }
  }

  static Paragraph findTabChar() {
    for (Paragraph p : T) {
      if (p.getControlList() == null) continue;
      for (Control c : p.getControlList()) if (c instanceof ControlTable)
        for (Row r : ((ControlTable) c).getRowList()) for (Cell cell : r.getCellList())
          for (Paragraph cp : cell.getParagraphList().getParagraphs())
            if (cp.getText() != null) for (HWPChar ch : cp.getText().getCharList())
              if (ch.getType() == HWPCharType.ControlInline && ch.getCode() == 9) return cp;
    }
    throw new RuntimeException("no tab char in template");
  }

  static HWPChar tabCharClone(Paragraph src) throws Exception {
    for (HWPChar ch : src.getText().getCharList())
      if (ch.getType() == HWPCharType.ControlInline && ch.getCode() == 9) return ((HWPCharControlInline) ch).clone();
    throw new RuntimeException("tab char missing");
  }

  // ---------------------------------------------------------------- metadata
  static void summary(JsonObject s) {
    var si = f.getSummaryInformation();
    if (si == null) return;
    si.setTitle(s.get("title").getAsString());
    si.setSubject(s.get("subject").getAsString());
    si.setAuthor(s.get("author").getAsString());
    si.setLastAuthor(s.get("author").getAsString());
    si.setKeywords(s.get("keywords").getAsString());
    si.setComments("");
  }
}
