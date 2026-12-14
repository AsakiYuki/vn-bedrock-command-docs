---
title: /event
---

# /event

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Kích hoạt một sự kiện (event) trên Entity được chỉ định, dùng để thay đổi trạng thái hoặc hành vi của Entity (như biến Creeper thành Creeper tích điện, làm thú con trưởng thành, kích hoạt hành vi đặc biệt từ Addon...).

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/event entity <target: SELECTION> <eventName: ENTITYEVENTS>
```

- `entity` là từ khóa cố định chỉ định mục tiêu là Entity
- `<target: SELECTION>` là các Entity cần kích hoạt sự kiện
  - Có thể là bộ chọn như `@e[type=creeper]`, `@s`, `@p` hoặc tên Player
- `<eventName: ENTITYEVENTS>` là tên sự kiện muốn kích hoạt, ví dụ `minecraft:become_charged`, `minecraft:ageable_grow_up`
  - Gồm các sự kiện có sẵn của game (thường có tiền tố `minecraft:` hoặc không) và các sự kiện tùy chỉnh từ Behavior Pack / Addon

### Ví dụ

```mccommand
/event entity @e[type=creeper] minecraft:become_charged
```

Biến tất cả Creeper đang được tải trong World thành Creeper tích điện (Charged Creeper).

```mccommand
/event entity @e[type=cow] minecraft:ageable_grow_up
```

Làm tất cả Bò con đang được tải trong World lớn thành Bò trưởng thành ngay lập tức.

```mccommand
/event entity @e[type=creeper,r=10] minecraft:start_exploding_forced
```

Kích hoạt tất cả Creeper trong bán kính 10 Block quanh nơi chạy lệnh bắt đầu phát nổ.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Mỗi loại Entity chỉ phản hồi với những sự kiện mà nó hỗ trợ (được khai báo trong Behavior Pack). Nếu gọi một sự kiện không thuộc về loại Entity đó thì sẽ không có tác dụng.
- Lệnh này rất hữu ích cho người làm map và Addon để kích hoạt các sự kiện tùy chỉnh của Entity.
- Chỉ tác động lên các Entity đang nằm trong khu vực đã được tải của World.
