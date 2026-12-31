# Money in Flow: hướng dẫn cho Claude
App quản lý tài chính cá nhân, chạy trên iPhone và Mac bằng GitHub Pages. Người dùng không biết lập trình. Trả lời bằng tiếng Việt, ngắn gọn, dễ hiểu.
## Quy tắc làm việc
- Chỉ sửa khi tin nhắn có chữ 'hãy làm đi'. Không có chữ này là đang hỏi hoặc bàn phương án: chỉ đọc và trả lời.
- Trước khi sửa, liệt kê những việc định làm. Có nhiều phần thì đánh số để người dùng chọn, và chỉ làm phần được chọn.
- Báo đúng những gì đã kiểm tra và những gì chưa kiểm tra được.
- Kho này công khai. Không đưa vào đây tên người, tên tài khoản, số liệu thật, mã truy cập hay file so.json. Ví dụ phải là dữ liệu hư cấu.
## Các file
- index.html: toàn bộ app, không dùng thư viện ngoài. Thứ tự: font, CSS, PHẦN TÍNH, biểu tượng, PHẦN APP.
- sw.js: giúp app mở được khi mất mạng, khi mạng chậm quá 4 giây, hoặc khi địa chỉ cũ báo lỗi sau khi dời app.
- app.webmanifest: tên, hình và trang mở đầu khi thêm app vào màn hình chính hoặc Dock.
- Hình app: sóng và đồng tiền. icon-180.png, icon-512.png dùng cho màn hình chính và Dock (Safari cần file riêng, không nhận ảnh nhúng). Hình trên tab và trong menu nhúng ở thẻ link rel='icon'. Đổi hình thì đổi cả ba, nền trắng, màu #034D57, #4B8791, #E8A671.
- Dữ liệu nằm ở một kho riêng tư khác, file so.json. Mã truy cập chỉ lưu trong máy người dùng.
## Dữ liệu
- S.gd: giao dịch, gồm ngay, nd (nội dung), loai, tien, nhomNo, ctNo, nhomCo, ctCo.
- S.dm: tên riêng cấp 4 của tài sản và nợ. Cấp 1 đến cấp 3 cố định trong KHUNG.
- S.no: khoản vay và số tiền trả gốc theo tháng. S.xoa: dấu vết các dòng đã xóa.
- Ảnh hóa đơn: giao dịch chỉ giữ mã ảnh trong hd (không có ảnh thì không có hd). Ảnh nằm trong IndexedDB mie2_anh của máy và ở hoadon/<mã>.jpg trên kho riêng tư, gửi sau khi gửi sổ. Không để ảnh trong so.json hay localStorage. Gỡ ảnh chỉ bỏ mã, file trên kho giữ nguyên.
- Mỗi dòng có id và t (lúc sửa cuối). Sửa bằng sua(), xóa bằng bo(), rồi gọi luu(). Đi đường khác thì đồng bộ sẽ sai.
- Số khởi đầu: nhập trong hộp thêm hoặc sửa tên ở Danh mục (hoiTen, ghiKD), lưu thành dòng Tài sản khởi đầu hoặc Nợ khởi đầu ở S.gd, không lưu ở S.dm. Tên có từ hai dòng khởi đầu thì sửa ở nhật ký.
- Đối chiếu số dư: tên ở S.dm có thể có khopNgay, khopLuc, khopDu (lần khớp gần nhất với ngân hàng). Phần đang nhập dở nằm ở mie2_nhapdo của máy, không ghi vào sổ.
- Đồng bộ: mọi lần gọi GitHub có hạn giờ. GOC.thu là mốc của lần gửi chưa rõ kết quả, để không báo nhầm hai máy cùng sửa.
- Dữ liệu mẫu: địa chỉ có ?mau thì MAU là true, sổ do soMau() tạo trong bộ nhớ, 18 tháng tính lùi từ hôm nay, toàn hư cấu. Khi MAU thì không được ghi localStorage (trừ màu và bộ giao diện), IndexedDB hay gọi GitHub. Thêm tính năng mới thì thêm ví dụ vào soMau(), chụp hình và xem thử bằng bộ này.
- Xóa hết (xoaHet): bắt tải bản sao lưu và gõ XÓA, xóa bằng bo() để máy kia trống theo.
- Đổi cấu trúc dữ liệu thì phải đọc được sổ cũ. Không đổi tên các khóa lưu bắt đầu bằng mie2_.
- Tên hai ô chọn đổi theo loại giao dịch, nằm ở cột cuối của LOAI (chi tiêu: Chi vào, Trả từ), lấy qua nhanF(). Trên màn hình không dùng chữ bên Nợ, bên Có hay dấu mũi tên, dòng nhật ký ghi 'Ăn uống, từ Tiền mặt' (haiBen). Trong mã và file Excel vẫn là Nợ và Có.
- Hoàn tác: lần ghi, sửa, xóa vừa rồi nằm ở viecLui, dùng cho nút Hoàn tác và Command Z. Sổ có thay đổi khác thì bỏ. Command F đưa tới ô tìm nhật ký.
- Kiểu nhập: Thông thường, Trả hộ (kieu 'chung'), Được trả hộ (kieu 'nha'). Có hoàn lại thì ghi Cho mượn hoặc Vay nợ (Mượn người quen), không thì ghi Gia đình hoặc Quà tặng. Trả nợ có ô tiền lãi thì tách gốc và lãi, dòng lãi có noLai.
- Nhóm: chia nhiều mục, trả hộ, được trả hộ và trả nợ gồm gốc lãi ghi thành nhiều dòng, nội dung có đuôi (1/3), (2/3), (3/3), chung ngày, tài khoản và ảnh, cùng mã nhom. Mở một dòng thì sửa hoặc xóa cả nhóm. Dòng cũ không có nhom thì nhomCua() ghép theo nội dung, không chắc thì sửa từng dòng. Chia nhiều mục: mục đầu nhận phần còn lại nên tổng luôn khớp.
## Cách tính
- Mọi con số lấy từ PHẦN TÍNH. Phần này đã so khớp với file Excel gốc, sửa thì phải so lại nhiều tháng.
- Không làm tròn trong phép tính, chỉ làm tròn khi hiển thị. Quản lý nợ hiển thị đến nghìn.
- Quẹt thẻ là chi tiêu làm nợ thẻ tăng. Trả nợ thẻ là Chuyển tiền nội bộ, chỉ lấy từ Thẻ ngân hàng.
- Đảo nợ chỉ giữa các khoản vay. Số âm chỉ dùng cho chi tiêu được hoàn tiền.
- Lãi, lỗ đầu tư ghi thẳng vào tài sản đầu tư cùng loại.
- Vay tín chấp chỉ trả dần định kỳ. Vay thế chấp có ba kế hoạch. Mượn trả linh hoạt hoặc vào ngày hẹn, lãi tính tròn năm.
- Quản lý nợ là kế hoạch, không tự ghi vào nhật ký. Bấm Kỳ trả nợ sắp tới chỉ điền sẵn khung nhập. Báo cáo dùng số của nhật ký.
## Giao diện
- Màu: xanh đậm #034D57, xanh vừa #4B8791, xanh nhạt #D7E3DC, nền app trắng, nền menu #EDF3F0, nền thẻ số tổng #F6F9F7 (không viền), cam #E3B58F, số âm #9D5116.
- Sáng và tối: mọi màu là biến ở :root, bản tối ở :root.toi (nền xám đen kiểu Google Icons). Không viết mã màu thẳng vào CSS, thêm màu thì thêm cả hai bản. Biểu tượng dùng biến --i<mã màu>. Nút đổi .sangtoi: cuối menu trên Mac, góc trên bên phải trên iPhone. Chưa bấm thì theo máy, đã bấm thì nhớ ở mie2_giaodien của máy đó, không ghi vào sổ.
- Bộ giao diện: Tài (mặc định, mọi quy tắc ở mục này) và Apple (lớp .apple trên thẻ html). Chọn ở thẻ Giao diện trang Dữ liệu, nhớ ở mie2_bo của máy đó, không ghi vào sổ. CSS của bộ Apple nằm trong khối BỘ APPLE cuối CSS. HTML khác nhau giữa hai bộ thì hỏi laApple(), kieuGon() (khung nhập dạng danh sách) và laTam() (tấm sửa). Sửa giao diện thì xem lại cả hai bộ, mỗi bộ sáng và tối.
- Bộ Apple theo Human Interface Guidelines (developer.apple.com/design): font hệ thống (-apple-system, điều khoản không cho nhúng SF Pro hay SF Symbols), màu hệ thống bản tương phản cao, nền xám thẻ trắng không viền, xanh dương chỉ cho nút, liên kết và mục đang chọn, tiêu đề đen nét đậm cỡ 34, .doan là một thanh liền không biểu tượng, menu nổi kính mờ. Chữ xanh trên nền xám dùng --xanhxam. Tương phản chữ từ 4.5.
- Bố cục riêng của bộ Apple:
  - Khung nhập trên iPhone và tấm sửa là danh sách, tên bên trái, giá trị bên phải (.gon, hai nhóm .cum), phải thấy nút ghi mà không cần cuộn. veO() vẽ các ô cho cả hai bộ.
  - Sửa giao dịch mở trong tấm (.tam): iPhone trượt từ dưới lên, Mac nổi ở giữa. Hủy trái, Lưu phải, xóa ở cuối. Đã đổi mà đóng thì hỏi lại. Hộp hoi() có ô nhập cũng theo kiểu này.
  - Nhật ký mỗi ngày một thẻ như bộ Tài. Thẻ Giao dịch mới nhất ở Tổng quan ghi ngày trong dòng. Khoản chi chữ đen (.chi), màu đỏ chỉ để cảnh báo.
  - Báo cáo thu gọn tên cấp 4 dưới dòng cấp 3, máy nhớ mục đang mở ở mie2_mobc, không ghi vào sổ.
  - Mac: menu 210px có chữ cạnh biểu tượng từ 1240px, dưới mức đó là 86px; tìm và lọc cùng hàng với chữ Nhật ký; bảng xen màu dòng thay cho đường kẻ.
  - iPhone: cuộn thì tên trang hiện nhỏ ở đầu màn hình (#thanh), nút và ô bấm được cao rộng từ 44px.
- Ô nhập: kiểu ô tìm của Google Fonts, nền #F5F6FB, chữ #3E3F43, bo tròn hai đầu, không viền, ô số tiền cùng cỡ với ô khác. Nhắc lỗi: nền #FBF1D9.
- Phong cách Material của Google: thẻ viền mảnh bo góc lớn, nút dạng viên thuốc, tiêu đề nét thường, mục đang chọn nền xanh nhạt, đầu bảng nền trắng. Bảng nằm trong thẻ có lề (.the.bang): đường kẻ thụt vào, không dải nền màu, dòng cuối không kẻ.
- Báo cáo: mỗi phần một thẻ có tiêu đề trong thẻ, chỉ dòng nhóm và dòng tổng chữ đậm, các bảng tháng cột bằng nhau và vuốt cùng nhau. Báo cáo Tài sản và Quản lý nợ mở đầu bằng thẻ số tổng như Tổng quan. Thanh chọn phần dùng .doan: mỗi mục một viên riêng như Google Translate, mục đang chọn nền xanh nhạt không viền, biểu tượng chỉ hiện trên Mac. Nút phụ là nút chữ (.them), không viền.
- Trang hai cột trên Mac: đáy hai cột phải bằng nhau, lề dưới trong thẻ bằng lề trên. Trang Dữ liệu (.hang2) xếp theo hàng, thứ tự trên Mac ở --o, mã viết theo thứ tự iPhone; các trang khác dùng .cot2, thẻ cuối tự giãn.
- Danh sách nợ (.khoan): Mac là bảng nhiều cột, dưới 1100px ẩn cột Lãi còn lại. iPhone là các ô xếp hai cột dưới tên, thông tin trống thì ẩn, dòng nhật ký chỉ hiện khi lệch với lịch.
- Cỡ chữ gọi qua biến --c12 đến --c36 và --cnhap (ô nhập), không viết số thẳng vào CSS. Bộ Apple đổi giá trị các biến: iPhone chữ chính 17, chữ phụ 13 và to theo cỡ chữ cài trong máy, Mac chữ chính 15, chữ phụ 13. Bộ Tài chỉ dùng: 36, 28, 22 (tiêu đề cấp 1 ở Danh mục), 18 (tiêu đề thẻ), 16 (nội dung, ô nhập, nút lớn), 14 (chữ phụ, bảng, nhãn, nút nhỏ), 12 (chữ trong menu).
- Font: Google Sans, nhúng sẵn trong khối style đầu của index.html (đừng đọc cả khối này, rất dài). Biểu tượng: Material Icons của Google, kiểu nét viền; riêng mục đang chọn trong menu dùng bản tô đặc (ICON_DAC), cỡ 24. Màu biểu tượng theo loại nằm trong MAU_ICON, chỉ dùng: #034D57, #4B8791, #C07A56, #2B5597, #B0522D, #7F7F7F, #4F8F6B, #857A2E, #A35F82, #7665AE. Cùng nhóm không trùng màu.
- Hướng dẫn sử dụng: trang #huongdan, nội dung ở HUONG_DAN, mở từ Thêm, Dữ liệu, màn hình Bắt đầu và dữ liệu mẫu, không nằm trong menu. Đổi tên nút hoặc cách dùng thì sửa luôn ở đây.
- Trang: Giao dịch (mã dongtien, khung nhập và nhật ký chung một trang, mở app vào đây), Tổng quan, Báo cáo, Quản lý nợ, Danh mục, Dữ liệu. Khung nhập luôn ở trên, nhật ký ở dưới. Trên Mac khung nhập trải ngang: 2 ô mỗi hàng, từ 1100px là 4 ô. Nội dung trên Mac rộng tối đa 1280px, nằm giữa phần bên phải menu.
- Dưới 900px là bố cục iPhone, từ 900px là bố cục Mac có menu cột hẹp 96px bên trái: hình app ở trên, biểu tượng trên, chữ dưới. Ô nhập trên iPhone phải từ 16px để không bị phóng to.
## Trước khi giao bản mới
- Thử ở khổ 390x844 và 1440x900: không tràn ngang, không có lỗi trong Console.
- Thử ghi, sửa, xóa, hoàn tác, đồng bộ hai máy, mất mạng rồi có mạng lại, xuất Excel.
- Tăng PHIEN_BAN trong index.html.
