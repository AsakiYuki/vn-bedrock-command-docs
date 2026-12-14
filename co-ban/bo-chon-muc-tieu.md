---
title: Bộ chọn mục tiêu
---

# Bộ chọn mục tiêu

> Trang này là bản nháp, chưa được thử trong game.

## Công dụng

Bộ chọn mục tiêu (selector) cho Command biết nó tác động lên ai hoặc cái gì: một Player, mọi Player, hay một loại Mob nào đó.

## Cú pháp

```
@<biến>[<tham số>=<giá trị>,...]
```

`<biến>` là một trong năm chữ sau:

- `@p` là Player gần nhất
- `@r` là một Player ngẫu nhiên
- `@a` là tất cả Player
- `@e` là tất cả Entity (Player, Mob, vật phẩm rơi...)
- `@s` là chính thứ đang chạy Command

Phần `[ ]` là tùy chọn, dùng để lọc bớt mục tiêu.

## Tham số hay dùng

| Tham số | Ý nghĩa |
|---|---|
| `type=` | Loại Entity, ví dụ `type=zombie` |
| `name=` | Tên của mục tiêu |
| `tag=` | Mục tiêu có Tag này. Thêm `!` trước giá trị để loại ra |
| `r=` | Bán kính tối đa tính từ chỗ chạy Command |
| `c=` | Số mục tiêu lấy ra |

## Ví dụ

```
/kill @e[type=zombie,r=10]
```

Giết mọi Zombie trong vòng 10 Block quanh chỗ chạy Command.

```
/give @a[tag=vip] diamond 1
```

Đưa 1 Kim cương cho mọi Player có Tag `vip`.

## Lưu ý

- `@s` thường dùng trong `/execute` hoặc Function, vì Command Block không phải là Player.
- Dùng `@e` không có `type=` sẽ chọn cả vật phẩm rơi và các Entity ẩn, dễ gây tác dụng ngoài ý muốn.
