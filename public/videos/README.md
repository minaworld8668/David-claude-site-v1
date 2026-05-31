# 📹 Thư mục video của website

Thả 5 file video vào đây với **ĐÚNG TÊN** dưới đây thì web sẽ tự động cập nhật.
(Không cần sửa code. Chỉ cần ghi đè đúng tên file.)

| Tên file (đặt CHÍNH XÁC) | Vị trí trên web | Tỷ lệ cần làm | Khuyến nghị |
|--------------------------|-----------------|---------------|-------------|
| `hero.mp4`        | Video nền toàn màn hình (Hero) | 16:9 | 1920×1080, chủ thể ở nửa dưới, đầu/cuối tối để fade mượt |
| `featured.mp4`    | "A Global Perspective" (video lớn) | 16:9 | 1920×1080 |
| `services-ai.mp4` | Card "Transformation Strategy" (AI) | 16:9 | 1920×1080 |
| `services-ip.mp4` | Card "Innovation Protection" (IP) | 16:9 | 1920×1080 |
| `philosophy.mp4`  | "Innovation × Impact" | 4:3 | 1440×1080 |

## ⚙️ Yêu cầu kỹ thuật mỗi file
- Định dạng: **.mp4** (codec H.264 / yuv420p)
- Bật **faststart** (moov atom ở đầu file)
- Không cần âm thanh (web phát muted)
- Thời lượng: 8–13 giây, loop liền mạch

## 🔧 Lệnh ffmpeg tối ưu trước khi thả vào đây
```bash
ffmpeg -i input.mp4 -c:v libx264 -profile:v high -pix_fmt yuv420p -movflags +faststart -an -crf 23 -r 30 output.mp4
```

## ⚠️ Lưu ý
- Tên file phải viết thường, đúng dấu gạch ngang như bảng trên.
- Sau khi thả file, nếu đang chạy `npm run dev` → web tự reload.
- Nếu đã build/deploy → build lại (`npm run build`) rồi upload lại thư mục `dist`.
