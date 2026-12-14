---
title: /fog
---

# /fog

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thêm hoặc xóa hiệu ứng sương mù (fog) cho Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/fog <victim: SELECTION> push <fogId: ID> <userProvidedId: ID>
/fog <victim: SELECTION> <mode: DELETE> <userProvidedId: ID>
```

- `<victim: SELECTION>` là Player chịu tác động
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
- `push` là chế độ thêm một lớp sương mù mới vào danh sách sương mù của Player
- `<fogId: ID>` là ID của cài đặt sương mù muốn áp dụng, ví dụ `minecraft:fog_hell`
  - Có thể dùng ID sương mù có sẵn của game hoặc ID tự tạo trong Resource Pack / Addon
- `<userProvidedId: ID>` là tên nhãn do bạn tự đặt để quản lý lớp sương mù đó (dùng lại khi muốn xóa)
- `<mode: DELETE>` là chế độ xóa sương mù, gồm 2 giá trị:
  - `pop` xóa lớp sương mù có `<userProvidedId: ID>` tương ứng được thêm gần nhất
  - `remove` xóa toàn bộ các lớp sương mù có `<userProvidedId: ID>` tương ứng

### Ví dụ

```mccommand
/fog @s push minecraft:fog_hell nether_fog
```

Áp dụng hiệu ứng sương mù kiểu Nether cho bạn và gắn nhãn là `nether_fog`.

```mccommand
/fog @a pop nether_fog
```

Xóa lớp sương mù mang nhãn `nether_fog` được thêm gần nhất khỏi mọi Player.

```mccommand
/fog @a remove nether_fog
```

Xóa toàn bộ các lớp sương mù mang nhãn `nether_fog` khỏi mọi Player.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Hiệu ứng sương mù được xếp chồng theo thứ tự thêm vào (lớp thêm sau nằm trên cùng).
- Nên đặt `<userProvidedId: ID>` ngắn gọn, không dấu và không chứa khoảng trắng để dễ nhớ khi dùng `pop` hoặc `remove`.
- Nếu chạy `push` nhiều lần với cùng một `<userProvidedId: ID>`, `pop` chỉ gỡ bỏ lần thêm gần nhất còn `remove` sẽ gỡ bỏ tất cả.
- Hiệu ứng sương mù vẫn được lưu lại cho Player khi thoát và vào lại World (CẦN KIỂM TRA).
