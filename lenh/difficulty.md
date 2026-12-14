---
title: /difficulty
---

# /difficulty

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thay đổi mức độ khó của World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/difficulty <difficulty: DIFFICULTY>
/difficulty <difficulty: INT>
```

- `<difficulty: DIFFICULTY>` là mức độ khó viết bằng chữ
  - Các giá trị hợp lệ: `peaceful` (`p`), `easy` (`e`), `normal` (`n`), `hard` (`h`)
- `<difficulty: INT>` là mức độ khó viết bằng số nguyên
  - `0` là `peaceful`, `1` là `easy`, `2` là `normal`, `3` là `hard`

### Ví dụ

```mccommand
/difficulty peaceful
```

Đặt độ khó của World thành Peaceful (Bình yên).

```mccommand
/difficulty h
```

Đặt độ khó của World thành Hard (Khó).

```mccommand
/difficulty 2
```

Đặt độ khó của World thành Normal (Bình thường).

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Thay đổi áp dụng ngay lập tức cho toàn bộ World.
- Khi chuyển sang `peaceful`, các Entity thù địch hiện có trong World sẽ biến mất và không tự xuất hiện thêm.
- Bạn có thể dùng chữ viết tắt (`p`, `e`, `n`, `h`) hoặc số (`0` đến `3`) để nhập nhanh hơn, đặc biệt tiện khi dùng trong Command Block hoặc Function.
