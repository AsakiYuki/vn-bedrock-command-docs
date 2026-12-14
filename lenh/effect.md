---
title: /effect
---

# /effect

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thêm hoặc xóa hiệu ứng (Status Effect) cho Player hoặc Entity.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

Thêm hiệu ứng:

```mccommand
/effect <player: target> <effect: Effect> [seconds: int] [amplifier: int] [hideParticles: Boolean]
```

- `<player: target>` là mục tiêu
  - Có thể là Player hoặc Entity khác
- `<effect: Effect>` là hiệu ứng, ví dụ `speed`, `regeneration`, `night_vision`
- `[seconds: int]` là thời gian, tính bằng giây
  - Bỏ qua thì dùng thời gian mặc định của game
- `[amplifier: int]` là cấp của hiệu ứng, bắt đầu từ 0
  - 0 là cấp I, 1 là cấp II, 2 là cấp III...
- `[hideParticles: Boolean]` là ẩn hạt hiệu ứng quanh người
  - `true` là ẩn, `false` là hiện

Thêm hiệu ứng không bao giờ hết:

```mccommand
/effect <player: target> <effect: Effect> infinite [amplifier: int] [hideParticles: Boolean]
```

Xóa hiệu ứng:

```mccommand
/effect <player: target> clear [effect: Effect]
```

- Bỏ `[effect: Effect]` thì xóa mọi hiệu ứng của mục tiêu

### Ví dụ

```mccommand
/effect @s speed 60 1
```

Bạn chạy nhanh cấp II trong 60 giây.

```mccommand
/effect @a night_vision infinite 0 true
```

Mọi Player nhìn được trong bóng tối mãi mãi và không thấy hạt hiệu ứng.

```mccommand
/effect @s clear
```

Xóa mọi hiệu ứng của bạn.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Dùng Repeat Command Block với thời gian ngắn để giữ một hiệu ứng liên tục. Cách gọn hơn là dùng `infinite`.
- Danh sách tên hiệu ứng đầy đủ nằm trong dữ liệu của Mojang và thay đổi theo phiên bản.
