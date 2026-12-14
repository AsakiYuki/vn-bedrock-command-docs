---
title: /music
---

# /music

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Điều khiển việc phát nhạc nền trong World (phát ngay, thêm vào hàng đợi, dừng nhạc hoặc chỉnh âm lượng).

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/music queue <trackName: ID> [volume: VAL] [fadeSeconds: VAL] [repeatMode: MUSICREPEATMODE]
/music play <trackName: ID> [volume: VAL] [fadeSeconds: VAL] [repeatMode: MUSICREPEATMODE]
/music stop [fadeSeconds: VAL]
/music volume <volume: VAL>
```

- `queue` là chế độ thêm bản nhạc vào hàng đợi để phát sau khi bản nhạc hiện tại kết thúc
- `play` là chế độ phát ngay bản nhạc mới (thay thế bản nhạc đang phát)
- `stop` là chế độ dừng bản nhạc đang phát
- `volume` là chế độ chỉnh âm lượng của bản nhạc đang phát
- `<trackName: ID>` là tên định danh của bản nhạc cần phát, ví dụ `music.game` hoặc `record.cat`
- `<volume: VAL>` và `[volume: VAL]` là mức âm lượng của bản nhạc
  - Giá trị thường nằm trong khoảng từ `0.0` đến `1.0`, bỏ qua thì mặc định là `1.0` (CẦN KIỂM TRA)
- `[fadeSeconds: VAL]` là thời gian chuyển âm lượng mượt mà (tính bằng giây) khi bắt đầu hoặc dừng bản nhạc
  - Giá trị thường nằm trong khoảng từ `0.0` đến `10.0`, bỏ qua thì mặc định là `0.0` (CẦN KIỂM TRA)
- `[repeatMode: MUSICREPEATMODE]` là chế độ lặp lại bản nhạc
  - Chỉ nhận một trong hai giá trị: `play_once` (phát một lần) hoặc `loop` (lặp lại liên tục)
  - Bỏ qua thì mặc định là `play_once` (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/music play record.cat
```

Phát ngay bản nhạc `record.cat` cho mọi Player trong World.

```mccommand
/music play music.game 0.8 2 loop
```

Phát ngay bản nhạc `music.game` với âm lượng `0.8`, tăng dần âm lượng trong `2` giây và lặp lại liên tục.

```mccommand
/music queue record.pigstep 1 0 play_once
```

Thêm bản nhạc `record.pigstep` vào hàng đợi để phát một lần sau khi bản nhạc hiện tại kết thúc.

```mccommand
/music volume 0.5
```

Chỉnh âm lượng bản nhạc đang phát xuống `0.5`.

```mccommand
/music stop 3
```

Dừng bản nhạc đang phát và giảm dần âm lượng trong `3` giây.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh `/music` không có tham số chọn mục tiêu, nên sẽ áp dụng cho mọi Player trong World.
- Player vẫn cần bật âm lượng nhạc (Music) trong cài đặt game để nghe được bản nhạc đang phát.
- Nếu muốn dùng nhạc tùy chỉnh, bạn cần thêm bản nhạc đó thông qua Resource Pack (Addon) rồi gọi theo tên định danh đã khai báo.
