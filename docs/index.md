---
title: Wiki lệnh Minecraft Bedrock
---

# Wiki lệnh Minecraft Bedrock

Wiki tiếng Việt về Command trong **Minecraft Bedrock Edition**: lệnh nào dùng để làm gì, viết thế nào, ví dụ chạy được và những chỗ hay sai.

> Nội dung viết cho **Minecraft Bedrock 1.26.70.3** (bản chính thức mới nhất lúc viết). Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang. Các ví dụ chưa được thử hết trong game, chỗ nào ghi "CẦN KIỂM TRA" là chưa chắc.

## Mục lục

### Cơ bản
| Trang | Nội dung |
|---|---|
| [Command Block là gì](./co-ban/command-block.md) | Ba loại Command Block, cách lấy, cách bật và cách chạy |
| [Bộ chọn mục tiêu](./co-ban/bo-chon-muc-tieu.md) | `@p`, `@a`, `@e`, `@s` và các tham số trong `[ ]` |

### Danh sách ID
| Page | Contents |
|---|---|
| [Danh sách ID thực thể](./id/entity.md) | Toàn bộ ID thực thể |
| [Danh sách ID vật phẩm](./id/item.md) | Toàn bộ ID vật phẩm |
| [Danh sách ID khối](./id/block.md) | Toàn bộ ID khối |
| [Danh sách Block state](./id/blockstate.md) | Toàn bộ Block state |
| [Danh sách ID hiệu ứng](./id/effect.md) | Toàn bộ ID hiệu ứng |
| [Danh sách ID phù phép](./id/enchantment.md) | Toàn bộ ID phù phép |
| [Danh sách ID quần xã](./id/biome.md) | Toàn bộ ID quần xã |
| [Danh sách Game rule](./id/gamerule.md) | Toàn bộ Game rule |
| [Danh sách ID hạt](./id/particle.md) | Toàn bộ ID hạt |
| [Danh sách ID sương mù](./id/fog.md) | Toàn bộ ID sương mù |
| [Danh sách ID âm thanh](./id/sound.md) | Toàn bộ ID âm thanh |

### Người chơi và vật phẩm
| Trang | Nội dung |
|---|---|
| [/aimassist](./lenh/aimassist.md) | Bật, cấu hình hoặc tắt tính năng hỗ trợ ngắm mục tiêu (Aim Assist) cho Player. |
| [/clear](./lenh/clear.md) | Xóa vật phẩm khỏi kho đồ của Player. |
| [/clearspawnpoint](./lenh/clearspawnpoint.md) | Xóa điểm hồi sinh cá nhân của Player. |
| [/controlscheme](./lenh/controlscheme.md) | Đặt hoặc xóa kiểu điều khiển di chuyển (control scheme) cho Player. |
| [/damage](./lenh/damage.md) | Gây sát thương lên các Entity được chỉ định. |
| [/effect](./lenh/effect.md) | Thêm hoặc xóa hiệu ứng (Status Effect) cho Player hoặc Entity. |
| [/enchant](./lenh/enchant.md) | Thêm phù phép (enchantment) vào vật phẩm Player đang cầm trên tay. |
| [/gamemode](./lenh/gamemode.md) | Đổi chế độ chơi của Player. |
| [/give](./lenh/give.md) | Đưa vật phẩm cho Player. |
| [/inputpermission](./lenh/inputpermission.md) | Bật, tắt hoặc kiểm tra quyền điều khiển (input) của Player lên nhân vật, chẳng hạn như di chuyển, xoay... |
| [/kill](./lenh/kill.md) | Giết Entity (Player, mob, vật phẩm rơi trên đất, v.v.). |
| [/loot](./lenh/loot.md) | Tạo và thả vật phẩm từ bảng loot (loot table) vào World, đưa cho Player, bỏ vào Block chứa đồ hoặc thay... |
| [/recipe](./lenh/recipe.md) | Mở khóa hoặc khóa lại công thức chế tạo trong sổ công thức của Player. |
| [/replaceitem](./lenh/replaceitem.md) | Thay thế hoặc đặt vật phẩm vào một ô cụ thể trong kho đồ của Block (như rương, lò nung) hoặc Entity (như... |
| [/setworldspawn](./lenh/setworldspawn.md) | Đặt điểm hồi sinh mặc định của World. |
| [/spawnpoint](./lenh/spawnpoint.md) | Đặt điểm hồi sinh cho Player. |
| [/spreadplayers](./lenh/spreadplayers.md) | Dịch chuyển các Entity đến các vị trí ngẫu nhiên trên mặt đất trong một khu vực nhất định. |
| [/teleport (/tp)](./lenh/teleport.md) | Dịch chuyển Player hoặc Entity tới một tọa độ, hoặc tới chỗ một Entity khác. |
| [/xp](./lenh/xp.md) | Thêm hoặc trừ điểm kinh nghiệm (XP) và cấp độ kinh nghiệm của Player. |

### Block và vùng
| Trang | Nội dung |
|---|---|
| [/clone](./lenh/clone.md) | Sao chép các Block từ một vùng này sang một vùng khác trong World. |
| [/fill](./lenh/fill.md) | Lấp đầy toàn bộ hoặc một phần của vùng hình hộp chữ nhật bằng một loại Block xác định. |
| [/locate](./lenh/locate.md) | Hiển thị tọa độ của công trình (structure), quần xã sinh vật (biome) hoặc điểm quan trọng (POI) gần nhất... |
| [/place](./lenh/place.md) | Đặt một cấu trúc jigsaw (jigsaw structure), feature hoặc feature rule vào trong World. |
| [/setblock](./lenh/setblock.md) | Thay đổi một Block tại tọa độ chỉ định thành một Block khác. |
| [/structure](./lenh/structure.md) | Lưu, tải hoặc xóa một cấu trúc (gồm Block và Entity) trong World. |
| [/testforblock](./lenh/testforblock.md) | Kiểm tra xem một Block nhất định có đang nằm ở một tọa độ cụ thể trong World hay không. |
| [/testforblocks](./lenh/testforblocks.md) | Kiểm tra xem các Block trong hai vùng có khớp với nhau hay không. |
| [/tickingarea](./lenh/tickingarea.md) | Thêm, xóa, xem danh sách hoặc cài đặt tải trước (preload) cho các vùng ticking area — những vùng luôn được... |

### Entity
| Trang | Nội dung |
|---|---|
| [/event](./lenh/event.md) | Kích hoạt một sự kiện (event) trên Entity được chỉ định, dùng để thay đổi trạng thái hoặc hành vi của... |
| [/mobevent](./lenh/mobevent.md) | Bật, tắt hoặc kiểm tra xem các sự kiện mob nào được phép diễn ra trong World. |
| [/playanimation](./lenh/playanimation.md) | Cho một hoặc nhiều Entity phát một animation dùng một lần. |
| [/ride](./lenh/ride.md) | Cho Entity cưỡi lên Entity khác, cho Entity xuống khỏi vật cưỡi, đẩy các Entity đang cưỡi xuống, hoặc... |
| [/summon](./lenh/summon.md) | Triệu hồi một Entity vào World. |
| [/tag](./lenh/tag.md) | Quản lý các thẻ (tag) gắn trên Entity (thêm, xóa hoặc xem danh sách tag). |
| [/testfor](./lenh/testfor.md) | Đếm và kiểm tra các Entity (Player, mob, vật phẩm rơi trên đất, v.v.) thỏa mãn điều kiện được chỉ định. |

### Thế giới
| Trang | Nội dung |
|---|---|
| [/daylock (/alwaysday)](./lenh/daylock.md) | Khóa hoặc mở khóa chu kỳ ngày đêm trong World. |
| [/difficulty](./lenh/difficulty.md) | Thay đổi mức độ khó của World. |
| [/fog](./lenh/fog.md) | Thêm hoặc xóa hiệu ứng sương mù (fog) cho Player. |
| [/gamerule](./lenh/gamerule.md) | Đặt hoặc xem giá trị của các luật (game rule) trong World. |
| [/time](./lenh/time.md) | Thay đổi, tạm dừng, tiếp tục hoặc kiểm tra thời gian trong World. |
| [/toggledownfall](./lenh/toggledownfall.md) | Bật hoặc tắt thời tiết mưa trong World (chuyển đổi qua lại giữa trời quang và trời mưa). |
| [/weather](./lenh/weather.md) | Thay đổi hoặc kiểm tra thời tiết hiện tại trong World. |

### Chat, màn hình và âm thanh
| Trang | Nội dung |
|---|---|
| [/camera](./lenh/camera.md) | Điều khiển góc nhìn camera của Player, bao gồm đổi kiểu camera, đặt vị trí, góc xoay, chuyển động mượt,... |
| [/camerashake](./lenh/camerashake.md) | Tạo hiệu ứng rung camera cho Player với cường độ và thời lượng chỉ định, hoặc dừng hiệu ứng rung camera... |
| [/dialogue](./lenh/dialogue.md) | Mở hộp thoại NPC cho Player hoặc thay đổi scene hội thoại của NPC. |
| [/hud](./lenh/hud.md) | Ẩn hoặc khôi phục hiển thị các thành phần giao diện (HUD) trên màn hình của Player. |
| [/me](./lenh/me.md) | Hiển thị một tin nhắn về bản thân trong khung chat cho mọi Player trong World. |
| [/music](./lenh/music.md) | Điều khiển việc phát nhạc nền trong World (phát ngay, thêm vào hàng đợi, dừng nhạc hoặc chỉnh âm lượng). |
| [/particle](./lenh/particle.md) | Tạo hiệu ứng hạt (particle) tại một vị trí trong World. |
| [/playsound](./lenh/playsound.md) | Phát một âm thanh cho Player. |
| [/say](./lenh/say.md) | Gửi tin nhắn trong khung chat tới các Player khác. |
| [/stopsound](./lenh/stopsound.md) | Dừng âm thanh đang phát đối với Player. |
| [/tell (/w, /msg)](./lenh/tell.md) | Gửi tin nhắn riêng cho một hoặc nhiều Player. |
| [/tellraw](./lenh/tellraw.md) | Gửi tin nhắn định dạng JSON (`rawtext`) vào khung chat của Player mà không kèm tên người gửi phía trước. |
| [/title](./lenh/title.md) | Hiển thị, chỉnh thời gian hoặc xóa chữ tiêu đề trên màn hình của Player. |
| [/titleraw](./lenh/titleraw.md) | Hiển thị, điều chỉnh hoặc xóa chữ tiêu đề trên màn hình của Player bằng định dạng JSON (rawtext), hỗ trợ... |

### Scoreboard, Function và Script
| Trang | Nội dung |
|---|---|
| [/execute](./lenh/execute.md) | Chạy một Command khác dưới ngữ cảnh mới (thay đổi Entity thực thi, vị trí, góc quay, chiều không gian)... |
| [/function](./lenh/function.md) | Chạy tất cả các Command có trong một file Function (`.mcfunction`) tương ứng. |
| [/gametest](./lenh/gametest.md) | Chạy, tạo và quản lý các bài kiểm thử tự động của GameTest (dành cho người làm Addon sử dụng GameTest... |
| [/reload](./lenh/reload.md) | Tải lại toàn bộ file Function và script từ tất cả behavior pack đang dùng trong World. |
| [/schedule](./lenh/schedule.md) | Hẹn lịch chạy một Function sau một khoảng thời gian nhất định, hoặc khi một khu vực trong World được tải... |
| [/scoreboard](./lenh/scoreboard.md) | Theo dõi, tính toán và hiển thị điểm số cho các mục tiêu (objective) của Player, Entity hoặc tên giả trong... |
| [/script](./lenh/script.md) | Điều khiển các công cụ gỡ lỗi (debugger), đo hiệu năng (profiler) và thu thập dữ liệu chẩn đoán... |
| [/scriptevent](./lenh/scriptevent.md) | Kích hoạt một sự kiện script kèm mã định danh và tin nhắn. |

### Quản trị và server
| Trang | Nội dung |
|---|---|
| [/allowlist (/whitelist)](./lenh/allowlist.md) | Quản lý danh sách allowlist (danh sách Player được phép tham gia server) trên dedicated server. |
| [/changesetting](./lenh/changesetting.md) | Thay đổi một cài đặt trên dedicated server trong lúc server đang chạy. |
| [/deop](./lenh/deop.md) | Thu hồi quyền OP của Player. |
| [/editor-allowlist](./lenh/editor-allowlist.md) | Quản lý danh sách cho phép (allowlist) của Editor. |
| [/help (/?)](./lenh/help.md) | Hiển thị danh sách Command hoặc xem hướng dẫn và cú pháp của một Command cụ thể. |
| [/kick](./lenh/kick.md) | Đuổi Player ra khỏi server hoặc phiên chơi mạng. |
| [/list](./lenh/list.md) | Liệt kê các Player đang trực tuyến trong World hoặc trên server. |
| [/op](./lenh/op.md) | Cấp quyền OP cho một Player. |
| [/packstack](./lenh/packstack.md) | In danh sách các pack đang được nạp (pack stack) của phía client hoặc server ra khung chat. |
| [/permission (/ops)](./lenh/permission.md) | Xem danh sách, tải lại và áp dụng cấp quyền cho Player. |
| [/reloadconfig](./lenh/reloadconfig.md) | Tải lại các tệp cấu hình liên quan đến biến (variables), dữ liệu bí mật (secrets), quyền hạn... |
| [/reloadpacketlimitconfig](./lenh/reloadpacketlimitconfig.md) | Tải lại cấu hình giới hạn gói tin (packet limit config) từ file. |
| [/save](./lenh/save.md) | Kiểm soát hoặc kiểm tra cách game lưu dữ liệu World xuống ổ đĩa. |
| [/sendshowstoreoffer](./lenh/sendshowstoreoffer.md) | Gửi yêu cầu hiển thị một gói (offer) trong cửa hàng tới Player mục tiêu. |
| [/serveridentity](./lenh/serveridentity.md) | Quản lý khóa định danh (server identity key) của server với các thao tác `save`, `delete`, hoặc `status`. |
| [/setmaxplayers](./lenh/setmaxplayers.md) | Đặt số lượng Player tối đa có thể tham gia phiên chơi hiện tại. |
| [/stop](./lenh/stop.md) | Dừng server (dành cho dedicated server). |
| [/transfer](./lenh/transfer.md) | Chuyển một Player sang một server khác. |
| [/wsserver (/connect)](./lenh/wsserver.md) | Kết nối đến một máy chủ WebSocket theo địa chỉ URL được cung cấp. |
