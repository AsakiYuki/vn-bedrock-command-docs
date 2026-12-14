---
title: /playanimation
---

# /playanimation

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Cho một hoặc nhiều Entity phát một animation dùng một lần. Lệnh giả định mọi biến liên quan của animation đã được thiết lập đúng sẵn.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/playanimation <entity: SELECTION> <animation: ID> [next_state: ID] [blend_out_time: VAL] [stop_expression: ID] [controller: ID]
```

- `<entity: SELECTION>` là Entity mục tiêu sẽ phát animation
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@e[type=creeper]`
- `<animation: ID>` là tên định danh của animation cần phát, ví dụ `animation.creeper.swelling`
- `[next_state: ID]` là tên trạng thái chuyển sang sau khi animation kết thúc
  - Bỏ qua thì mặc định là `default` (CẦN KIỂM TRA)
- `[blend_out_time: VAL]` là thời gian (tính bằng giây) để chuyển mượt ra khỏi animation sau khi kết thúc
  - Chỉ dùng được khi đã điền `next_state`
  - Bỏ qua thì mặc định là `0` (CẦN KIỂM TRA)
- `[stop_expression: ID]` là biểu thức Molang dùng để dừng animation khi điều kiện đúng
  - Chỉ dùng được khi đã điền `next_state` và `blend_out_time`
- `[controller: ID]` là tên animation controller dùng để phát animation
  - Chỉ dùng được khi đã điền đầy đủ các tham số trước đó

### Ví dụ

```mccommand
/playanimation @e[type=creeper] animation.creeper.swelling
```

Mọi Creeper trong World phát animation phồng người (`animation.creeper.swelling`).

```mccommand
/playanimation @s animation.creeper.swelling default 2
```

Bạn phát animation `animation.creeper.swelling`, sau đó chuyển mượt trong 2 giây rồi về trạng thái `default`.

```mccommand
/playanimation @a animation.player.sleeping default 0 "query.is_sneaking"
```

Mọi Player phát animation `animation.player.sleeping` và dừng lại khi cúi người (`query.is_sneaking`).

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh chỉ chạy hiệu ứng hình ảnh của animation, không kích hoạt hành vi thực tế của Entity (ví dụ Creeper sẽ không phát nổ chỉ vì phát `animation.creeper.swelling`). (CẦN KIỂM TRA)
- Animation chỉ hiển thị đúng nếu các biến và cấu trúc xương (bone) mà animation đó cần có sẵn trên Entity mục tiêu; dùng animation của Entity này lên Entity khác có thể không hoạt động hoặc bị lỗi hiển thị. (CẦN KIỂM TRA)
- Animation tùy chỉnh từ Resource Pack cũng có thể gọi bằng tên định danh của nó. (CẦN KIỂM TRA)
