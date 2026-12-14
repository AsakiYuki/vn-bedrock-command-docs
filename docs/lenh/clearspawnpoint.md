---
title: /clearspawnpoint
---

# /clearspawnpoint

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Xóa điểm hồi sinh cá nhân của Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/clearspawnpoint [player: SELECTION]
```

- `[player: SELECTION]` là Player sẽ bị xóa điểm hồi sinh
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@p`
  - Bỏ qua thì mặc định áp dụng cho chính Player đang chạy lệnh

### Ví dụ

```mccommand
/clearspawnpoint
```

Xóa điểm hồi sinh cá nhân của chính bạn.

```mccommand
/clearspawnpoint @a
```

Xóa điểm hồi sinh cá nhân của mọi Player.

```mccommand
/clearspawnpoint Steve
```

Xóa điểm hồi sinh cá nhân của Player tên `Steve`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Sau khi bị xóa điểm hồi sinh cá nhân, Player sẽ quay về hồi sinh tại điểm hồi sinh mặc định của World khi chết.
- Lệnh chỉ xóa điểm hồi sinh cá nhân của Player, không ảnh hưởng đến điểm hồi sinh mặc định của World.
- Khi chạy từ Command Block, cần điền `[player: SELECTION]` vì Command Block không phải là Player.
