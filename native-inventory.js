/* App currently running on iPhone Mirroring, 01/12/2026.
   Rows describe observed UI, not screens proposed by the redesign. */
const NATIVE_GROUPS=[
 {id:'native-home',name:'Home & cam kết',description:'Home xanh của app thật: lịch tuần/tháng, cam kết có chữ ký, Chặn ngay và nhiệm vụ hằng ngày.',screens:[
 ['n-home','Trang chủ · lịch tuần','homeWeek','Lịch 30/11–06/12, streak/XP, chưa có cam kết và cảnh báo Screen Time đang tắt.'],
 ['n-month','Trang chủ · lịch tháng','homeMonth','Mở rộng lịch tháng 12 ngay trong Home.'],
 ['n-home-block','Home · Chặn ngay & nhiệm vụ','homeBlock','Phần dưới Home: đồng hồ, kiểu chặn, danh sách app, thời lượng và hai nhiệm vụ.'],
 ['n-commitment','Cam kết mới','commitment','Câu cam kết với chọn app, số lần/ngày, phút/lần và ngày trong tuần. Lưu tắt khi chưa chọn app.'],
 ['n-commit-count','Cam kết · menu số lần mở','commitCount','Menu cuộn số lần mở, tách khỏi thời lượng mỗi lần.'],
 ['n-commit-minutes','Cam kết · menu phút/lần','commitMinutes','Các mức đã đọc: 3, 5, 10, 15, 30 phút.'],
 ['n-commit-denied','Cam kết · chưa cấp quyền','commitDenied','Báo lỗi “Thời gian sử dụng đang tắt” sau khi từ chối quyền.'],
 ['n-permission','Yêu cầu quyền Screen Time của iOS','permission','Dựng hộp thoại iOS bằng HTML. Không cấp quyền thiết bị thật.'],
 ['n-block-list','Danh sách chặn · chưa có app','blockList','Sheet Chọn ứng dụng và Xong; app thật ghi chỉ chọn từng app, không chọn cả danh mục.'],
 ['n-session-type','Chặn ngay · menu kiểu chặn','sessionType','Ứng dụng chọn hoặc Tất cả ứng dụng; đã thấy cùng cách chọn trên Home và form lịch.','earlier']
 ]},
 {id:'native-schedule',name:'Phiên theo lịch',description:'Tạo/sửa lịch với tên, emoji, giờ, kiểu chặn, Block List hoặc app được phép, ngày và XP.',screens:[
 ['n-schedule','Danh sách lịch & gợi ý','schedule','Đang bật, nút tạo mới và sáu lịch gợi ý với giờ và XP.'],
 ['n-schedule-form','Tạo phiên theo lịch','scheduleForm','Tên trống, 09:00–10:00, app cụ thể, ngày thường, Lưu tắt.'],
 ['n-schedule-named','Lịch đã đặt tên','scheduleNamed','Tên được nhập thì Lưu bật. Bản HTML chỉ lưu trong khung xem.'],
 ['n-schedule-time','Lịch · chọn giờ bắt đầu','scheduleTime','Sheet giờ/phút dạng vòng cuộn với nút Xong.'],
 ['n-schedule-type','Lịch · chọn kiểu chặn','scheduleType','Menu app cụ thể hoặc tất cả.'],
 ['n-schedule-all','Lịch · chặn tất cả & ngoại lệ','scheduleAll','Đổi danh sách chặn thành “Ứng dụng được phép”.'],
 ['n-schedule-confirm','Lịch · xác nhận chặn tất cả','scheduleConfirm','Cảnh báo có thể chặn cả ScreenFit trong khung giờ; hai lựa chọn Chặn tất cả / Chọn ứng dụng.']
 ]},
 {id:'native-time',name:'Thời gian & mục tiêu',description:'Tab thứ ba của app thật là Thời gian. Quyền hiện tắt; có sheet cấu hình mục tiêu và danh sách tính vào mục tiêu.',screens:[
 ['n-usage','Hôm nay · Screen Time đang tắt','usage','Nút tải lại, cài đặt và trạng thái cần bật quyền.'],
 ['n-time-settings','Cài đặt thời gian','timeSettings','Mục tiêu hiện 1 giờ/ngày, Tính vào mục tiêu và quản lý cam kết 3–50 ứng dụng.'],
 ['n-usage-data','Thời gian · có dữ liệu','usageData','Biểu đồ so mục tiêu và thời lượng từng app được đọc ở lượt kiểm tra trước. Số liệu được thay bằng mẫu.','earlier']
 ]},
 {id:'native-league',name:'Giải đấu',description:'Đồng/Bạc đã mở được. Ba bậc cao hơn được để trong danh sách chờ xác minh, không dựng như đã quan sát.',screens:[
 ['n-bronze','Giải Đồng · bảng xếp hạng','bronze','Cúp, phút, streak, XP, thời gian còn lại, top 1 lên Bạc và bảng người chơi.'],
 ['n-silver','Giải Bạc · chưa tham gia','silver','“Hẹn gặp bạn ở đây sớm” và bảng của giải kế tiếp.'],
 ['n-league-loading','Giải đấu · đang tải','leagueLoading','Trạng thái spinner được thấy khi chuyển bậc.'],
 ['n-week-result','Kết quả tuần · trụ lại Giải Đồng','weekResult','Popup trên Home: tuần trước hạng 4, 0 XP; Xem bảng xếp hạng hoặc Đóng.']
 ]},
 {id:'native-pets',name:'Thú cưng & bộ sưu tập',description:'Trứng đang ấp → lồng ấp → bộ sưu tập cú/trứng/đặc điểm → giải thích độ hiếm. Minh họa được vẽ lại bằng SVG.',screens:[
 ['n-pet','Thú cưng · trứng đang ấp','pet','Trứng thường R10, 25/60 lửa, tốc độ 1 lửa/giờ và ba bước giải thích.'],
 ['n-incubator','Lồng ấp & trứng trong kho','incubator','Một trứng hoạt động, giữ lửa khi đổi; sắp xếp sớm nhất hoặc hiếm nhất.'],
 ['n-collection-eggs','Bộ sưu tập · 5 hạng trứng','collectionEggs','R7–35, ngưỡng lửa/XP, cách nhận trứng và giới hạn kho 20 quả.'],
 ['n-collection-owls','Bộ sưu tập · chưa có cú','collectionOwls','Cú chính xuất hiện ở Thú cưng, Home và widget. Tài khoản chưa có cú.'],
 ['n-collection-traits','Bộ sưu tập · đặc điểm 0/35','collectionTraits','Bộ lọc, năm ô đang khóa, xác suất và tổng điểm R.'],
 ['n-traits-help','Đặc điểm hoạt động thế nào','traitsHelp','Sheet ghi 8 đặc điểm; phần hướng dẫn ở Thú cưng ghi 7. Giữ nguyên khác biệt để đối chiếu.'],
 ['n-daily-egg','Quà trứng đăng nhập','dailyEgg','Trứng khá hiếm R13, 78 lửa, +26 XP; để dành hoặc ấp ngay. Đã quan sát ở lượt trước.','earlier']
 ]},
 {id:'native-social',name:'Bạn bè & nhóm',description:'Lời mời partner qua email, nhóm Study Buddies, bảng tuần này/trước và các sheet tạo/vào/chia sẻ nhóm.',screens:[
 ['n-friends','Bạn bè · người đồng hành trống','friends','Thêm partner, nhóm hiện có, tạo nhóm và vào bằng mã.'],
 ['n-partner','Thêm người đồng hành · email','partner','Mô tả chia sẻ vi phạm mục tiêu/cam kết cho người đã đồng ý. Không gửi email trong HTML.'],
 ['n-group','Study Buddies · tuần này','group','Bảng nhóm hiện một thành viên, nút Rời nhóm và Mời bạn bè.'],
 ['n-group-previous','Nhóm · tuần trước chưa có kết quả','groupPrevious','Nhánh tuần trước đã được mở ở lượt kiểm tra trước.','earlier'],
 ['n-group-create','Tạo nhóm mới','groupCreate','Đặt tên và chọn nhóm. Đã quan sát lối tạo nhóm ở lượt trước.','earlier'],
 ['n-group-join','Vào nhóm bằng mã mời','groupJoin','Nhập mã rồi tham gia; HTML dùng mã mẫu, không đưa mã thật vào trang.','earlier'],
 ['n-group-share','Mời bạn bè · share sheet iOS','groupShare','Dựng bố cục chia sẻ bằng HTML; thông tin liên hệ được thay bằng mẫu. Không gửi lời mời.']
 ]},
 {id:'native-settings',name:'Hồ sơ & cài đặt',description:'Hồ sơ, Pro, góp ý, Screen Time, ngôn ngữ, thông báo, tài khoản và các lối pháp lý như app thật.',screens:[
 ['n-profile','Cài đặt hồ sơ','profile','Tên Vu, Pro, hỗ trợ, quyền, ngôn ngữ/thông báo, đăng xuất/xóa và điều khoản/riêng tư.'],
 ['n-feedback','Gửi góp ý','feedback','Tiêu đề, lời giới thiệu, ô góp ý và nút gửi. Bản HTML không gửi nội dung.'],
 ['n-language','Ngôn ngữ','language','Theo thiết bị, English, Tiếng Việt; đổi ngay không khởi động lại.'],
 ['n-notifications','Thông báo · quyền đang tắt','notifications','Mở Cài đặt iOS để nhận nhắc nhở.'],
 ['n-pro-year','ScreenFit Pro · gói năm','proYear','7 ngày miễn phí rồi $39.99/năm, Beast Mode, giảm 66%, web giảm 20%, restore và pháp lý.'],
 ['n-pro-month','ScreenFit Pro · gói tháng','proMonth','Gói $9.99/tháng; chỉ đổi lựa chọn trong bản dựng.']
 ]},
 {id:'native-onboarding',name:'Bắt đầu · đã xem trước',description:'Các bước đã quan sát trước khi đăng nhập trong cùng phiên làm việc. Không đăng xuất tài khoản để phát lại onboarding.',screens:[
 ['n-welcome','Chào mừng ScreenFit','welcome','Bố cục giới thiệu và lối bắt đầu; câu chữ được dựng lại theo nội dung chính đã ghi nhận.','earlier'],
 ['n-auth','Đăng nhập Apple / Google','auth','Hai phương thức đăng nhập đã thấy trước khi bạn đăng nhập. Không gọi đăng nhập thật.','earlier'],
 ['n-tracking','Giới thiệu quyền theo dõi','tracking','Giải thích trước yêu cầu ATT; người dùng được quyền từ chối.','earlier'],
 ['n-tracking-system','Yêu cầu theo dõi iOS','trackingSystem','Hộp thoại hệ thống được tái hiện bằng HTML.','earlier'],
 ['n-reminder-intro','Giới thiệu nhắc Screen Time','reminderIntro','Bật nhắc hoặc Để sau, như luồng đã xem trước.','earlier'],
 ['n-notification-system','Yêu cầu thông báo iOS','notificationSystem','Mô phỏng hộp thoại hệ thống, không thay đổi quyền thật.','earlier']
 ]}
];
const NATIVE_PENDING=[
 ['System picker & shield','Cần quyền Screen Time đang tắt. Chưa dựng nội dung không quan sát được.'],
 ['Giải Vàng / Bạch kim / Kim cương','Tài khoản hiện chỉ mở được Đồng và Bạc; cần xác minh nhãn/bố cục các bậc còn lại.'],
 ['Trứng nở, chi tiết cú & chọn cú chính','Tài khoản chưa có cú. Các trạng thái này có trong bản thiết kế mới nhưng chưa xác minh trên app thật.'],
 ['Đăng xuất / xóa tài khoản · kết quả cuối','Chỉ xác nhận được lối vào. Không thực hiện các thao tác tài khoản để thu thập màn hình.'],
 ['Đăng ký, khôi phục & thanh toán web · kết quả','Đã xem paywall; chưa mua hàng hoặc khôi phục giao dịch thật.'],
 ['Điều khoản / Privacy · trang đích','Đã thấy các liên kết trong app. Chưa thu thập nội dung trang đích.']
];
