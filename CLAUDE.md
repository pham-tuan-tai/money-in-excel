# Money in Flow: hướng dẫn cho Claude
App quản lý tài chính cá nhân, chạy trên iPhone và Mac bằng GitHub Pages. Người dùng không biết lập trình. Trả lời bằng tiếng Việt, ngắn gọn, dễ hiểu.
## Quy tắc làm việc
- Chỉ sửa khi tin nhắn có chữ 'hãy làm đi'. Không có chữ này là đang hỏi hoặc bàn phương án: chỉ đọc và trả lời.
- Trước khi sửa, liệt kê những việc định làm. Có nhiều phần thì đánh số để người dùng chọn, và chỉ làm phần được chọn.
- Báo đúng những gì đã kiểm tra và những gì chưa kiểm tra được.
- Kho này công khai. Không đưa vào đây tên người, tên tài khoản, số liệu thật, mã truy cập hay file so.json. Ví dụ phải là dữ liệu hư cấu.
## Các file
- index.html: toàn bộ app, không dùng thư viện ngoài. Thứ tự: CSS, PHẦN TÍNH, biểu tượng, PHẦN APP.
- sw.js: giúp app mở được khi mất mạng, khi mạng chậm quá 4 giây, hoặc khi địa chỉ cũ báo lỗi sau khi dời app.
- app.webmanifest: tên, hình và trang mở đầu khi thêm app vào màn hình chính hoặc Dock.
- Hình app: đồng xu trắng lỗ vuông đang trôi sang phải, để lại ba lớp mờ, trên nền xanh dương, theo kiểu biểu tượng app của Apple, không có chữ. File gốc vector ở thư mục logo (SVG và PDF: icon vuông, icon bo góc, bản một màu xanh, đen, trắng). icon-180.png, icon-512.png xuất từ icon vuông, dùng cho màn hình chính và Dock (Safari cần file riêng, không nhận ảnh nhúng), để vuông kín màu, máy tự bo góc. Hình trên tab nhúng ở thẻ link rel='icon', xuất từ icon bo góc. Đổi hình thì đổi cả ba và file gốc. Màu: nền #2A9BFF đến #0F80FA, mặt xu #D6EAFF đến #C3DFFF, lỗ #3BA0FF đến #2490FF. Trong menu không để hình app, đầu menu Mac là nút Ghi giao dịch (ghiMoi): mở trang Giao dịch, con trỏ vào ô số tiền. Cột hẹp là nút tròn dấu cộng, iPhone và sổ trống thì không có nút này.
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
- Dữ liệu mẫu: địa chỉ có ?mau thì MAU là true, sổ do soMau() tạo trong bộ nhớ, 6 tháng tính lùi từ hôm nay, khoảng 600 giao dịch, toàn hư cấu. Khoảng 40 giao dịch có hóa đơn: nội dung ở HD_MAU, cửa hàng ở TIEM_MAU (tên đều có chữ MẪU hoặc hư cấu), veHoaDon() tự vẽ thành ảnh chụp trên bàn gỗ sồi sáng khi mở xem, tờ giấy rộng khoảng 84% ảnh. Ngày và tổng tiền trên hóa đơn phải khớp với giao dịch. Khi MAU thì không được ghi localStorage (trừ màu sáng tối và tiến độ học), IndexedDB hay gọi GitHub. Thêm tính năng mới thì thêm ví dụ vào soMau(), chụp hình và xem thử bằng bộ này.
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
- Giao diện theo Human Interface Guidelines của Apple (developer.apple.com/design): font hệ thống (-apple-system, điều khoản không cho nhúng SF Pro hay SF Symbols), màu hệ thống. iPhone theo app Cài đặt của iPhone: nền xám #F2F2F7, thẻ trắng bo 24, bản tối nền đen. Mac theo Cài đặt hệ thống của macOS: nền trắng #FFFFFF, thẻ xám nhạt #F5F5F7 bo 14, bản tối nền #1E1E1F, thẻ #28282A. Xanh dương chỉ cho nút, liên kết và mục đang chọn: --dam là nền nút (chữ trắng ở cả hai bản), --vua là chữ và viền xanh. Chữ đen, số âm --am. Chữ xanh trên nền xám dùng --xanhxam. Tương phản chữ từ 4.5. Bộ giao diện cũ tên Tài đã bỏ từ bản 6.0, khóa mie2_bo còn sót trong máy thì bỏ qua.
- Sáng và tối: mọi màu là biến ở :root, bản tối ở :root.toi, màu riêng của Mac ở khối @media (min-width: 900px) ngay sau đó, cũng có hai bản. Không viết mã màu thẳng vào CSS, thêm màu thì thêm cả hai bản. Ô biểu tượng dùng biến --o-<tên màu>, sơ đồ dòng tiền dùng --i<mã màu>. Nút đổi .sangtoi: cuối menu trên Mac, góc trên bên phải trên iPhone. Chưa bấm thì theo máy, đã bấm thì nhớ ở mie2_giaodien của máy đó, không ghi vào sổ.
- Bố cục (kieuGon() là khung nhập dạng danh sách, laTam() là đang mở tấm sửa; trong CSS, phần HÌNH KHỐI KIỂU APPLE viết sau và thắng phần trên):
  - Khung nhập trên iPhone và tấm sửa là danh sách, tên bên trái, giá trị bên phải (.gon, hai nhóm .cum), phải thấy nút ghi mà không cần cuộn. veO() vẽ các ô cho cả khung nhập và tấm sửa.
  - Sửa giao dịch mở trong tấm (.tam): iPhone trượt từ dưới lên, Mac nổi ở giữa. Hủy trái, Lưu phải, xóa ở cuối. Đã đổi mà đóng thì hỏi lại. Hộp hoi() có ô nhập cũng theo kiểu này.
  - Nhật ký mỗi ngày một thẻ. Thẻ Giao dịch mới nhất ở Tổng quan ghi ngày trong dòng. Khoản chi chữ đen (.chi), màu đỏ chỉ để cảnh báo.
  - Báo cáo thu gọn tên cấp 4 dưới dòng cấp 3, máy nhớ mục đang mở ở mie2_mobc, không ghi vào sổ.
  - Mac: menu liền cạnh trái, không bo góc, không bóng, mục đang chọn là thanh xanh chữ trắng, Danh mục và Dữ liệu là nhóm thứ hai; rộng 220px có chữ cạnh biểu tượng từ 1240px, dưới mức đó là 86px; tìm và lọc cùng hàng với chữ Nhật ký; bảng xen màu dòng thay cho đường kẻ.
  - iPhone: cuộn thì tên trang hiện nhỏ ở đầu màn hình (#thanh), nút và ô bấm được cao rộng từ 44px.
- Ô nhập: nền --nhap. iPhone bo góc 12 đến 14, không viền. Mac nền trắng, viền mảnh --vienmenu, bo 8. Nhắc lỗi: nền --vang, ô sai chữ hoặc viền đỏ.
- Một bộ số đo: thẻ bo 24 (Mac 14), lề 16, cách nhau 14. Trên Mac ô nhập và nút cao 42 (trong thanh Hủy, Lưu, thẻ .dsgt và thẻ dẫn khóa học là 36, ô lọc và chọn tháng 38), nút bo 9, nút phụ chữ thường. Chữ chỉ có ba độ đậm 400, 600, 700, không dùng 500. Nút chữ (.them, .ve) cỡ chữ chính, nét thường.
- iPhone: nút dạng viên thuốc, tiêu đề trang nét đậm cỡ 34, menu nổi kính mờ. Mac: nút bo 9, tiêu đề trang cỡ 22.
- Thẻ kiểu cài đặt (.dsgt: trang Dữ liệu, Thông tin vay): trên Mac tên bên trái, giá trị bên phải, nút nhỏ ở góc phải, nút chính ngoài cùng. Trên iPhone vẫn xếp dọc.
- Ô số tổng (.luoi): biểu tượng màu cạnh tên. Trên Mac các ô nằm chung một thẻ. Bảng nằm trong thẻ có lề (.the.bang), dòng cuối không kẻ.
- Báo cáo: mỗi phần một thẻ có tiêu đề trong thẻ, chỉ dòng nhóm và dòng tổng chữ đậm, các bảng tháng cột bằng nhau và vuốt cùng nhau. Báo cáo Tài sản và Quản lý nợ mở đầu bằng thẻ số tổng như Tổng quan. Thanh chọn phần dùng .doan: một thanh liền, mục đang chọn là viên trắng nổi (Mac là nền xanh chữ trắng), không biểu tượng. Nút phụ là nút chữ (.them), không viền.
- Trang hai cột trên Mac: đáy hai cột phải bằng nhau, lề dưới trong thẻ bằng lề trên. Trang Dữ liệu (.hang2) xếp theo hàng, thứ tự trên Mac ở --o, mã viết theo thứ tự iPhone; các trang khác dùng .cot2, thẻ cuối tự giãn.
- Danh sách nợ (.khoan): Mac là bảng nhiều cột, dưới 1100px ẩn cột Lãi còn lại. iPhone là các ô xếp hai cột dưới tên, thông tin trống thì ẩn, dòng nhật ký chỉ hiện khi lệch với lịch.
- Cỡ chữ gọi qua biến --c12 đến --c36 và --cnhap (ô nhập), không viết số thẳng vào CSS. iPhone chữ chính 17, chữ phụ 13, tiêu đề 34, to theo cỡ chữ cài trong máy. Mac chữ chính 15, chữ phụ 13, tiêu đề 22.
- Biểu tượng: chỉ dùng Material Icons của Google, kiểu Round tô đặc (SF Symbols của Apple không được phép nhúng vào web), không lấy bộ của bên khác. Loại cấp 3, trang, mục hướng dẫn, số tổng: hình trắng trong ô vuông bo góc có màu (svg.i.o, hàm vuong; icon tự vẽ ô màu cho loại cấp 3). Nút thao tác như thêm, sửa, xóa, mũi tên: hình trần, màu theo chữ (icon). Cỡ ô: iPhone 30, Mac 28, menu Mac rộng 24. Thanh dưới iPhone không có ô màu. Màu ô của loại ở MAU_ICON, của trang và việc ở MAU_VIEC, chỉ dùng 10 màu: duong, xanhla, cam, do, hong, tim, ngoc, troi, nau, xam. Cùng nhóm không trùng màu.
- Hướng dẫn sử dụng: trang #huongdan, nội dung ở HUONG_DAN, mở từ cuối menu trên Mac (ngay trên nút sáng tối), từ Thêm trên iPhone và từ màn hình Bắt đầu. Khóa học ở trên, sơ đồ dòng tiền, rồi tới tra cứu. Câu nào làm được trên app thì không viết chữ: 'tra' mở một đoạn của bài học (KET_TRA, MOC_TRA, doan, địa chỉ ?mau&hoc=tên đoạn) trên sổ tập dựng sẵn, 'gt' chỉ ngay trên sổ đang mở (GIOI). Chỉ phần ngoài app mới có chữ và hình minh họa dựng bằng mã (hDong, hNhom, hNut, hMay), số trên hình khớp số ở bước, bước có dấu * ở đầu là lưu ý. Nút dấu hỏi cạnh tên trang (.hoitrang) chạy phần GIOI của trang đó, chỉ xem, không ghi gì; sổ thật còn trống thì mở sổ mẫu. Thêm trang hay phần lớn thì thêm vào GIOI. Sơ đồ dòng tiền (SO_DO, MUI_TEN, veSoDo) gồm đủ 14 loại của LOAI, tách thêm quẹt thẻ và trả nợ thẻ; tăng, giảm và màu (xanh lá giàu thêm, cam nghèo đi, xanh dương chỉ chuyển chỗ) tính bằng baoCao(), không ghi sẵn. Sửa LOAI thì sửa theo. Đổi tên nút hoặc cách dùng thì sửa luôn ở đây.
- Khóa học (BAI, 8 bài: lập sổ, ghi khoản chi, tiền vào, thẻ tín dụng, hóa đơn phức tạp, tiết kiệm và đầu tư, khoản vay, cuối tháng): địa chỉ ?mau&hoc=số bài, HOC là true, sổ tập bắt đầu trống và chỉ ở trong bộ nhớ. Màn tối khoét đúng chỗ cần làm, làm đúng mới qua bước. Kiểu bước: xem, go, chon, bam. Bước có moc là chỗ mở lại được, lúc đó app lưu bài, bước và sổ tập vào mie2_hoc của máy (ngoại lệ duy nhất của quy tắc MAU không ghi localStorage, không được đụng khóa khác). Vào thẳng bài sau thì soTap() dựng sổ như đã học bài trước. Số ở cuối bài lấy từ baTong(). THAT là phần dẫn lập sổ thật khi sổ còn trống (?lapso), không có nút Làm giúp tôi để số ví dụ không lọt vào sổ. Đổi khung nhập, hộp tên, menu hay tên nút thì chạy lại cả khóa học. soTap(k) là nguồn duy nhất của sổ ví dụ, sửa số trong bài thì sửa theo. Viền sáng lấy hình từ khungSang(): nút, ô, thẻ thì hở đều 3 và theo góc bo của chính nó, ô nhập không gồm tên ô, dòng trong thẻ thì rộng bằng thẻ. Khi đang dẫn chỉ có một viền xanh và một lớp mờ (--mandan).
- Trang: Giao dịch (mã dongtien, khung nhập và nhật ký chung một trang, mở app vào đây), Tổng quan, Báo cáo, Quản lý nợ, Danh mục, Dữ liệu. Khung nhập luôn ở trên, nhật ký ở dưới. Trên Mac khung nhập trải ngang: 2 ô mỗi hàng, từ 1100px là 4 ô. Nội dung trên Mac rộng tối đa 1280px, nằm giữa phần bên phải menu.
- Dưới 900px là bố cục iPhone, từ 900px là bố cục Mac có menu bên trái. Dưới 1240px là cột hẹp, biểu tượng trên, chữ dưới. Ô nhập trên iPhone phải từ 16px để không bị phóng to.
## Trước khi giao bản mới
- Thử ở khổ 390x844 và 1440x900: không tràn ngang, không có lỗi trong Console.
- Thử ghi, sửa, xóa, hoàn tác, đồng bộ hai máy, mất mạng rồi có mạng lại, xuất Excel.
- Tăng PHIEN_BAN trong index.html.
