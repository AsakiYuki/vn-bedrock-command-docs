---
title: /sendshowstoreoffer
---

# /sendshowstoreoffer

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Gửi yêu cầu hiển thị một gói (offer) trong cửa hàng tới Player mục tiêu. Lệnh này thường dùng cho server (CẦN KIỂM TRA).

## Đối tượng có thể dùng Command

- Đối tượng có cấp quyền cao hơn OP (`permission_level 4` theo dữ liệu của Mojang), thường dành cho chủ/host server
- Khả năng chạy từ Command Block, NPC, Function và `/execute`, hoặc Addon (script) với `permission_level 4` (CẦN KIỂM TRA)

## Cú pháp

```mccommand
/sendshowstoreoffer <player: SELECTION> <redirectType: REDIRECTLOCATION> <offerId: ID>
/sendshowstoreoffer <player: SELECTION> server
```

- `<player: SELECTION>` là Player mục tiêu nhận yêu cầu hiển thị cửa hàng
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@p`
- `<redirectType: REDIRECTLOCATION>` là khu vực cửa hàng sẽ mở gói
  - `marketplace`: mở trong Marketplace
  - `character`: mở trong mục tùy chỉnh nhân vật (CẦN KIỂM TRA)
- `<offerId: ID>` là mã ID của gói cửa hàng cần hiển thị (CẦN KIỂM TRA)
- `server` là từ khóa để gửi yêu cầu mở trang cửa hàng của server hiện tại (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/sendshowstoreoffer @a marketplace 00000000-0000-0000-0000-000000000000
```

Gửi yêu cầu hiển thị gói Marketplace có ID `00000000-0000-0000-0000-000000000000` cho mọi Player.

```mccommand
/sendshowstoreoffer Steve character 00000000-0000-0000-0000-000000000000
```

Gửi yêu cầu hiển thị gói thuộc mục `character` có ID `00000000-0000-0000-0000-000000000000` cho Player tên Steve.

```mccommand
/sendshowstoreoffer @p server
```

Gửi yêu cầu mở trang cửa hàng của server cho Player gần nhất.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi cấp quyền cao hơn OP (`permission_level 4` theo dữ liệu của Mojang), thường dành cho chủ/host server.
- `<offerId: ID>` cần là mã gói hợp lệ thì cửa hàng mới mở đúng nội dung mong muốn (CẦN KIỂM TRA).
- Dạng dùng `server` chỉ hoạt động khi server có hỗ trợ hoặc cấu hình trang cửa hàng tương ứng (CẦN KIỂM TRA).
