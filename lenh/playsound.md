---
title: /playsound
---

# /playsound

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Phát một âm thanh cho Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/playsound <sound: ID> [player: SELECTION] [position: POSITION_FLOAT] [volume: VAL] [pitch: VAL] [minimumVolume: VAL]
```

- `<sound: ID>` là tên ID của âm thanh cần phát, ví dụ `random.levelup`, `note.pling`
- `[player: SELECTION]` là Player sẽ nghe thấy âm thanh
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
  - Bỏ qua thì mặc định phát cho người chạy lệnh (CẦN KIỂM TRA)
- `[position: POSITION_FLOAT]` là tọa độ `x y z` nơi âm thanh phát ra
  - Có thể dùng `~` để tính từ nơi chạy lệnh
- `[volume: VAL]` là âm lượng của âm thanh (giá trị lớn hơn giúp tăng tầm nghe)
  - Bỏ qua thì mặc định là `1.0` (CẦN KIỂM TRA)
- `[pitch: VAL]` là cao độ của âm thanh (số lớn hơn cho tiếng cao hơn, số nhỏ hơn cho tiếng trầm hơn)
  - Bỏ qua thì mặc định là `1.0` (CẦN KIỂM TRA)
- `[minimumVolume: VAL]` là âm lượng nhỏ nhất mà Player vẫn nghe thấy khi đứng ngoài phạm vi của âm thanh
  - Bỏ qua thì mặc định là `0.0` (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/playsound random.levelup @s
```

Phát âm thanh lên cấp cho chính bạn.

```mccommand
/playsound mob.villager.yes @a ~ ~ ~ 1 1.5
```

Phát âm thanh dân làng đồng ý tại vị trí chạy lệnh cho mọi Player, với âm lượng `1` và cao độ `1.5` (tiếng cao hơn bình thường).

```mccommand
/playsound note.pling @a 100 64 200 1 1 0.5
```

Phát âm thanh nốt nhạc tại tọa độ `100 64 200` cho mọi Player; những Player ở xa vị trí đó vẫn nghe thấy với âm lượng tối thiểu `0.5`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Muốn điền một tham số ở phía sau (như `pitch`), bạn phải điền đầy đủ các tham số đứng trước nó.
- Nếu dùng `~ ~ ~`, tọa độ phát âm thanh được tính từ nơi chạy lệnh (như vị trí của Player chạy lệnh hoặc của Command Block), không tính từ vị trí của từng mục tiêu trong bộ chọn.
- `<sound: ID>` phải là ID âm thanh có sẵn trong game hoặc ID âm thanh được định nghĩa trong Resource Pack.
- Để tắt âm thanh đang phát, có thể dùng lệnh `/stopsound`.
- Chạy lệnh này trong Repeat Command Block sẽ phát âm thanh chồng lên nhau mỗi tick.
