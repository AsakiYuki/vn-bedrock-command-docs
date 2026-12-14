---
title: /fill
---

# /fill

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Lấp đầy toàn bộ hoặc một phần của vùng hình hộp chữ nhật bằng một loại Block xác định.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/fill <from: POSITION> <to: POSITION> <tileName: BLOCK> <blockStates: BLOCK_STATE_ARRAY> [oldBlockHandling: FILLMODE]
/fill <from: POSITION> <to: POSITION> <tileName: BLOCK> [oldBlockHandling: FILLMODE]
/fill <from: POSITION> <to: POSITION> <tileName: BLOCK> <blockStates: BLOCK_STATE_ARRAY> replace [replaceTileName: BLOCK] [replaceBlockStates: BLOCK_STATE_ARRAY]
/fill <from: POSITION> <to: POSITION> <tileName: BLOCK> replace [replaceTileName: BLOCK] [replaceBlockStates: BLOCK_STATE_ARRAY]
```

- `<from: POSITION>` là tọa độ một góc của vùng cần lấp (`x y z`)
  - Có thể dùng tọa độ tuyệt đối, tọa độ tương đối `~` hoặc tọa độ cục bộ `^`
- `<to: POSITION>` là tọa độ góc đối diện của vùng cần lấp (`x y z`)
- `<tileName: BLOCK>` là ID của Block dùng để lấp, ví dụ `stone`, `oak_planks`, `air`
  - Có thể viết kèm `minecraft:` (như `minecraft:stone`) hoặc bỏ qua
- `<blockStates: BLOCK_STATE_ARRAY>` là trạng thái của Block dùng để lấp, viết trong dấu ngoặc vuông, ví dụ `["key"=value]`
  - Bỏ qua nếu dùng trạng thái mặc định của Block
- `[oldBlockHandling: FILLMODE]` là cách xử lý các Block đã có sẵn trong vùng
  - Bỏ qua thì mặc định là thay thế toàn bộ Block cũ (tương đương `replace`)
  - `outline` chỉ đặt Block mới ở lớp vỏ ngoài của vùng, giữ nguyên các Block bên trong
  - `hollow` đặt Block mới ở lớp vỏ ngoài của vùng và thay toàn bộ phần bên trong thành `air`
  - `destroy` phá hủy các Block cũ trong vùng (rơi vật phẩm như bị đào) rồi đặt Block mới
  - `keep` chỉ đặt Block mới vào những vị trí đang là `air`, giữ nguyên các Block khác
- `replace` là chế độ thay thế Block cũ trong vùng
  - Nếu không ghi `[replaceTileName: BLOCK]`, toàn bộ Block trong vùng sẽ bị thay thế
- `[replaceTileName: BLOCK]` là ID của loại Block cũ cần được thay thế khi dùng chế độ `replace`
  - Chỉ những Block khớp với ID này mới bị thay, các Block khác được giữ nguyên
- `[replaceBlockStates: BLOCK_STATE_ARRAY]` là trạng thái cụ thể của `[replaceTileName: BLOCK]` cần thay thế

### Ví dụ

```mccommand
/fill ~ ~ ~ ~5 ~2 ~5 stone
```

Lấp đầy vùng hình hộp kích thước 6×3×6 Block tính từ vị trí chạy lệnh theo chiều dương các trục X, Y, Z bằng Đá (`stone`).

```mccommand
/fill 0 64 0 10 70 10 glass hollow
```

Tạo một khối hộp rỗng bằng Kính (`glass`) từ tọa độ `0 64 0` đến `10 70 10`, phần không gian bên trong trở thành `air`.

```mccommand
/fill ~-5 ~-1 ~-5 ~5 ~-1 ~5 grass_block replace dirt
```

Trong lớp phẳng 11×11 Block nằm ngay dưới vị trí chạy lệnh, chỉ thay các Block Đất (`dirt`) thành Block Cỏ (`grass_block`), các Block khác giữ nguyên.

```mccommand
/fill 10 64 10 15 68 15 air
```

Xóa toàn bộ Block trong vùng từ `10 64 10` đến `15 68 15` bằng cách lấp đầy `air`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Toàn bộ vùng giữa `<from: POSITION>` và `<to: POSITION>` phải đang được tải (loaded) trong World, nếu không lệnh sẽ báo lỗi.
- Một lần chạy `/fill` có giới hạn tối đa 32.768 Block trong vùng chọn (CẦN KIỂM TRA).
- Tọa độ tương đối `~` luôn tính từ vị trí thực thi lệnh (vị trí của Player, Command Block, hoặc vị trí hiện tại của `/execute`).
- Dùng chế độ `destroy` trên vùng lớn sẽ tạo ra rất nhiều Entity vật phẩm rơi, dễ gây lag World.
- Tên Block viết bằng ID tiếng Anh, không dùng tên tiếng Việt.
