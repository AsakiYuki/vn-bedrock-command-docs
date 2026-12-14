---
title: /teleport (/tp)
---

# /teleport (/tp)

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Dịch chuyển Player hoặc Entity tới một tọa độ, hoặc tới chỗ một Entity khác. `/tp` là tên viết tắt của `/teleport`.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

Mojang liệt kê các dạng sau (`/tp` là tên viết tắt của `/teleport`). Nếu không có `<victim: SELECTION>` thì người chạy lệnh là thứ bị dịch chuyển:

```mccommand
/teleport <destination: POSITION_FLOAT> [checkForBlocks: BOOLEAN] [forceProvidedPositionOnDimensionChange: BOOLEAN]
/teleport <destination: POSITION_FLOAT> [yRot: RVAL] [xRot: RVAL] [checkForBlocks: BOOLEAN] [forceProvidedPositionOnDimensionChange: BOOLEAN]
/teleport <destination: POSITION_FLOAT> facing <lookAtPosition: POSITION_FLOAT> [checkForBlocks: BOOLEAN] [forceProvidedPositionOnDimensionChange: BOOLEAN]
/teleport <destination: POSITION_FLOAT> facing <lookAtEntity: SELECTION> [checkForBlocks: BOOLEAN] [forceProvidedPositionOnDimensionChange: BOOLEAN]
/teleport <victim: SELECTION> <destination: POSITION_FLOAT> [yRot: RVAL] [xRot: RVAL] [checkForBlocks: BOOLEAN] [forceProvidedPositionOnDimensionChange: BOOLEAN]
/teleport <victim: SELECTION> <destination: POSITION_FLOAT> [checkForBlocks: BOOLEAN] [forceProvidedPositionOnDimensionChange: BOOLEAN]
/teleport <victim: SELECTION> <destination: POSITION_FLOAT> facing <lookAtPosition: POSITION_FLOAT> [checkForBlocks: BOOLEAN] [forceProvidedPositionOnDimensionChange: BOOLEAN]
/teleport <victim: SELECTION> <destination: POSITION_FLOAT> facing <lookAtEntity: SELECTION> [checkForBlocks: BOOLEAN] [forceProvidedPositionOnDimensionChange: BOOLEAN]
/teleport <destination: SELECTION>
/teleport <victim: SELECTION> <destination: SELECTION> [checkForBlocks: BOOLEAN] [forceProvidedPositionOnDimensionChange: BOOLEAN]
```

- `<victim: SELECTION>` là thứ bị dịch chuyển
- `<destination: POSITION_FLOAT>` là tọa độ đến (`x y z`)
  - Dùng được `~` (tương đối so với vị trí hiện tại) và `^` (tương đối theo hướng nhìn)
- `<destination: SELECTION>` là dịch chuyển tới chỗ của mục tiêu này
- `[yRot: RVAL]` và `[xRot: RVAL]` là góc xoay ngang và dọc sau khi đến
- `facing <lookAtPosition: POSITION_FLOAT>` hoặc `facing <lookAtEntity: SELECTION>` là sau khi đến thì quay mặt về một tọa độ hoặc một Entity
- `[checkForBlocks: BOOLEAN]` là có kiểm tra Block chắn ở chỗ đến hay không
  - Là tham số tùy chọn, thêm vào cuối hầu hết các dạng ở trên

### Ví dụ

```mccommand
/tp @s 100 64 -200
```

Bạn đến tọa độ 100 64 -200.

```mccommand
/tp @a ~ ~10 ~
```

Mọi Player bị dịch chuyển về cùng một điểm, cao hơn 10 Block so với **nơi chạy lệnh**.

```mccommand
/execute as @a at @s run tp @s ~ ~10 ~
```

Mỗi Player được nâng lên 10 Block so với chỗ đang đứng của chính họ.

```mccommand
/tp @s @p[name=Alex]
```

Bạn đến chỗ Player tên Alex.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- `~` và `^` luôn tính từ nơi chạy lệnh (người gõ lệnh hay Command Block), không tính từ mục tiêu bị dịch chuyển. Muốn tính từ từng mục tiêu thì dùng `/execute as <mục tiêu> at @s run tp @s ...`.
