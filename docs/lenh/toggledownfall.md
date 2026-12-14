---
title: /toggledownfall
---

# /toggledownfall

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Bật hoặc tắt thời tiết mưa trong World (chuyển đổi qua lại giữa trời quang và trời mưa).

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/toggledownfall
```

Lệnh này không có tham số.

### Ví dụ

```mccommand
/toggledownfall
```

Nếu trời đang quang đãng, thời tiết trong World sẽ chuyển sang mưa (hoặc tuyết ở các vùng lạnh). Nếu trời đang mưa hoặc có giông bão, thời tiết sẽ chuyển sang quang đãng.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Muốn chọn cụ thể kiểu thời tiết (trời quang, mưa hoặc giông bão) và thời lượng, bạn có thể dùng lệnh `/weather`.
- Không nên đặt lệnh này trong Repeat Command Block chạy liên tục vì thời tiết sẽ bị bật tắt mỗi tick.
