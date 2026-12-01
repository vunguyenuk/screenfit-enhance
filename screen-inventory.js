/* id, label, route, review note, preview state, evidence */
const SCREENFIT_GROUPS=[
 {id:'onboarding',name:'Bắt đầu',description:'Chào mừng → đăng nhập → quyền theo dõi → Pro hoặc miễn phí → nhắc Screen Time. Các bước đã được xem trên iPhone Mirroring.',screens:[
  ['welcome','Chào mừng','onboarding','Giới thiệu cam kết ứng dụng, chuỗi ngày, XP và giải đấu.','onboard-welcome','observed'],
  ['auth','Đăng nhập Apple / Google','onboarding','Giữ tiến độ và giải đấu giữa các thiết bị. Bản web không thực hiện đăng nhập thật.','onboard-auth','observed'],
  ['tracking','Giải thích quyền theo dõi','onboarding','Người dùng có thể từ chối; ScreenFit vẫn hoạt động như nhau.','onboard-tracking','observed'],
  ['tracking-system','Yêu cầu theo dõi iOS','onboarding','Bản mô tả hộp thoại hệ thống, không cấp quyền thiết bị.','tracking-system','observed'],
  ['pro-annual','Pro · Gói năm và dùng thử','pro','Đã quan sát gói 7 ngày miễn phí rồi $39.99/năm, Beast Mode, khôi phục và lựa chọn miễn phí.','pro-annual','observed'],
  ['pro-monthly','Pro · Gói tháng','pro','Gói $9.99/tháng. Giá từ bản iPhone ngày 01/12/2026, không thực hiện mua hàng.','pro-monthly','observed'],
  ['reminder-intro','Giới thiệu nhắc Screen Time','onboarding','Có Bật thông báo và Để sau; đây là nhắc nhở iOS, không phải hộp thư trong app.','onboard-reminder','observed'],
  ['reminder-system','Quyền thông báo iOS','onboarding','Nhánh yêu cầu quyền thông báo đã được quan sát.','reminder-system','observed'],
  ['permission-explain','Quyền Thời gian sử dụng','permissions','Giải thích trước yêu cầu quyền: đo hoạt động, giới hạn ứng dụng và xác nhận streak.','permission-explain','observed'],
  ['permission-denied','Chưa cấp quyền Screen Time','permissions','Cần thể hiện trạng thái không đo/chặn được và lối cấp lại quyền.','permission-denied','observed']
 ]},
 {id:'commitments',name:'Cam kết & Home',description:'Cam kết là tính năng cốt lõi: N lần/ngày × X phút/lần, ngày áp dụng, tổng mục tiêu ngày và chữ ký ngay trên Home.',screens:[
  ['home','Home · cam kết ở vị trí chính','home','Đưa cam kết, mục tiêu ngày và streak lên đầu; bỏ chuông thông báo trong app.','home-active','feedback'],
  ['home-empty','Home · chưa có cam kết','home','Lời mời tạo cam kết đầu tiên và ký bằng tên của mình.','home-empty','observed'],
  ['home-permission','Home · quyền đang tắt','home','Cảnh báo Screen Time đang tắt; không coi dữ liệu chưa xác minh là ngày giữ streak.','home-denied','observed'],
  ['commitments-all','Tất cả cam kết','commitments','Tên ứng dụng, số lần mở, phút mỗi lần và ngày áp dụng.','commitments-all','observed'],
  ['commitments-new','Chọn ứng dụng & tạo cam kết','commitments','Bản thật có số lượt, phút/lần và T2–CN. Bản thiết kế gộp chỉnh nhiều ứng dụng.','commitments','observed'],
  ['commitments-edit','Chỉnh cam kết hiện có','commitments','Điền sẵn giới hạn, thời lượng và ngày. Lưu xong Home phản ánh giá trị mới.','commitments-edit','observed'],
  ['commitments-invalid','Cam kết · dữ liệu chưa hợp lệ','commitments','Hiển thị lỗi khi thiếu ngày áp dụng hoặc số lượt/phút ngoài giới hạn.','commitments-invalid','edge'],
  ['setup-apps','Thiết lập · danh sách ứng dụng','onboarding','Bổ sung hướng dẫn chọn từ 3 ứng dụng; dựa trên cấu hình bản thật có danh sách 3–50 ứng dụng.','onboard-apps','feedback'],
  ['setup-limits','Thiết lập · giới hạn từng app','onboarding','Nhắc rõ hai đơn vị: lần mỗi ngày và phút mỗi lần.','onboard-limits','feedback'],
  ['goals','Mục tiêu thời gian mỗi ngày','goals','Mục tiêu ngày độc lập với cam kết từng ứng dụng; liên kết với lịch sử streak.','goals','observed'],
  ['goal-form','Điều chỉnh mục tiêu ngày','goals','Chỉnh mục tiêu thời gian; giữ bản xem đồng nhất với Home.','goal','observed'],
  ['usage','Thống kê thời gian sử dụng','usage','Giữ màn thống kê đã có: chọn ngày, xem mục tiêu và thời lượng từng ứng dụng.','usage','existing'],
  ['usage-denied','Thống kê · chưa có quyền','usage','Bản thật hiển thị trạng thái quyền Screen Time đang tắt, không có biểu đồ giả như dữ liệu thật.','usage-denied','observed'],
  ['signature','Ký cam kết','home','Lời cam kết và chữ ký bằng tên người dùng, đã xuất hiện trên Home bản thật.','signature','observed'],
  ['setup-ready','Thiết lập hoàn tất','onboarding','Bổ sung bước nối cấu hình cam kết về Home.','onboard-ready','feedback']
 ]},
 {id:'blocking',name:'Chặn ứng dụng',description:'Thiết kế bổ sung theo feedback. Chưa kích hoạt shield thật vì quyền Screen Time trên iPhone đang tắt; các trường hợp dưới đây là đề xuất cần duyệt.',screens:[
  ['block-opening','Dừng trước khi mở ứng dụng','blocking','Nhắc cam kết và số lượt còn lại trước khi cho phép mở có chủ đích.','block-opening','feedback'],
  ['open-intent','Nêu mục đích mở ứng dụng','opening','Chọn một việc cụ thể trước khi bắt đầu khoảng sử dụng.','opening','feedback'],
  ['open-active','Khoảng sử dụng đang được mở','openSession','Thể hiện lượt đang dùng, mục đích và thời lượng mỗi lần.','open-session','feedback'],
  ['block-quota','Hết lượt mở trong ngày','blocking','Giải thích đã đủ N lần, giữ cam kết đến ngày mai.','block-quota','feedback'],
  ['block-duration','Hết phút của một lần dùng','blocking','Kết thúc khoảng X phút, đưa người dùng trở lại việc đang làm.','block-duration','feedback'],
  ['block-daily','Chạm tổng mục tiêu ngày','blocking','Thể hiện riêng giới hạn tổng ngày, không nhầm với giới hạn theo ứng dụng.','block-daily','feedback'],
  ['block-schedule','Đang trong lịch chặn','blocking','Tên lịch và thời gian kết thúc giúp hiểu lý do ứng dụng bị bảo vệ.','block-schedule','feedback'],
  ['block-beast','Chặn trong Beast Mode','blocking','Khóa mở app trong phiên không thể dừng giữa chừng.','block-beast','feedback']
 ]},
 {id:'streak',name:'Streak & lịch sử',description:'Ngày giữ lời chỉ được xác nhận khi có dữ liệu Screen Time, ở dưới mục tiêu và giữ đúng cam kết đến hết ngày. Chuỗi ngày quyết định tốc độ ấp.',screens:[
  ['streak-active','Chuỗi ngày & lịch sử','streak','Bổ sung lịch từng ngày và tốc độ lửa/giờ. Điều kiện streak đã đối chiếu trên iPhone.','streak-active','feedback'],
  ['streak-empty','Chưa có chuỗi ngày','streak','Nêu điều kiện cần có dữ liệu và mục tiêu đến hết ngày.','streak-empty','observed'],
  ['streak-broken','Một ngày chưa đạt','streak','Giữ lịch sử cũ, khích lệ bắt đầu lại; không xóa công sức trước đó.','streak-broken','edge'],
  ['streak-day','Chi tiết một ngày','streak','Giải thích ngày đã đạt, ngày chưa đủ dữ liệu hoặc hôm nay còn chờ.','streak-day','feedback']
 ]},
 {id:'focus',name:'Lịch & Present',description:'Đầy đủ lịch trống/có dữ liệu/tạo/sửa/trùng giờ và vòng đời phiên Present, kèm Beast Mode không dừng giữa chừng.',screens:[
  ['schedule','Lịch · chưa có lịch','schedule','Trạng thái ban đầu và các lịch gợi ý.','schedule-empty','observed'],
  ['schedule-populated','Lịch · đang bật và tạm tắt','schedule','Có thể bật/tắt, chỉnh sửa và xóa lịch.','seed-schedules','observed'],
  ['schedule-new','Tạo lịch tập trung','schedule','Tên lịch, giờ bắt đầu/kết thúc và ngày lặp lại.','new-schedule','observed'],
  ['schedule-edit','Chỉnh sửa lịch','schedule','Giữ sẵn các giá trị và kiểm tra xung đột khi lưu.','edit-schedule','observed'],
  ['schedule-overnight','Lịch qua đêm','schedule','Hiển thị rõ thời lượng và kết thúc vào ngày kế tiếp.','overnight','edge'],
  ['schedule-conflict','Lịch bị trùng giờ','schedule','Cảnh báo ngay trong form, giữ dữ liệu để người dùng sửa.','schedule-conflict','edge'],
  ['focus-ready','Present · chọn thời lượng','focus','Từ 15 phút có cơ hội nhận thêm trứng; từ 120 phút luôn nhận trứng, tối đa 2 lần/ngày trong app thật.','focus-ready','observed'],
  ['focus-running','Present · đang chạy','focus','Đếm ngược, tạm dừng và kết thúc sớm.','running','existing'],
  ['focus-paused','Present · tạm dừng','focus','Giữ nguyên thời gian còn lại và cho tiếp tục.','paused','existing'],
  ['focus-complete','Present · hoàn tất','focus','Cộng phút và XP, không tự tăng streak hay thay thế tiến độ ấp theo thời gian.','completion','feedback'],
  ['focus-egg','Present · nhận thêm trứng','focus','Trạng thái hoàn thành 120 phút và phần thưởng trứng.','completion-egg','observed'],
  ['focus-stop','Kết thúc sớm','focus','Xác nhận trước khi hủy phiên chưa hoàn tất.','stop-timer','existing'],
  ['beast-ready','Beast Mode · sẵn sàng','focus','Nêu rõ không dừng giữa chừng trước khi bắt đầu.','beast-ready','observed'],
  ['beast-running','Beast Mode · đang chạy','focus','Không hiện Tạm dừng hoặc Kết thúc phiên trong chế độ này.','beast-running','observed']
 ]},
 {id:'pets',name:'Trứng & thú cưng',description:'Quà đăng nhập → để dành hoặc ấp ngay → tiến độ theo streak → trứng nở → cú và đặc điểm. Kho tối đa 20 trứng; có 5 hạng độ hiếm.',screens:[
  ['pet','Trứng đang ấp','pet','18/60 lửa, chuỗi 0 ngày có tốc độ nền 1 lửa/giờ như bản thật.','pet-normal','observed'],
  ['pet-speed','Chuỗi ngày tăng tốc ấp','pet','Mỗi ngày trong chuỗi thêm một lửa mỗi giờ; liên kết sang lịch sử streak.','pet-speed','observed'],
  ['pet-hatched','Trứng đã nở','pet','Hiển thị cú đầu tiên và tiến độ đã hoàn tất.','hatched','existing'],
  ['egg-info','Chi tiết quả trứng','pet','R10 cần 60 lửa và cho 20 XP. Tốc độ phụ thuộc chuỗi ngày.','egg-info','observed'],
  ['daily-gift','Quà trứng đăng nhập','dailyGift','Đã quan sát trứng khá hiếm R13, 78 lửa, +26 XP và lựa chọn để dành/ấp ngay.','daily-gift','observed'],
  ['daily-gift-stored','Quà hôm nay đã nhận','dailyGift','Nhánh ngăn người dùng nhận trùng quà đăng nhập.','daily-gift-stored','edge'],
  ['egg-inventory','Bộ sưu tập · trứng','collection','Thường, khá hiếm, hiếm, sử thi, huyền thoại; ngưỡng lửa/XP lấy từ bản thật.','collection-eggs','observed'],
  ['egg-switch','Đổi trứng đang ấp','collection','Tạm dừng quả cũ, giữ lửa, chuyển sang quả mới.','egg-switch','observed'],
  ['owls-empty','Bộ sưu tập · chưa có cú','collection','Dẫn về quả đang ấp và điều kiện nở.','collection-empty','observed'],
  ['owls','Bộ sưu tập · đã có cú','collection','Thể hiện người bạn đã nở; minh họa cho trạng thái có dữ liệu.','collection-owls','feedback'],
  ['traits','Bộ sưu tập · đặc điểm','collection','Bản thật có tab Đặc điểm và 7 thuộc tính ngẫu nhiên khi nở.','collection-traits','observed']
 ]},
 {id:'ranking',name:'Xếp hạng',description:'Giữ giải đấu cá nhân thực sự, có thời gian còn lại, phút tập trung, streak, XP và vùng thăng hạng.',screens:[
  ['league','Giải Đồng · có người chơi','league','Bảng nhiều người, đánh dấu bản thân và vùng Top 1 thăng hạng.','league-bronze','observed'],
  ['league-empty','Chưa tham gia giải','league','Lối vào phiên đầu tiên khi chưa có XP.','league-empty','existing'],
  ['league-silver','Giải Bạc · chặng kế tiếp','league','Có thể xem giải kế tiếp, như điều hướng Đồng/Bạc bản thật.','league-silver','observed'],
  ['league-error','Chưa tải được xếp hạng','league','Giữ tiến độ cá nhân và cho thử tải lại.','league-error','edge']
 ]},
 {id:'social',name:'Bạn bè & nhóm',description:'Người đồng hành → tạo hoặc tìm nhóm bằng mã → bảng tuần này/tuần trước → mời bạn → rời nhóm.',screens:[
  ['friends','Bạn bè · chưa có dữ liệu','friends','Trạng thái trống và hai lối tạo nhóm, vào nhóm bằng mã mời.','friends-empty','observed'],
  ['friends-populated','Bạn bè · có nhóm','friends','Bản thật có nhóm Study Buddies; chạm nhóm mở bảng xếp hạng.','seed-friends','observed'],
  ['companion-add','Thêm người đồng hành','friends','Thêm một người cùng giữ thói quen.','companion','observed'],
  ['companion-edit','Chỉnh người đồng hành','friends','Đổi tên hoặc xóa khỏi danh sách riêng của bản trải nghiệm.','edit-companion','existing'],
  ['group-new','Tạo nhóm','friends','Đặt tên rồi đi đến nhóm mới.','group','observed'],
  ['group-edit','Chỉnh sửa nhóm','groupBoard','Giữ form đổi tên và xóa nhóm đã có trong bản trải nghiệm.','edit-group','existing'],
  ['group-current','Xếp hạng nhóm · tuần này','groupBoard','XP của các thành viên và vị trí của bạn, kèm nút mời.','group-current','observed'],
  ['group-previous','Xếp hạng nhóm · tuần trước','groupBoard','Nhánh chưa có kết quả tuần trước.','group-previous','observed'],
  ['group-invite','Mã mời nhóm','inviteGroup','Sao chép mã, không tự gửi tin nhắn hoặc lời mời cho người khác.','group-invite','feedback'],
  ['group-join','Vào nhóm bằng mã','joinGroup','Nhập mã và tìm nhóm trước khi xác nhận tham gia.','join-entry','observed'],
  ['group-invalid','Mã nhóm không hợp lệ','joinGroup','Mã sai hoặc không tìm thấy nhóm: cho nhập lại.','join-invalid','edge'],
  ['group-found','Tìm thấy nhóm','joinGroup','Xem tên và thông tin nhóm trước khi tham gia.','join-found','feedback'],
  ['group-leave','Xác nhận rời nhóm','groupBoard','Giải thích có thể quay lại bằng mã mời.','group-leave','edge']
 ]},
 {id:'settings',name:'Cài đặt & nhận diện',description:'Cá nhân, cài đặt, ngôn ngữ, nhắc hệ thống và xác nhận tài khoản. Thêm phương án biểu tượng app mới; bỏ trung tâm thông báo trong app.',screens:[
  ['profile','Cá nhân','profile','Lối vào streak, thú cưng, xếp hạng, bạn bè và cài đặt.','profile','existing'],
  ['name','Chỉnh tên cá nhân','profile','Sửa tên hiển thị và chữ ký.','name','observed'],
  ['preferences','Cài đặt hồ sơ','preferences','Mục tiêu ngày, quyền Screen Time, ngôn ngữ, nhắc hệ thống và Pro.','preferences','observed'],
  ['language','Ngôn ngữ','language','Theo thiết bị, English, Tiếng Việt, theo các lựa chọn quan sát được.','language','observed'],
  ['reminders','Nhắc Screen Time','reminders','Cấu hình nhắc iOS, tách khỏi hộp thư thông báo đã bỏ.','reminders','observed'],
  ['signout','Xác nhận đăng xuất','preferences','Mô tả bước xác nhận; bản web không đăng xuất tài khoản thật.','signout','edge'],
  ['delete-account','Xác nhận xóa tài khoản','preferences','Bản thiết kế chỉ cho xem cảnh báo, không có thao tác xóa dữ liệu thật.','delete-account','edge'],
  ['reset','Đặt lại bản trải nghiệm','profile','Chỉ ảnh hưởng dữ liệu mẫu trong khung riêng.','reset-demo','existing'],
  ['app-icon','Biểu tượng ứng dụng mới','brand','Phương án khiên và đồng hồ cát, kiểm tra ở cỡ lớn, nhỏ và ngoài màn hình chính.','brand','feedback']
 ]}
];
