---
title: /titleraw
---

# /titleraw

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Hiển thị, điều chỉnh hoặc xóa chữ tiêu đề trên màn hình của Player bằng định dạng JSON (rawtext), hỗ trợ chèn tên mục tiêu, điểm số, chuỗi dịch và định dạng văn bản.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/titleraw <player: SELECTION> clear
/titleraw <player: SELECTION> reset
/titleraw <player: SELECTION> <titleLocation: TITLERAWSET> <raw json titleText: JSON_OBJECT>
/titleraw <player: SELECTION> times <fadeIn: INT> <stay: INT> <fadeOut: INT>
```

- `<player: SELECTION>` là Player nhận tiêu đề
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
- `clear` là xóa tiêu đề đang hiển thị trên màn hình
- `reset` là đặt lại thời gian hiển thị tiêu đề về mặc định và xóa tiêu đề đang hiện (CẦN KIỂM TRA)
- `<titleLocation: TITLERAWSET>` là vị trí hiển thị chữ, gồm `title` (chữ lớn giữa màn hình), `subtitle` (chữ phụ bên dưới `title`) hoặc `actionbar` (dòng chữ phía trên thanh vật phẩm)
- `<raw json titleText: JSON_OBJECT>` là nội dung tiêu đề viết dạng JSON `rawtext`, ví dụ `{"rawtext":[{"text":"Xin chào"}]}`
- `times` là tùy chọn để chỉnh thời gian xuất hiện của tiêu đề
- `<fadeIn: INT>` là thời gian chữ hiện dần, tính bằng tick
- `<stay: INT>` là thời gian chữ giữ nguyên trên màn hình, tính bằng tick
- `<fadeOut: INT>` là thời gian chữ mờ dần, tính bằng tick

### Ví dụ

```mccommand
/titleraw @a title {"rawtext":[{"text":"Chào mừng!"}]}
```

Mọi Player thấy dòng chữ "Chào mừng!" hiện lớn ở giữa màn hình.

```mccommand
/titleraw @s actionbar {"rawtext":[{"text":"Người chơi: "},{"selector":"@s"}]}
```

Phía trên thanh vật phẩm của bạn hiện dòng chữ "Người chơi: " kèm tên của chính bạn.

```mccommand
/titleraw @a times 10 40 10
```

Đặt thời gian hiện dần là 10 tick, giữ nguyên là 40 tick và mờ dần là 10 tick cho các tiêu đề tiếp theo của mọi Player.

```mccommand
/titleraw @a clear
```

Xóa tiêu đề đang hiển thị trên màn hình của mọi Player.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- `subtitle` chỉ hiện ra khi có một `title` được hiển thị kèm theo.
- `times` chỉ ảnh hưởng đến `title` và `subtitle`, không ảnh hưởng đến `actionbar` (CẦN KIỂM TRA).
- Chuỗi JSON cần đúng cú pháp `rawtext` (bọc trong `{"rawtext":[...]}`), nếu sai định dạng lệnh sẽ báo lỗi.
