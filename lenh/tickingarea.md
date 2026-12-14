---
title: /tickingarea
---

# /tickingarea

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thêm, xóa, xem danh sách hoặc cài đặt tải trước (preload) cho các vùng ticking area — những vùng luôn được tải và cập nhật (như mạch Redstone, Command Block, Entity) ngay cả khi không có Player ở gần.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/tickingarea add <from: POSITION> <to: POSITION> [name: ID] [preload: BOOLEAN]
/tickingarea add circle <center: POSITION> <radius: INT> [name: ID] [preload: BOOLEAN]
/tickingarea remove <position: POSITION>
/tickingarea remove <name: ID>
/tickingarea remove_all
/tickingarea list [all-dimensions]
/tickingarea preload <position: POSITION> [preload: BOOLEAN]
/tickingarea preload <name: ID> [preload: BOOLEAN]
```

- `add` là thêm một vùng ticking area mới trong chiều không gian hiện tại
- `<from: POSITION>` là tọa độ góc bắt đầu của vùng chữ nhật
- `<to: POSITION>` là tọa độ góc đối diện của vùng chữ nhật
- `circle` là tạo vùng ticking area dạng hình tròn
- `<center: POSITION>` là tọa độ tâm của vùng tròn
- `<radius: INT>` là bán kính của vùng tròn, tính theo chunk
  - Giới hạn bán kính từ 1 đến 4 chunk (CẦN KIỂM TRA)
- `[name: ID]` là tên đặt cho vùng ticking area
  - Không bắt buộc; bỏ qua thì game tự đặt tên
- `[preload: BOOLEAN]` là bật (`true`) hoặc tắt (`false`) tải trước vùng ticking area
  - Khi dùng với `add`, bỏ qua thì mặc định là `false` (CẦN KIỂM TRA)
  - Khi dùng với `preload`, bỏ qua thì hiển thị trạng thái preload hiện tại của vùng đó (CẦN KIỂM TRA)
- `remove` là xóa vùng ticking area trong chiều không gian hiện tại
- `<position: POSITION>` là tọa độ nằm trong vùng ticking area cần xóa hoặc chỉnh preload
- `<name: ID>` là tên của vùng ticking area cần xóa hoặc chỉnh preload
- `remove_all` là xóa tất cả các vùng ticking area trong chiều không gian hiện tại
- `list` là hiển thị danh sách các vùng ticking area trong chiều không gian hiện tại
- `[all-dimensions]` là hiển thị thêm các vùng ticking area ở mọi chiều không gian trong World
- `preload` là xem hoặc đặt lại trạng thái tải trước của vùng ticking area theo tọa độ hoặc tên

### Ví dụ

```mccommand
/tickingarea add 0 0 0 32 0 32 hub
```

Tạo một vùng ticking area hình chữ nhật tên `hub` bao phủ các chunk từ tọa độ `0 0 0` đến `32 0 32` trong chiều không gian hiện tại.

```mccommand
/tickingarea add circle ~ ~ ~ 2 spawn_area
```

Tạo một vùng ticking area hình tròn tên `spawn_area` có tâm tại vị trí chạy lệnh với bán kính 2 chunk.

```mccommand
/tickingarea list all-dimensions
```

Liệt kê tất cả các vùng ticking area đang có ở mọi chiều không gian trong World.

```mccommand
/tickingarea remove hub
```

Xóa vùng ticking area có tên `hub` trong chiều không gian hiện tại.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Vùng ticking area hoạt động theo từng chunk (trải dài theo chiều dọc của World), nên giá trị tọa độ Y trong `<from: POSITION>`, `<to: POSITION>`, `<center: POSITION>` hay `<position: POSITION>` không giới hạn độ cao của vùng.
- Mỗi World có giới hạn tối đa số vùng ticking area và số chunk mỗi vùng (thường là 10 vùng mỗi World và tối đa 100 chunk cho một vùng chữ nhật) (CẦN KIỂM TRA).
- Tạo quá nhiều vùng ticking area có thể làm giảm hiệu năng của World vì nhiều Block và Entity luôn được xử lý liên tục.
- Khi dùng `~ ~ ~`, tọa độ được tính từ nơi chạy lệnh (vị trí của Player, Command Block hoặc đối tượng gọi `/execute`).
