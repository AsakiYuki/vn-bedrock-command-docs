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
/effect <player: SELECTION> <effect: EFFECT> [seconds: INT] [amplifier: INT] [hideParticles: BOOLEAN]
```

- `<player: SELECTION>` là mục tiêu
  - Có thể là Player hoặc Entity khác
- `<effect: EFFECT>` là hiệu ứng, ví dụ `speed`, `regeneration`, `night_vision`
- `[seconds: INT]` là thời gian, tính bằng giây
  - Bỏ qua thì dùng thời gian mặc định của game
- `[amplifier: INT]` là cấp của hiệu ứng, bắt đầu từ 0
  - 0 là cấp I, 1 là cấp II, 2 là cấp III...
- `[hideParticles: BOOLEAN]` là ẩn hạt hiệu ứng quanh người
  - `true` là ẩn, `false` là hiện

Thêm hiệu ứng không bao giờ hết:

```mccommand
/effect <player: SELECTION> <effect: EFFECT> infinite [amplifier: INT] [hideParticles: BOOLEAN]
```

Xóa hiệu ứng:

```mccommand
/effect <player: SELECTION> clear [effect: EFFECT]
```

- Bỏ `[effect: EFFECT]` thì xóa mọi hiệu ứng của mục tiêu

### Ví dụ

```mccommand
/effect <player: SELECTION> <effect: EFFECT> [seconds: INT] [amplifier: INT] [hideParticles: BOOLEAN]
```

Bạn chạy nhanh cấp II trong 60 giây.

```mccommand
/effect <player: SELECTION> <effect: EFFECT> infinite [amplifier: INT] [hideParticles: BOOLEAN]
```

Mọi Player nhìn được trong bóng tối mãi mãi và không thấy hạt hiệu ứng.

```mccommand
/effect <player: SELECTION> clear [effect: EFFECT]
```

Xóa mọi hiệu ứng của bạn.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Dùng Repeat Command Block với thời gian ngắn để giữ một hiệu ứng liên tục. Cách gọn hơn là dùng `infinite`.
- Danh sách tên hiệu ứng đầy đủ nằm trong dữ liệu của Mojang và thay đổi theo phiên bản.
