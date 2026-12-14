---
title: /kick
---

# /kick

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đuổi Player ra khỏi server hoặc phiên chơi mạng.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/kick <name: SELECTION> <reason: MESSAGE_ROOT>
```

- `<name: SELECTION>` là Player bị đuổi
  - Có thể là tên Player hoặc bộ chọn như `@p`, `@r`, `@a`
  - Nếu tên Player có dấu cách, đặt tên trong dấu ngoặc kép `"..."`
- `<reason: MESSAGE_ROOT>` là lý do đuổi, hiển thị cho Player bị đuổi

### Ví dụ

```mccommand
/kick Steve Vi phạm nội quy
```

Đuổi Player tên `Steve` ra khỏi server với lý do `Vi phạm nội quy`.

```mccommand
/kick "Alex 01" AFK quá lâu
```

Đuổi Player tên `Alex 01` ra khỏi server với lý do `AFK quá lâu`.

```mccommand
/kick @r Hết lượt chơi
```

Đuổi ngẫu nhiên 1 Player ra khỏi server với lý do `Hết lượt chơi`.

## Lưu ý

- Lệnh này đòi quyền OP.
- `/kick` chỉ đuổi Player khỏi phiên chơi hiện tại, không cấm vĩnh viễn — Player vẫn có thể vào lại.
- Không thể dùng lệnh này để đuổi chủ phòng (host) của World đang mở mạng (CẦN KIỂM TRA).
- Nếu bỏ trống phần `<reason: MESSAGE_ROOT>`, một số phiên bản vẫn cho chạy với thông báo mặc định (CẦN KIỂM TRA).
