package kr.spring.util;

import java.awt.Graphics2D;
import java.awt.Image;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

import javax.imageio.ImageIO;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;

@Slf4j
public class FileUtil {
	/*
	 * 업로드 파일 저장 폴더 (/assets/upload/** 주소로 제공, AppConfig 참고)
	 * jar로 실행하면 getRealPath가 실행할 때마다 새로 생기는 임시 폴더를 가리켜 저장이 실패하거나 재배포 때 사라졌음.
	 * 그래서 jar 밖의 고정 폴더에 저장: 환경 변수 TRADY_UPLOAD_DIR, 없으면 홈 폴더의 trady-upload
	 */
	private static final File UPLOAD_DIR = resolveUploadDir();
	// 게시글 · 프로필 사진으로 받을 수 있는 확장자 (그 밖의 파일이 /assets/upload 로 제공되지 않도록)
	private static final Set<String> IMAGE_EXT = Set.of(".jpg", ".jpeg", ".png", ".gif", ".webp");

	private static File resolveUploadDir() {
		String dir = System.getenv("TRADY_UPLOAD_DIR");
		if (dir == null || dir.isBlank()) dir = System.getProperty("user.home") + File.separator + "trady-upload";
		File f = new File(dir);
		f.mkdirs();
		return f;
	}

	public static File getUploadDir() {
		return UPLOAD_DIR;
	}

	/** 이미지 파일(확장자 기준)인지 */
	public static boolean isImage(MultipartFile file) {
		return file != null && IMAGE_EXT.contains(extension(file.getOriginalFilename()));
	}

	private static String extension(String name) {
		if (name == null || name.lastIndexOf('.') < 0) return "";
		return name.substring(name.lastIndexOf('.')).toLowerCase(Locale.ROOT);
	}

	//파일 업로드 처리
	public static String createFile(HttpServletRequest request,MultipartFile file) throws IllegalStateException, IOException{
		String filename = null;
		if(file!=null && !file.isEmpty()) {
			if (!isImage(file)) throw new IllegalArgumentException("이미지 파일만 올릴 수 있습니다.");
			//파일명이 중복되지 않도록 파일명 변경 (확장자만 유지)
			filename = UUID.randomUUID() + extension(file.getOriginalFilename());
			file.transferTo(new File(UPLOAD_DIR, filename));
		}
		return filename;
	}
	//파일 삭제
	public static void removeFile(HttpServletRequest request, String filename) {
		if(filename!=null) {
			File file = new File(UPLOAD_DIR, new File(filename).getName());
			if(file.exists()) file.delete();
		}
	}
	public static String createThumbnail(HttpServletRequest request, String uploadedFile,int thumbnailWidth, int thumbnailHeight){
		String path = UPLOAD_DIR.getPath();
		String thumbnailFile = "s" + uploadedFile;
		int index = uploadedFile.lastIndexOf(".");
		if(index !=-1){//썸네일의 확장자는 jpg로 변경
			thumbnailFile = "s_" + uploadedFile.substring(0,index) + ".jpg";
		}

		FileInputStream fs = null; 
		try { 
			fs = new FileInputStream(path+"/"+uploadedFile);
			BufferedImage im = ImageIO.read(fs);

			int width;
			int height;

			if(thumbnailHeight == 0){//높이를 0으로 지정했을 경우 넓이를 

				int radio = im.getWidth() / thumbnailWidth;//축소할 비율을 구함

				width = thumbnailWidth;
				height = im.getHeight() / radio;
			}else{
				width = thumbnailWidth;
				height = thumbnailHeight;
			}

			BufferedImage thumb = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
			Graphics2D 	g2 = thumb.createGraphics();

			g2.drawImage(im.getScaledInstance(width, height, Image.SCALE_SMOOTH), 0, 0, width, height, null);
			ImageIO.write(thumb, "jpg", new File(path,thumbnailFile));
		} catch (IOException e) {
			e.printStackTrace();
		}finally{
			if(fs!=null)try {fs.close();} catch (IOException e) {}
		}
		return thumbnailFile;
	}
		
	//지정한 경로의 파일을 읽어들여 byte 배열로 변환
	public static byte[] getBytes(String path) {
		FileInputStream fis = null;
		byte[] readbyte = null;
		try {
			fis = new FileInputStream(path);
			readbyte = new byte[fis.available()]; 
			fis.read(readbyte);
		} catch (Exception e) {
			log.error("<<파일 변환 오류>> : {}",e.toString());
		}finally {
			if(fis!=null)try {fis.close();}catch(IOException e) {}
		}
		return readbyte;
	}
	
	
	
	
}
