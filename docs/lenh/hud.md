---
title: /hud
---

# /hud

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Ẩn hoặc khôi phục hiển thị các thành phần giao diện (HUD) trên màn hình của Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/hud <target: SELECTION> <visible: HUDVISIBILITY> [hud_element: HUDELEMENT]
```

- `<target: SELECTION>` là mục tiêu bị thay đổi HUD
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
- `<visible: HUDVISIBILITY>` là trạng thái hiển thị
  - `hide`: ẩn thành phần HUD
  - `reset`: khôi phục thành phần HUD về mặc định
- `[hud_element: HUDELEMENT]` là thành phần HUD cần tác động
  - Bỏ qua thì mặc định áp dụng cho `all`
  - Các giá trị hỗ trợ:
    - `all`: tất cả các thành phần HUD
    - `air_bubbles`: thanh bong bóng khí khi ở dưới nước
    - `armor`: thanh giáp
    - `crosshair`: tâm ngắm giữa màn hình
    - `health`: thanh máu
    - `horse_health`: thanh máu của thú cưỡi
    - `hotbar`: thanh công cụ phía dưới màn hình
    - `hunger`: thanh đói
    - `item_text`: dòng tên vật phẩm hiện phía trên thanh công cụ
    - `paperdoll`: hình nhân vật thu nhỏ ở góc màn hình
    - `progress_bar`: thanh kinh nghiệm / thanh tiến trình
    - `status_effects`: biểu tượng các hiệu ứng trạng thái
    - `tooltips`: gợi ý thao tác nút bấm trên màn hình
    - `touch_controls`: các nút điều khiển cảm ứng

### Ví dụ

```mccommand
/hud @s hide
```

Ẩn toàn bộ các thành phần HUD của bạn.

```mccommand
/hud @a hide crosshair
```

Ẩn tâm ngắm của mọi Player.

```mccommand
/hud @s reset hotbar
```

Khôi phục thanh công cụ của bạn về trạng thái hiển thị mặc định.

```mccommand
/hud @a reset
```

Khôi phục toàn bộ các thành phần HUD của mọi Player về mặc định.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Thường dùng trong map phiêu lưu hoặc cutscene để làm gọn màn hình của Player.
- Khi đã dùng `hide`, hãy nhớ dùng lại `reset` cho Player khi kết thúc cảnh hoặc rời khu vực để tránh bị ẩn HUD vĩnh viễn trong phiên chơi. (CẦN KIỂM TRA)
