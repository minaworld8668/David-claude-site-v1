/**
 * ─── CẤU HÌNH VIDEO TẬP TRUNG ────────────────────────────────────────────────
 * Tất cả video của website được khai báo tại đây.
 *
 * Có 2 cách trỏ video:
 *   • Local : '/videos/ten-file.mp4'  → thả file vào thư mục public/videos/
 *   • Online: 'https://...'           → dùng link ngoài (tiết kiệm băng thông host)
 *
 * Đổi video chỉ cần sửa đúng 1 dòng tương ứng bên dưới.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P';

export const VIDEOS = {
  // Local (đã thả file vào public/videos/)
  hero:        '/videos/hero.mp4',          // Hero — nền toàn màn hình (16:9)
  philosophy:  '/videos/philosophy.mp4',    // "Innovation × Impact"   (4:3)

  // Online (link CloudFront ngoài — tiết kiệm băng thông)
  featured:    `${CDN}/hf_20260418_115655_b4d9cd77-feed-43cd-a198-af78ebdf1f7a.mp4`, // "A Global Perspective" (16:9)
  servicesAI:  `${CDN}/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4`, // Card Transformation Strategy (16:9)
  servicesIP:  `${CDN}/hf_20260506_031045_0e1165dd-ab48-46e3-ad3d-5fe77f217647.mp4`, // Card Innovation Protection (16:9)
} as const;
