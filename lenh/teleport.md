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

Dịch chuyển chính người chạy lệnh:

```mccommand
/tp <destination: x y z>
/tp <destination: x y z> [yRot] [xRot]
/tp <destination: x y z> facing <lookAtPosition: x y z>
/tp <destination: x y z> facing <lookAtEntity: target>
/tp <destination: target>
```

Dịch chuyển một mục tiêu khác: thêm `<victim: target>` vào ngay sau `/tp`.

```mccommand
/tp <victim: target> <destination: x y z>
/tp <victim: target> <destination: target>
```

- `<victim: target>` là thứ bị dịch chuyển
- `<destination: x y z>` là tọa độ đến
  - Dùng được `~` (tương đối so với vị trí hiện tại) và `^` (tương đối theo hướng nhìn)
- `<destination: target>` là dịch chuyển tới chỗ của mục tiêu này
- `[yRot]` và `[xRot]` là góc xoay ngang và dọc sau khi đến
- `facing` là sau khi đến thì quay mặt về một tọa độ hoặc một Entity
- `[checkForBlocks: Boolean]` là có kiểm tra Block chắn ở chỗ đến hay không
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
