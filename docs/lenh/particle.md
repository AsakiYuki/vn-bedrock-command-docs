---
title: /particle
---

# /particle

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Tạo hiệu ứng hạt (particle) tại một vị trí trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/particle <effect: ID> [position: POSITION_FLOAT]
```

- `<effect: ID>` là tên định danh (ID) của hiệu ứng hạt, ví dụ `minecraft:heart_particle`
  - Nên ghi đầy đủ tiền tố `minecraft:` (hoặc tiền tố riêng nếu dùng hiệu ứng từ Addon)
- `[position: POSITION_FLOAT]` là tọa độ `x y z` nơi tạo hiệu ứng hạt
  - Hỗ trợ số thập phân và tọa độ tương đối như `~ ~1 ~`
  - Bỏ qua thì mặc định là vị trí chạy Command

### Ví dụ

```mccommand
/particle minecraft:heart_particle
```

Tạo hiệu ứng hạt trái tim ngay tại vị trí chạy Command.

```mccommand
/particle minecraft:heart_particle ~ ~2 ~
```

Tạo hiệu ứng hạt trái tim ở vị trí cao hơn nơi chạy Command 2 Block.

```mccommand
/particle minecraft:basic_flame_particle 100 65 -20
```

Tạo hiệu ứng hạt lửa tại tọa độ `100 65 -20`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Tọa độ tương đối (`~ ~ ~`) tính từ nơi chạy Command (như vị trí Player hoặc Command Block), không tự tính theo Entity khác. Muốn tạo hạt theo một Entity, hãy kết hợp với `/execute at`.
- Nếu viết sai ID hiệu ứng hạt, Command vẫn có thể chạy mà không hiện hạt nào trong game.
- Chạy trong Repeat Command Block sẽ tạo hiệu ứng mỗi tick; tạo quá nhiều hạt cùng lúc có thể gây giảm khung hình.
