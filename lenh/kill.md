---
title: /kill
---

# /kill

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Giết Entity (Player, mob, vật phẩm rơi trên đất, v.v.).

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/kill [target: SELECTION]
```

- `[target: SELECTION]` là mục tiêu bị giết
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@e`
  - Bỏ qua thì mặc định giết chính Entity đang chạy lệnh

### Ví dụ

```mccommand
/kill
```

Bạn tự giết chính mình.

```mccommand
/kill @e[type=item]
```

Xóa toàn bộ vật phẩm đang rơi trên đất trong các vùng đang được tải.

```mccommand
/kill @e[type=!player]
```

Giết mọi Entity trừ Player (bao gồm mob, vật phẩm rơi, thuyền, xe mỏ, v.v.).

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Cẩn thận khi dùng `/kill @e` vì sẽ giết cả Player, mob thân thiện và các Entity khác như giá đỡ giáp, khung vật phẩm.
- Dùng `/kill @e` hoặc `/kill @a` trong Repeat Command Block sẽ giết mục tiêu mỗi tick.
