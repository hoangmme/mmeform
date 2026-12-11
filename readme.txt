=== MME Form ===
Contributors: mme
Tags: forms, crm, chatbot, webhook, google sheets, twenty
Requires at least: 6.4
Requires PHP: 7.4
Stable tag: 0.10.1
License: GPLv2 or later

Compact WordPress form builder with external embeds, URL attribution, MME Chatbot, Google Sheets webhooks, Twenty CRM and Pancake CRM sync, and Zalo phone verification (MMeAuth).

== Installation ==

1. Upload the plugin folder to /wp-content/plugins/.
2. Activate MME Form.
3. Edit the automatically created form under "Form liên hệ".
4. Use the generated shortcode or external embed script.

== Updates ==

Updates come from github.com/hoangmme/mmeform (branch main) through the normal WordPress update screen. To release: raise "Version" and MME_FORM_VERSION in mme-form.php, add a changelog entry below, push to main.

== Changelog ==

= 0.10.1 =
* Sau khi xác nhận trong Zalo: hiện màn chờ "Đang đăng nhập…" tới khi tải lại trang (trước đó trang đứng im), sau đó chào "Xin chào …".
* Kết nối sẵn (preconnect) tới gateway MMeAuth.

= 0.10.0 =
* Kiểu trường mới: chọn nhiều (ô tích), ô đồng ý (nhãn nhận liên kết dạng [chữ](url)), số, đường dẫn URL.
* Tuỳ chọn "bắt buộc ít nhất 1 trong các ô" (ví dụ SĐT / Zalo / Email).
* Email báo lead tới nhiều địa chỉ (wp_mail, Reply-To là email khách); mặc định chung ở trang Tích hợp chung.
* Cloudflare Turnstile cho từng form (site key / secret ở Tích hợp chung).
* Trạng thái lead (Mới, Đã liên hệ, Tiềm năng, Đã chốt, Không chốt, Spam) đổi ngay trên danh sách Dữ liệu gửi, lọc theo trạng thái, có cột trong CSV.
* Báo lỗi, chữ hệ thống theo ngôn ngữ form: Tiếng Việt, English, 한국어 (hoặc tự theo ngôn ngữ trang).
* Email / webhook / CRM gửi qua WP-Cron thay vì chạy tiếp sau fastcgi_finish_request(): với nginx keepalive (WordOps), request kế tiếp có thể phải chờ tiến trình đang gửi.
* Link public.css / public.js kèm thời gian sửa file để CDN không giữ bản cũ.

= 0.9.3 =
* Modal Zalo khi đăng nhập ghi "Đăng nhập / Đăng ký bằng Zalo" (trước ghi "Liên kết tài khoản Zalo"), nói rõ lần đầu xác nhận sẽ tự tạo tài khoản.

= 0.9.2 =
* Nút Đăng nhập bằng Zalo không rớt chữ xuống dòng (rộng theo nội dung, full chiều rộng trong form đăng nhập và trên màn hình nhỏ).

= 0.9.1 =
* Hồ sơ của chính mình có nút "Liên kết Zalo": quét Zalo để gắn SĐT đã xác minh vào tài khoản (REST POST /mme-form/v1/link). Số / Zalo id đang gắn với tài khoản khác (vd. tài khoản khách zalo_… tạo trước đó) được chuyển sang. Có ô "Gỡ liên kết".
* Tuỳ chọn "Cho phép quản trị" (mặc định tắt): tài khoản quản trị/biên tập đăng nhập bằng Zalo chỉ khi bật tuỳ chọn và chính chủ đã tự liên kết (meta mme_zalo_self_linked). Quản trị gõ số hộ không tính.
* Zalo trùng tài khoản quản trị chưa được phép: báo "đăng nhập bằng mật khẩu", không tạo tài khoản khách trùng số.
* Action mme_form_login_linked (user_id, identity, moved_from_ids).

= 0.9.0 =
* Đăng nhập / đăng ký bằng Zalo (MMeAuth), không mật khẩu: Form liên hệ → Tích hợp chung → "Đăng nhập bằng Zalo". Nút ở form đăng nhập WooCommerce, trang đăng nhập WordPress (tuỳ chọn), shortcode [mme_login] và hàm mme_form_login_button().
* Khớp tài khoản theo Zalo id / SĐT đã xác minh (meta mme_zalo_sub, mme_phone), không dùng billing_phone. Tài khoản quyền biên tập trở lên không đăng nhập bằng Zalo (filter mme_form_login_allow_user).
* REST POST /wp-json/mme-form/v1/login, chặn dùng lại token, giới hạn 10 lần / 5 phút / IP, kiểm Origin.
* Cho plugin khác: action mme_form_login (user_id, identity, is_new), filter mme_form_login_redirect, MME_Form_Login::normalize_phone(), MME_Form_Login::user_phone(), JS window.MMEFormLogin.start().
* Hồ sơ người dùng hiện SĐT đã xác minh; quản trị viên sửa/gỡ liên kết được.

= 0.8.0 =
* Xác minh Zalo gộp vào nút gửi: form bật "Bắt buộc xác minh" ẩn ô Họ tên và Số điện thoại; khách bấm gửi thì hiện popup (mã QR trên máy tính, nút "Mở Zalo" trên điện thoại), xác nhận trong Zalo xong form tự gửi. Bỏ khung "Xác minh bằng Zalo" riêng phía trên form.
* Popup dùng SDK chung của MMeAuth (auth.mme.vn/sdk/v1.js); form nhúng bằng iframe hiện popup cạnh nút gửi.
* Điện thoại tải lại trang khi khách đang ở Zalo: form tự điền lại, chờ tiếp phiên xác minh và gửi khi xác nhận xong.
* Máy chủ lấy họ tên và số điện thoại từ token đã kiểm chữ ký, không bắt buộc hai ô này khi bật xác minh. Bộ lọc mme_form_mmeauth_covers_field để giữ lại ô họ tên nếu cần.

= 0.7.1 =
* Trang Chatbot & nội dung: gộp 2 nút "Cập nhật từ GitHub (1-Click)" và "Đồng bộ code (Git Pull)" thành một nút "Kiểm tra cập nhật". Nút Git Pull cũ gọi hàm cập nhật đã bỏ ở 0.6.5 nên báo lỗi khi bấm.
* Plugin cài bằng git clone: nút cập nhật nhờ deploy daemon chạy git pull, và WordPress không đề xuất gói zip (gói zip sẽ xoá thư mục .git).
* Khối "Cập nhật & công cụ" trình bày dạng thẻ như phần còn lại của trang.

= 0.7.0 =
* Form ngoài site: lỗi nhập liệu hiện ngay dưới từng ô (có aria-invalid, tự cuộn tới ô sai đầu tiên) thay cho bong bóng của trình duyệt; nhãn chữ thường dễ đọc; ô nhập cỡ chữ 16px trên điện thoại để iPhone không tự phóng to.
* Form ngoài site: trên điện thoại / tablet form hiện ngay dưới tiêu đề, phần lợi ích và liên hệ chuyển xuống dưới form.
* Trình sửa form: gom thành một khung có tab Trường · Giao diện · Bố cục 2 cột · Chống spam · Tích hợp · Nhúng; nhớ tab đang mở.
* Trình sửa form: xem trước trực tiếp cạnh bên theo thay đổi chưa lưu (đầy đủ / chỉ form, máy tính / điện thoại, nền trắng / xám / tối); form trong khung xem trước không gửi đi.
* Trình sửa form: mỗi trường là một thẻ (nhãn, loại, độ rộng, bắt buộc, chữ gợi ý, lựa chọn, tên biến); hỏi lại trước khi xoá.
* Giao diện: bộ màu nhanh Sáng / Xám nhạt / Tối / Hoà vào nền; màu chi tiết gom vào mục thu gọn; nhãn cài đặt chỉ còn tiếng Việt.
* Nhúng: tab riêng với shortcode, bảng tuỳ chọn shortcode và mã nhúng website khác; hộp bên phải gọn lại.
* Dữ liệu gửi: lọc theo form và Xuất CSV (UTF-8 cho Excel, theo bộ lọc form / tháng / tìm kiếm, chặn công thức Excel).
* Đổi tên menu "Cài đặt chung" thành "Chatbot & nội dung"; trang Tích hợp chung và Chatbot & nội dung trình bày dạng thẻ.
* Sửa: "Nhãn hotline" và "Nhãn email" không lưu được.

= 0.6.5 =
* Cập nhật theo luồng chuẩn của WordPress (giống MMe Elementor Kit): trang Plugins hiện "Có bản cập nhật", bật được tự động cập nhật, popup "Xem chi tiết" có changelog. Bản mới nhất là header Version trên nhánh main.
* Nút "Kiểm tra cập nhật" dùng Plugin_Upgrader của WordPress: thay cả thư mục plugin (file đã xoá khỏi repo cũng mất), giữ đúng tên thư mục đang cài, plugin vẫn bật sau khi cập nhật.
* Ability MCP mme-form/check-update và mme-form/update-plugin cho trợ lý AI (qua plugin MCP Adapter).
* Header Version chỉ còn số phiên bản (ngày build nằm ở MME_FORM_BUILD_TIME) để WordPress so sánh phiên bản đúng.

= 0.6.4 =
* SEO: tiêu đề form mặc định là h2, đổi được qua filter mme_form_heading_tag.

= 0.6.3 =
* Admin: tiêu đề submission dễ đọc; hiện kênh Zalo Mini App.

= 0.6.2 =
* Giữ nguồn lead từ Mini App của MMeAuth.

= 0.6.1 =
* Nhận lead "Nhận tư vấn" từ Mini App qua cổng MMeAuth.

= 0.6.0 =
* Xác minh SĐT qua Zalo (MMeAuth) thay OTP email; tích hợp chạy sau phản hồi, tự thử lại; trang Tích hợp chung.

= 0.5.8 =
* Webhook: chấp nhận redirect 302 của Google Apps Script, ép IPv4, hiện lỗi chi tiết.

= 0.5.7 =
* Đổi tên form và menu mặc định thành "Form liên hệ".
