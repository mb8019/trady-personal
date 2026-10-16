package kr.spring.recommend.service;

import java.text.NumberFormat;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.stereotype.Service;

import kr.spring.recommend.dao.RecommendMapper;
import kr.spring.recommend.vo.RecommendItemVO;
import kr.spring.recommend.vo.RecommendSellerVO;
import lombok.RequiredArgsConstructor;

/**
 * AI 추천 (거래 데이터 기반 규칙형 분석, 외부 AI API를 쓰지 않아 비용 없음)
 *
 * 1. 판매자 신뢰도: 가입 30일 이내면 '새로운 유저, 사기 주의', 거래 완료 3건 이상이면 '판매 경험이 많은 유저'
 *    거래 기록이 없는 판매자는 시세보다 싸게 올렸을 때만 사기 주의 (그 외에는 직거래 확인 안내만 — 경고가 너무 자주 뜨지 않도록)
 * 2. 가격: 같은 대분류에서 제목 키워드가 겹치는 비슷한 상품의 평균가와 비교 (없으면 같은 소분류 평균)
 *    평균보다 15% 넘게 비싸면 '비싼', 15% 넘게 싸면 '싼', 그 사이면 '비슷한' 가격
 */
@Service
@RequiredArgsConstructor
public class RecommendService {

    static final int NEW_USER_DAYS = 30;        // 가입 후 이 기간까지는 새로운 유저
    static final int EXPERIENCED_SALES = 3;     // 거래 완료가 이만큼 있으면 판매 경험이 많은 유저
    static final double PRICE_BAND = 0.15;      // 평균과 ±15% 안이면 비슷한 가격
    static final double TOO_CHEAP = -0.5;       // 평균의 절반 이하면 사기 주의 안내

    // 제목에서 비교에 쓰지 않는 흔한 말 (판매 문구 · 모델 꾸밈말)
    private static final Set<String> STOP_WORDS = Set.of(
            "판매", "판매합니다", "판매해요", "판매중", "팝니다", "팔아요", "팔아용", "급처", "급매", "중고",
            "새상품", "미개봉", "상품", "정품", "합니다", "입니다", "거의", "새것", "택포", "무료", "나눔",
            "구매", "삽니다", "프로", "미니", "맥스", "플러스", "울트라", "세트", "입문자용", "사용감");
    private static final Pattern WORD = Pattern.compile("[가-힣]{2,}|[a-zA-Z]{2,}");

    private final RecommendMapper recommendMapper;

    /** 가격 비교 결과 */
    record PriceCompare(long average, int count, double diff, String basis) {
        String level() {
            return diff > PRICE_BAND ? "high" : (diff < -PRICE_BAND ? "low" : "similar");
        }
        int percent() {
            return (int) Math.round(Math.abs(diff) * 100);
        }
    }

    /**
     * 상품 상세의 AI 추천
     * @param viewerNum 보고 있는 회원 번호 (비로그인이면 null)
     */
    public Map<String, Object> itemAdvice(Long itemNum, Long viewerNum) {
        Map<String, Object> res = new LinkedHashMap<>();
        RecommendItemVO item = recommendMapper.selectItem(itemNum);
        if (item == null) {
            res.put("found", false);
            return res;
        }
        boolean mine = viewerNum != null && viewerNum.equals(item.getSellerNum());
        List<Map<String, String>> lines = new ArrayList<>();
        // 가격 비교를 먼저 계산 (거래 기록이 없는 판매자의 사기 주의 여부에도 사용)
        PriceCompare pc = item.getPrice() > 0 ? comparePrice(item, new HashMap<>()) : null;
        boolean cheap = pc != null && "low".equals(pc.level());
        boolean warned = false;

        // 1 · 3. 판매자 신뢰도: 구매하려는 사람에게만 (판매자 본인 · 이미 거래 완료된 상품은 제외)
        if (!mine && item.getStatus() != 3) {
            RecommendSellerVO seller = recommendMapper.selectMemberStats(item.getSellerNum());
            if (seller != null) {
                if (seller.getJoinedDays() <= NEW_USER_DAYS) {
                    lines.add(line("warn", "새로운 유저가 올린 글입니다 (가입 " + (seller.getJoinedDays() + 1) + "일째). 사기에 조심하세요."));
                    warned = true;
                } else if (seller.getSoldCount() == 0 && cheap) {
                    lines.add(line("warn", "거래 기록이 없는 판매자가 평균보다 싸게 올린 글입니다. 사기에 조심하세요."));
                    warned = true;
                } else if (seller.getSoldCount() == 0) {
                    lines.add(line("info", "아직 거래 완료 기록이 없는 판매자예요. 만나서 물건을 확인하고 거래하세요."));
                } else if (seller.getSoldCount() >= EXPERIENCED_SALES) {
                    lines.add(line("good", "판매 경험이 많은 유저입니다 (거래 완료 " + seller.getSoldCount() + "건)."));
                } else {
                    lines.add(line("info", "거래 완료 " + seller.getSoldCount() + "건이 있는 판매자예요."));
                }
            }
        }

        // 2. 평균가 대비 가격: 판매자 · 구매자 모두
        if (item.getPrice() <= 0) {
            lines.add(line("info", "무료 나눔 상품이에요."));
        } else {
            if (pc == null) {
                // 이미 거래 완료된 상품은 '부족' 안내만 남으면 의미가 없어 생략
                if (item.getStatus() != 3) {
                    lines.add(line("info", "비교할 비슷한 상품이 아직 부족해 평균가를 계산하지 못했어요."));
                }
            } else {
                String avg = pc.basis() + " 평균가(약 " + won(pc.average()) + ")";
                switch (pc.level()) {
                    case "high" -> lines.add(line("price", avg + "보다 " + pc.percent() + "% 비싼 제품입니다."));
                    case "low" -> lines.add(line("price", avg + "보다 " + pc.percent() + "% 싼 제품입니다."));
                    default -> lines.add(line("price", avg + "과 비슷한 가격이에요."));
                }
                if (mine && item.getStatus() != 3) {
                    if ("high".equals(pc.level())) {
                        lines.add(line("tip", "가격을 조금 낮추면 더 빨리 거래될 수 있어요."));
                    } else if ("low".equals(pc.level())) {
                        lines.add(line("tip", "평균보다 싸게 올려서 빨리 거래될 가능성이 높아요."));
                    }
                } else if (!mine && item.getStatus() != 3 && pc.diff() <= TOO_CHEAP && !warned) {
                    lines.add(line("warn", "시세보다 지나치게 싸요. 선입금 요구 등 사기에 주의하세요."));
                }
            }
        }

        res.put("found", true);
        res.put("mine", mine);
        res.put("lines", lines);
        return res;
    }

    /** 마이페이지 AI 추천: 판매 · 구매 수, 판매 중인 물건의 평균 대비 가격 */
    public Map<String, Object> myAdvice(Long userNum) {
        Map<String, Object> res = new LinkedHashMap<>();
        RecommendSellerVO me = recommendMapper.selectMemberStats(userNum);
        int sold = me == null ? 0 : me.getSoldCount();
        int bought = me == null ? 0 : me.getBoughtCount();
        List<RecommendItemVO> onSale = recommendMapper.selectOnSale(userNum);

        double sum = 0;
        int compared = 0;
        RecommendItemVO priciest = null;
        double priciestDiff = 0;
        Map<Long, List<RecommendItemVO>> groups = new HashMap<>(); // 같은 대분류는 한 번만 조회
        for (RecommendItemVO item : onSale) {
            if (item.getPrice() <= 0) continue;
            PriceCompare pc = comparePrice(item, groups);
            if (pc == null) continue;
            sum += pc.diff();
            compared++;
            if (priciest == null || pc.diff() > priciestDiff) {
                priciest = item;
                priciestDiff = pc.diff();
            }
        }

        List<Map<String, String>> lines = new ArrayList<>();
        lines.add(line("count", "현재 판매한 물건은 " + sold + "건, 구매한 물건은 " + bought + "건이에요."));
        String level = "none";
        Integer percent = null;
        if (onSale.isEmpty()) {
            lines.add(line("info", "지금 판매 중인 물건은 없어요."));
        } else if (compared == 0) {
            lines.add(line("info", "판매 중인 물건 " + onSale.size() + "개는 비교할 비슷한 상품이 아직 부족해요."));
        } else {
            PriceCompare avg = new PriceCompare(0, compared, sum / compared, "");
            level = avg.level();
            percent = avg.percent();
            String who = "판매 중인 물건 " + onSale.size() + "개는 ";
            switch (level) {
                case "high" -> lines.add(line("price", who + "평균 대비 약 " + percent + "% 비싼 가격들로 판매 중입니다."));
                case "low" -> lines.add(line("price", who + "평균 대비 약 " + percent + "% 싼 가격들로 판매 중입니다."));
                default -> lines.add(line("price", who + "평균과 비슷한 가격들로 판매 중입니다."));
            }
            if (priciest != null && priciestDiff > PRICE_BAND) {
                lines.add(line("tip", "특히 '" + priciest.getTitle() + "'은(는) 평균보다 " + Math.round(priciestDiff * 100)
                        + "% 비싸요. 가격을 조금 낮추면 더 빨리 거래될 수 있어요."));
            }
        }

        res.put("sold", sold);
        res.put("bought", bought);
        res.put("onSale", onSale.size());
        res.put("compared", compared);
        res.put("level", level);
        res.put("percent", percent);
        res.put("lines", lines);
        return res;
    }

    /**
     * 평균가 비교: 같은 대분류에서 제목 키워드가 겹치는 비슷한 상품 → 없으면 같은 소분류 상품(2개 이상)
     * @return 비교할 상품이 없으면 null
     */
    PriceCompare comparePrice(RecommendItemVO item, Map<Long, List<RecommendItemVO>> groups) {
        List<RecommendItemVO> group = groups.computeIfAbsent(item.getTopCateNum(), recommendMapper::selectSameGroup);
        Set<String> words = keywords(item.getTitle());

        List<RecommendItemVO> similar = new ArrayList<>();
        List<RecommendItemVO> sameCate = new ArrayList<>();
        for (RecommendItemVO other : group) {
            if (other.getItemNum().equals(item.getItemNum())) continue;
            Set<String> shared = keywords(other.getTitle());
            shared.retainAll(words);
            if (!shared.isEmpty()) similar.add(other);
            if (other.getCateNum().equals(item.getCateNum())) sameCate.add(other);
        }

        if (!similar.isEmpty()) {
            return compare(item.getPrice(), similar, "비슷한 상품 " + similar.size() + "개");
        }
        // 대분류에 바로 등록된 상품(예: 전자제품)은 종류가 섞여 있어 평균이 의미 없으므로 소분류일 때만
        if (item.isSubCategory() && sameCate.size() >= 2) {
            return compare(item.getPrice(), sameCate, "같은 카테고리(" + item.getCateName() + ") 상품 " + sameCate.size() + "개");
        }
        return null;
    }

    private PriceCompare compare(long price, List<RecommendItemVO> list, String basis) {
        long total = 0;
        for (RecommendItemVO v : list) total += v.getPrice();
        long average = Math.round((double) total / list.size());
        return new PriceCompare(average, list.size(), (price - average) / (double) average, basis);
    }

    /** 제목 → 비교용 키워드 (한글 · 영문 2글자 이상, 흔한 판매 문구 제외) */
    static Set<String> keywords(String title) {
        Set<String> words = new HashSet<>();
        if (title == null) return words;
        Matcher m = WORD.matcher(title.toLowerCase(Locale.ROOT));
        while (m.find()) {
            String w = m.group();
            if (!STOP_WORDS.contains(w)) words.add(w);
        }
        return words;
    }

    private static Map<String, String> line(String type, String text) {
        Map<String, String> m = new LinkedHashMap<>();
        m.put("type", type);
        m.put("text", text);
        return m;
    }

    /** 평균가 표시: 1만 원 이상은 천 원 단위, 그 아래는 백 원 단위로 반올림 */
    private static String won(long value) {
        long unit = value >= 10_000 ? 1_000 : 100;
        long rounded = Math.round((double) value / unit) * unit;
        return NumberFormat.getNumberInstance(Locale.KOREA).format(rounded) + "원";
    }
}
