---
title: /testforblock
---

# /testforblock

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Kiểm tra xem một Block nhất định có đang nằm ở một tọa độ cụ thể trong World hay không.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/testforblock <position: POSITION> <tileName: BLOCK> [blockStates: BLOCK_STATE_ARRAY]
```

- `<position: POSITION>` là tọa độ của Block cần kiểm tra
  - Có thể dùng tọa độ tuyệt đối (`x y z`), tọa độ tương đối (`~ ~ ~`), hoặc tọa độ cục bộ (`^ ^ ^`)
- `<tileName: BLOCK>` là loại Block cần kiểm tra, ví dụ `stone`, `cyan_terracotta`
  - Có thể viết `minecraft:stone`, bỏ `minecraft:` cũng được
- `[blockStates: BLOCK_STATE_ARRAY]` là các trạng thái của Block cần khớp, viết trong dấu ngoặc vuông `[...]`
  - Ví dụ `["open_bit"=true]`
  - Bỏ qua thì lệnh chỉ kiểm tra đúng loại Block mà không phân biệt trạng thái

### Ví dụ

```mccommand
/testforblock 10 64 -5 stone
```

Kiểm tra xem Block tại tọa độ `10 64 -5` có phải là Đá (`stone`) hay không.

```mccommand
/testforblock ~ ~-1 ~ diamond_block
```

Kiểm tra xem Block ngay bên dưới vị trí chạy lệnh có phải là Khối kim cương (`diamond_block`) hay không.

```mccommand
/testforblock 0 65 0 lever ["open_bit"=true]
```

Kiểm tra xem tại tọa độ `0 65 0` có phải là Cần gạt (`lever`) đang ở trạng thái bật hay không.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh sẽ trả về thành công nếu đúng Block tại vị trí đó, và thất bại nếu khác loại Block, sai trạng thái, hoặc khu vực chứa tọa độ đó chưa được tải (unloaded).
- Thường dùng trong Command Block kết hợp với Conditional Chain Command Block hoặc Redstone Comparator để kích hoạt hành động khác khi điều kiện đúng.
- Tọa độ tương đối `~` được tính từ vị trí nơi chạy lệnh (Player hoặc Command Block).
- Tên Block viết bằng ID tiếng Anh, không dùng tên tiếng Việt.
