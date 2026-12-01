/* Additions requested by Hùng; these are interaction proposals, not verified native screens. */
function addReviewScreens(groupId,entries){SCREENFIT_GROUPS.find(g=>g.id===groupId).screens.push(...entries.map(e=>[...e,'feedback']));}
addReviewScreens('onboarding',[
 ['quiz-1','Quiz · mục tiêu cá nhân','onboarding','Câu 1/3: chọn điều muốn dành thời gian. Lưu lựa chọn khi quay lại.','onboard-quiz'],
 ['quiz-2','Quiz · thói quen mở app','onboarding','Câu 2/3: xác định nguyên nhân mở ứng dụng.','onboard-quiz-2'],
 ['quiz-3','Quiz · thời gian hiện tại','onboarding','Câu 3/3: hiểu mức sử dụng trước thiết lập.','onboard-quiz-3'],
 ['mechanics','Giới thiệu streak / XP / league','onboarding','Nối cam kết, điều kiện streak, tốc độ ấp và giải đấu tuần.','onboard-mechanics'],
 ['permission-revoked','Mất quyền & khôi phục','permissions','Giữ cam kết, tạm ngưng xác minh và hướng dẫn cấp lại quyền.','permission-revoked'],
 ['trial-confirm','Xác nhận dùng thử','pro','Hiển thị 7 ngày, giá sau dùng thử và bước chuyển App Store. Chỉ xem trạng thái mẫu.','pro-trial-confirm']
]);
addReviewScreens('commitments',[
 ['home-active-block','Home · phiên đang bảo vệ','home','Countdown đồng bộ với Present; trở lại phiên, nghỉ và kết thúc sớm.','home-running'],
 ['home-break','Home · đang nghỉ','home','Đếm ngược nghỉ tối đa 10 phút; có thể tiếp tục ngay.','home-break'],
 ['quest-pending','Daily Quest · đang thực hiện','home','Tiến độ 5/15 phút, chưa thể nhận thưởng.','quest-pending'],
 ['quest-claimed','Daily Quest · đã nhận XP','home','Chỉ cộng 10 XP một lần; vẫn giữ cam kết và streak ở đầu Home.','quest-claimed'],
 ['block-list','Block List · phạm vi tập trung','blockList','Danh sách mặc định, app cụ thể hoặc tất cả, ngoại lệ được ưu tiên.','block-list'],
 ['picker-specific','Picker · ứng dụng cụ thể','picker','Mô phỏng nội dung lựa chọn system picker, không đọc danh sách app trên iPhone.','picker-specific'],
 ['picker-allow','Picker · tất cả & ngoại lệ','picker','App luôn cho phép được loại khỏi tập chặn của cả lịch và phiên.','picker-all-allow'],
 ['picker-empty','Picker · chưa chọn app','picker','Giữ lựa chọn và báo lỗi khi phạm vi cụ thể chưa có app.','scope-empty'],
 ['goal-apps','Ứng dụng tính vào mục tiêu ngày','picker','Tách danh sách tính Screen Time khỏi app chặn của phiên hoặc lịch.','goal-apps']
]);
addReviewScreens('blocking',[
 ['shield-confirm','Xác nhận lần hai trước mở app','shieldConfirm','Nhắc lại mục đích, lượt mở và 10 phút; có nhánh quay lại.','shield-confirm']
]);
addReviewScreens('focus',[
 ['schedule-apps','Lịch · emoji, app & ngoại lệ','schedule','Lưu biểu tượng và danh sách riêng theo từng lịch; kiểm tra trùng giờ như trước.','schedule-apps'],
 ['focus-break','Present · nghỉ tối đa 10 phút','focus','Tạm giữ thời gian tập trung; tự tiếp tục khi hết nghỉ. Beast không có thao tác này.','break-running'],
 ['focus-break-ending','Present · sắp hết nghỉ','focus','Còn một phút nghỉ; quay lại phiên với nguyên thời gian còn lại.','break-ending'],
 ['beast-paywall','Beast Mode · cần Pro','focus','Bật Beast rồi Bắt đầu sẽ dẫn đến paywall nếu chưa có Pro; tính năng cơ bản vẫn miễn phí.','beast-paywall']
]);
addReviewScreens('pets',[
 ['egg-multiple','Kho nhiều trứng · giữ từng tiến độ','collection','Một quả đang ấp, các quả khác giữ tiến độ; chỉ một quả hoạt động tại một thời điểm.','collection-eggs'],
 ['egg-full','Kho trứng đã đầy','dailyGift','Đủ 20 quả: giải thích cần ấp nở trước khi nhận thêm.','egg-full'],
 ['hatch-reveal','Khoảnh khắc trứng nở','hatch','Hiện cú mới và XP đã cộng một lần; dẫn đến 7 đặc điểm.','hatch-reveal'],
 ['owl-detail','Chi tiết cú & chọn cú chính','owlDetail','Cú chính xuất hiện trong widget; lựa chọn được lưu trên bản trải nghiệm.','owl-detail'],
 ['owl-main-select','Đổi cú chính','owlDetail','Chọn Bình Minh thay cho Mây Nhỏ trong bộ sưu tập.','main-owl'],
 ['trait-detail','Chi tiết một đặc điểm','traitDetail','Tên, giá trị và mô tả đặc điểm được nhận khi nở.','trait-detail']
]);
addReviewScreens('ranking',[
 ['league-gold','Giải Vàng','league','Bổ sung bậc 3/5; tên bậc từ Vàng trở lên là đề xuất cần xác nhận.','league-gold'],
 ['league-platinum','Giải Bạch kim','league','Bổ sung bậc 4/5, giữ điều hướng và vị trí người chơi.','league-platinum'],
 ['league-diamond','Giải Kim cương','league','Bổ sung bậc 5/5 của hệ giải đấu tuần.','league-diamond'],
 ['league-promoted','Kết quả tuần · thăng hạng','leagueResult','Thành tích tuần trước, hạng và bậc mới.','result-promotion'],
 ['league-stayed','Kết quả tuần · giữ hạng','leagueResult','Giữ lịch sử và bắt đầu tuần mới.','result-stay'],
 ['league-demoted','Kết quả tuần · xuống hạng','leagueResult','Giải thích kết quả, giữ tiến độ và khích lệ tuần tiếp theo.','result-demotion']
]);
addReviewScreens('social',[
 ['social-disabled','Social · feature flag tắt','friends','Ẩn lối vào trên Cá nhân khi chưa bật tính năng. Bản xem này mô tả trạng thái chưa mở.','social-disabled'],
 ['partner-email','Partner · lời mời bằng email','partner','Kiểm tra email trước bước xác nhận; không gửi email thật.','partner-entry'],
 ['partner-pending','Partner · đang chờ phản hồi','partner','Cho thu hồi lời mời và quay lại nhập email.','partner-pending'],
 ['partner-accepted','Partner · đã đồng hành','partner','Hiển thị streak, tình trạng hôm nay và lối dừng đồng hành.','partner-accepted']
]);
addReviewScreens('settings',[
 ['membership','Quản lý gói · miễn phí','membership','Tách trạng thái miễn phí, Pro, dùng thử và khôi phục.','membership-free'],
 ['membership-active','Quản lý gói · đang dùng thử','membership','Ngày kết thúc dùng thử, giá tự gia hạn và quản lý App Store.','membership-active'],
 ['membership-manage','Quản lý đăng ký trong App Store','membership','Hướng dẫn đổi hoặc hủy gói tại nơi quản lý thanh toán.','membership-manage'],
 ['restore-empty','Khôi phục · không có giao dịch','membership','Không tìm thấy giao dịch để khôi phục, tiếp tục bản miễn phí.','restore-empty'],
 ['restore-error','Khôi phục · lỗi kết nối','membership','Giải thích không kết nối App Store và cho thử lại.','restore-error'],
 ['restore-success','Khôi phục · thành công','membership','Trạng thái mẫu sau khi tìm thấy giao dịch hợp lệ.','restore-success'],
 ['terms','Điều khoản sử dụng','legal','Bố cục điều khoản, chờ nội dung pháp lý chính thức.','legal-terms'],
 ['privacy','Chính sách quyền riêng tư','legal','Phân nhóm dữ liệu, quyền thiết bị và lựa chọn người dùng.','legal-privacy'],
 ['feedback','Góp ý & hỗ trợ','feedback','Chọn chủ đề, nhập nội dung và xem xác nhận; không gửi ra ngoài.','feedback-entry'],
 ['feedback-confirm','Xác nhận góp ý','feedback','Minh họa kết quả sau khi hoàn tất biểu mẫu.','feedback-confirm'],
 ['notification-prefs','Tùy chọn thông báo','notificationPrefs','Bật/tắt riêng nhắc streak, trứng và giới hạn.','notifications-on'],
 ['notification-off','Tùy chọn thông báo · đã tắt','notificationPrefs','Các lựa chọn không làm thay đổi quyền iOS thật.','notifications-off']
]);
SCREENFIT_GROUPS.push({id:'system',name:'Hệ thống & ngoài app',description:'Các nhánh tải/lỗi/ngoại tuyến/cập nhật và thiết kế widget, thông báo local/push. Đều là giao diện HTML có thể xem trực tiếp.',screens:[
 ['system-loading','Đang tải dữ liệu','systemState','Báo trạng thái tải mà không xóa dữ liệu đã lưu.','system-loading','edge'],
 ['system-offline','Ngoại tuyến','systemState','Dùng dữ liệu đã lưu, xếp hạng chờ kết nối.','system-offline','edge'],
 ['system-error','Lỗi tải dữ liệu','systemState','Thông điệp, thử lại và lối tiếp tục.','system-error','edge'],
 ['system-update','Yêu cầu cập nhật','systemState','Giải thích lý do và hành động cập nhật phiên bản.','system-update','edge'],
 ['widgets','Widget streak, trứng & thông báo','widgets','Thiết kế ngoài app; không cài widget hoặc gửi thông báo thật.','widgets','feedback'],
 ['widget-main','Widget · cú chính đã chọn','widgets','Đổi nội dung thú cưng từ trứng sang cú chính trong bộ sưu tập.','widget-main','feedback']
]});
addReviewScreens('commitments',[
 ['picker-categories','Picker · chọn danh mục','picker','Chọn nhóm app; gộp với app riêng lẻ và ưu tiên ngoại lệ, không đếm trùng.','picker-categories'],
 ['goal-categories','Mục tiêu · tính theo danh mục','picker','Chọn danh mục được tính vào mục tiêu ngày, độc lập với lịch và phiên.','goal-categories'],
 ['home-schedule-active','Home · lịch đang chặn','home','Tên lịch, app/danh mục, countdown và lối nghỉ/kết thúc lần này.','home-schedule-active'],
 ['home-schedule-break','Home · lịch đang nghỉ','home','Nghỉ tối đa 10 phút, tự bảo vệ lại, không kéo dài giờ kết thúc lịch.','home-schedule-break'],
 ['home-schedule-cancel','Lịch · kết thúc lần hiện tại','home','Xác nhận bỏ qua lần đang chạy; giữ các ngày lặp lại sau.','home-schedule-cancel']
]);
addReviewScreens('focus',[
 ['schedule-categories','Lịch · app theo danh mục','schedule','Lưu danh mục riêng cho lịch; ngoại lệ luôn được mở.','schedule-categories']
]);
const REVIEW_COMPARISONS=[
 ['Home & cam kết','home','home-active-block','Thêm XP trên header, Daily Quest, thời gian bảo vệ và card phiên đang chạy.'],
 ['Onboarding','welcome','quiz-1','Thêm quiz ba bước và phần giải thích streak / XP / giải đấu trước thiết lập.'],
 ['Quyền thiết bị','permission-denied','permission-revoked','Thêm nhánh mất quyền, dữ liệu chưa xác minh và hướng dẫn khôi phục.'],
 ['Danh sách app & lịch','schedule-new','schedule-apps','Thêm emoji, tất cả/app cụ thể và ngoại lệ lưu riêng theo lịch.'],
 ['Shield','open-intent','shield-confirm','Thêm bước xác nhận thứ hai và nhánh quay lại trước mở ứng dụng.'],
 ['Present & Beast','focus-running','focus-break','Thêm nghỉ có giới hạn 10 phút, tự tiếp tục và chặn nghỉ khi chạy Beast.'],
 ['Trứng & thú cưng','egg-inventory','egg-multiple','Thay danh sách loại trứng bằng kho từng quả, giữ tiến độ khi chuyển; thêm reveal và cú chính.'],
 ['Chi tiết cú','owls','owl-detail','Bổ sung 7 đặc điểm, chi tiết đặc điểm và chọn người bạn chính.'],
 ['Giải đấu','league','league-gold','Mở đủ 5 bậc; thêm kết quả tuần thăng / giữ / xuống hạng.'],
 ['Social & partner','friends-populated','partner-email','Thêm lời mời email và trạng thái chờ/đồng hành; lối vào được điều khiển bằng feature flag.'],
 ['Gói đăng ký','pro-annual','membership-active','Thêm trạng thái dùng thử, quản lý gói và kết quả khôi phục.'],
 ['Cài đặt & hỗ trợ','preferences','preferences','Thêm Block List, tùy chọn nhắc, góp ý và điều khoản/riêng tư.'],
 ['Hệ thống','', 'system-offline','Bổ sung tải, lỗi, ngoại tuyến và cập nhật bắt buộc.'],
 ['Ngoài app','', 'widgets','Bổ sung widget streak, trứng/cú chính và thông báo hệ thống.']
];
