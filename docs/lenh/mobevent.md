---
title: /mobevent
---

# /mobevent

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Bật, tắt hoặc kiểm tra xem các sự kiện mob nào được phép diễn ra trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/mobevent <event: MOBEVENT> [value: BOOLEAN]
```

- `<event: MOBEVENT>` là tên sự kiện mob cần bật, tắt hoặc kiểm tra
  - `minecraft:pillager_patrols_event`: sự kiện đội tuần tra Pillager
  - `minecraft:wandering_trader_event`: sự kiện Thương nhân lang thang (Wandering Trader)
  - `minecraft:ender_dragon_event`: sự kiện Rồng Ender (Ender Dragon)
  - `events_enabled`: bật hoặc tắt chung toàn bộ các sự kiện mob
- `[value: BOOLEAN]` là trạng thái muốn đặt (`true` để bật, `false` để tắt)
  - Bỏ qua thì lệnh sẽ hiển thị trạng thái hiện tại của sự kiện đó

### Ví dụ

```mccommand
/mobevent minecraft:wandering_trader_event false
```

Tắt sự kiện Thương nhân lang thang xuất hiện trong World.

```mccommand
/mobevent minecraft:pillager_patrols_event
```

Hiển thị trạng thái hiện tại (bật hay tắt) của sự kiện đội tuần tra Pillager.

```mccommand
/mobevent events_enabled false
```

Tắt toàn bộ các sự kiện mob trong World.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Khi `events_enabled` đang là `false`, toàn bộ các sự kiện mob đều bị tắt ngay cả khi từng sự kiện riêng lẻ đang để `true`.
- Lệnh này chỉ ảnh hưởng đến việc kích hoạt sự kiện mới, không tự động xóa các Entity đã xuất hiện trước đó.
