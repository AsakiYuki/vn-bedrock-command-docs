---
title: /clone
---

# /clone

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Sao chép các Block từ một vùng này sang một vùng khác trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/clone <begin: POSITION> <end: POSITION> <destination: POSITION> [maskMode: MASKMODE] [cloneMode: CLONEMODE]
/clone <begin: POSITION> <end: POSITION> <destination: POSITION> filtered <cloneMode: CLONEMODE> <tileName: BLOCK> [blockStates: BLOCK_STATE_ARRAY]
```

- `<begin: POSITION>` là tọa độ một góc của vùng nguồn cần sao chép
- `<end: POSITION>` là tọa độ góc đối diện của vùng nguồn cần sao chép
- `<destination: POSITION>` là tọa độ góc nhỏ nhất (X, Y, Z thấp nhất) của vùng đích
- `[maskMode: MASKMODE]` là chế độ lọc Block khi sao chép
  - `replace`: sao chép toàn bộ Block, kể cả không khí (`air`) (mặc định nếu bỏ qua)
  - `masked`: chỉ sao chép các Block không phải không khí (`air`), giữ nguyên các Block đang có ở vùng đích tại vị trí tương ứng với không khí
- `[cloneMode: CLONEMODE]` (hoặc `<cloneMode: CLONEMODE>` khi dùng `filtered`) là cách xử lý vùng nguồn và vùng đích
  - `normal`: sao chép bình thường, vùng nguồn và vùng đích không được chồng lên nhau (mặc định nếu bỏ qua ở dạng đầu)
  - `force`: cho phép sao chép kể cả khi vùng nguồn và vùng đích chồng lên nhau
  - `move`: di chuyển Block sang vùng đích rồi xóa vùng nguồn thành không khí, cho phép vùng nguồn và vùng đích chồng lên nhau
- `filtered` là chế độ chỉ sao chép đúng một loại Block nhất định
  - Khi dùng `filtered`, bắt buộc phải điền `<cloneMode: CLONEMODE>` và `<tileName: BLOCK>`
- `<tileName: BLOCK>` là ID của loại Block cần lọc để sao chép, ví dụ `stone`
  - Có thể viết `minecraft:stone`, bỏ `minecraft:` cũng được
- `[blockStates: BLOCK_STATE_ARRAY]` là danh sách trạng thái của Block cần lọc, viết trong dấu ngoặc vuông `[...]`

### Ví dụ

```mccommand
/clone 0 64 0 5 68 5 20 64 0
```

Sao chép toàn bộ Block trong khối hộp từ tọa độ `0 64 0` đến `5 68 5` sang vùng đích bắt đầu từ góc `20 64 0`.

```mccommand
/clone ~1 ~ ~1 ~5 ~4 ~5 ~10 ~ ~1 masked move
```

Di chuyển các Block (trừ không khí) trong vùng từ `~1 ~ ~1` đến `~5 ~4 ~5` (tính từ vị trí chạy lệnh) sang vùng đích bắt đầu từ `~10 ~ ~1`, đồng thời xóa vùng nguồn thành không khí.

```mccommand
/clone 0 64 0 10 70 10 20 64 0 filtered normal stone
```

Chỉ sao chép các Block `stone` trong vùng từ `0 64 0` đến `10 70 10` sang vùng đích bắt đầu từ `20 64 0`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Cả vùng nguồn và vùng đích phải nằm trong các khu vực đã được tải (loaded chunks), nếu không lệnh sẽ thất bại.
- Lệnh chỉ sao chép Block (kèm dữ liệu của Block như vật phẩm trong rương), không sao chép Entity.
- Tổng số Block trong vùng sao chép có giới hạn tối đa; vùng quá lớn sẽ không thể thực hiện.
- Khi dùng tọa độ tương đối `~`, tọa độ được tính từ vị trí chạy lệnh (vị trí của Player, Command Block, hoặc vị trí hiện tại của `/execute`).
