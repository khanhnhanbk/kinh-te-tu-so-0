# Kinh tế từ số 0

> Phiên mới, máy mới: đọc [`docs/BAN-GIAO.md`](docs/BAN-GIAO.md) trước (câu mở đầu, quy trình, gu của Novian, việc chưa chốt).

Dự án 100% AI code. Novian đặt câu hỏi, Claude dựng trang trả lời. Không cần hỏi chi tiết kỹ thuật, chỉ hỏi khi đụng hướng nội dung. Sách có thể lên 100, 1000 trang vì "câu hỏi thì không bao giờ hết": mọi thứ phải thêm trang mới mà không sửa trang cũ.

## Luật của cuốn sách

- **Lật trang bằng câu hỏi.** Mỗi trang mới trả lời đúng câu Novian hỏi. Câu hỏi ghi ở `cauHoi` trong `meta.json` (giữ nguyên ý Novian, sửa chính tả cho gọn); nó hiện ở đầu trang mới và thành nút ở cuối trang cha. Tên trang (`ten`) ngắn, không ngắt dòng lủng củng.
- Các trang nối thành **cây**: mỗi trang có `cha` (trang mà câu hỏi được hỏi ở đó, hoặc `"bia"`). Một trang có thể có nhiều câu hỏi con. Mặc định cha là trang mới nhất Novian vừa đọc; nếu câu hỏi rõ ràng nối từ trang khác thì chọn trang đó.
- Trang chưa có con tự hiện ô "đang chờ câu hỏi" + `goiY` (3 gợi ý).
- Không theo lịch sử, đi từ đơn giản đến trừu tượng. `danSo` là số người trên hành tinh lúc đó; trang nói chuyện đời thật (như trang 24) đặt `"danSo": null` để ẩn.
- Câu hỏi xuyên suốt: "+100k / −100k sao không phải tổng bằng không?" CHƯA trả lời thẳng; mỗi trang gieo thêm một mảnh trong khối `.cau-hoi-lon`.
- Mỗi trang: ít nhất một thứ bấm/kéo được (mục tiêu "lật trang là wow"), rồi ghi nhớ + từ khóa Việt–Anh, tự kiểm tra, nguồn (gập trong `details.gap`).
- Kiến thức chuẩn vi mô/vĩ mô, có nguồn thật; ưu tiên ý từ người đoạt Nobel kinh tế. Không bịa trích dẫn.
- **Khái niệm nối trang.** Khái niệm mới của trang khai ở `khaiNiem` trong `meta.json` (`id`, `ten`, `en`, `nghia` 1–2 câu), chỗ định nghĩa trong `Trang.astro` mang `id="kn-<id>"`. Trang sau nhắc lại thì viết `<KN id="<id>">chữ</KN>` (import `../../components/KN.astro`), KHÔNG ghi kiểu "(…, trang 1)": bấm vào hiện thẻ định nghĩa ngay tại chỗ, kèm link về đúng đoạn ở trang cũ. `pnpm kiem` soát id.
- **Câu chữ:** soát theo `docs/van-phong.md` (19 điều + bảng lỗi đã gặp) trước khi mở PR; gặp lỗi mới thì thêm vào bảng.
- **Story chia sẻ** (`src/components/Story.astro`, gắn sẵn trong `Sach.astro`): tự thêm nút tạo ảnh 1080×1920 vào mọi khối `.thu` (có `.do`, `svg.bieu-do`, `.cho-100` hoặc `.ket-luan`), mọi `.cau-hoi-lon`, và cuối trang (câu hỏi). Trang mới cứ dùng đúng các lớp đó là có story, không viết thêm gì. Khối không muốn có nút: `data-khong-story`. Điện thoại mở bảng chia sẻ (Web Share API, tệp PNG) → Facebook → Tin; máy tính tải ảnh.
- `cauHoi` viết gọn, rõ, một hai câu (Novian 30/11); nếu đoạn `.dan-nhap` đáp lại kiểu "Đúng một nửa" thì câu hỏi phải giữ phần "…, đúng không?" tương ứng.
- **Phụ lục thuật ngữ** (`src/pages/thuat-ngu.astro`, `/thuat-ngu/`) tự gom mọi `khaiNiem` (xếp A–Z tiếng Việt, tìm được không dấu) và tự đếm trang nào nhắc lại bằng `<KN>`. Trang mới không phải làm gì thêm. Hiện đủ mọi từ, kể cả từ ở trang người đọc chưa mở (Novian 2/12).
- Mục lục giấu sau nút ☰, chỉ hiện trang đã mở (lưu ở trình duyệt người đọc).

## Thêm một trang

1. Tạo `src/trang/<số 4 chữ số>-<slug>/` với `meta.json` (xem trang có sẵn: `so`, `slug`, `ten`, `cauHoi`, `cha`, `danSo`, `ngay`, `moTa`, `goiY`) và `Trang.astro` (chỉ phần thân: hình, chữ, trò tương tác, ghi nhớ, tự kiểm tra, nguồn). Đầu trang và cuối trang do `DauTrang`/`CuoiTrang` tự vẽ.
2. JS của trang để trong `<script is:inline>` bọc `(function(){ ... })()`, id phần tử có tiền tố riêng của trang để không đụng trang khác. CSS dùng chung ở `src/styles/sach.css`, chỉ thêm lớp mới khi cần.
3. `pnpm kiem` (soát cây) rồi `pnpm build`, chạy `pnpm preview --port 4321` rồi `pnpm soat` (rớt dòng) và `pnpm chup <slug> <thư-mục>` (ảnh PR), `pnpm story <thư-mục-ra> <slug>` (xem ảnh story).
4. Thêm một dòng vào bảng "Các trang" trong README.

## Kỹ thuật

- Astro 7, build tĩnh, `base: /kinh-te-tu-so-0`. Mỗi trang có thêm link ngắn `/page/<so>/` (`src/pages/page/[so].astro`) tự chuyển sang `/trang/<slug>/`; không cần làm gì khi thêm trang mới. Link nội bộ dùng `duongDan()` / `duongTep()` trong `src/lib/trang.ts`, không viết cứng đường dẫn.
- Chuyển trang bình thường, KHÔNG dùng hiệu ứng lật trang hay View Transitions (Novian 29/11: rối, gây khó chịu; các trang giải thích tương tác như Nicky Case, Ciechanowski, The Pudding cũng chuyển trang thường). "Wow" nằm ở trò tương tác trong trang.
- Nút sáng/tối `position: absolute`, không fixed. Cuộn mượt link `#`. Link ra ngoài `target="_blank" rel="noopener"`.
- Mỗi trang mới một PR (Claude tự squash merge khi CI xanh, Novian chốt 27/11), kèm ảnh chụp ở `docs/screenshots/<chủ-đề>/` (máy tính sáng + điện thoại tối). Soát: không tràn ngang ở 390px, không lỗi console, nhãn/nút/ô số liệu không rớt dòng lẻ ở cả 1280px và 390px (Novian 28/11).
- Push lên `main` thì GitHub Actions tự soát, build và đưa lên GitHub Pages.
