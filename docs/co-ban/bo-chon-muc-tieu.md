---
title: Bộ chọn mục tiêu
---

# Bộ chọn mục tiêu

> Trang này là bản nháp, chưa được thử trong game.

## Công dụng

Bộ chọn mục tiêu (selector) cho Command biết nó tác động lên ai hoặc cái gì: một Player, mọi Player, hay một loại Mob nào đó.

## Cú pháp

```mccommand
@<biến>[<tham số>=<giá trị>,...]
```

`<biến>` là một trong năm chữ sau:

- `@p` là Player gần nhất
- `@r` là một Player ngẫu nhiên (thêm `type=` thì chọn ngẫu nhiên trong loại Entity đó)
- `@a` là tất cả Player
- `@e` là tất cả Entity (Player, Mob, vật phẩm rơi...)
- `@s` là chính thứ đang chạy Command

Ngoài ra có `@initiator`, là Player đang nói chuyện với NPC, chỉ dùng trong Dialogue.

Phần `[ ]` là tùy chọn, dùng để lọc bớt mục tiêu.

## Tham số hay dùng

| Tham số | Ý nghĩa |
|---|---|
| `type=` | Loại Entity, ví dụ `type=zombie` |
| `name=` | Tên của mục tiêu |
| `tag=` | Mục tiêu có Tag này. Thêm `!` trước giá trị để loại ra |
| `r=` | Bán kính tối đa tính từ chỗ chạy Command |
| `c=` | Số mục tiêu lấy ra. Số dương lấy các mục tiêu gần nhất, số âm lấy các mục tiêu xa nhất |

## Ví dụ

```mccommand
/kill @e[type=zombie,r=10]
```

Giết mọi Zombie trong vòng 10 Block quanh chỗ chạy Command.

```mccommand
/give @a[tag=vip] diamond 1
```

Đưa 1 Kim cương cho mọi Player có Tag `vip`.

## Lưu ý

- `@s` là Entity đang chạy Command, không riêng Player. Command Block là Block chứ không phải Entity nên không có `@s`. Dùng `/execute as <mục tiêu> run ...` để có `@s`.
- Dùng `@e` không có `type=` sẽ chọn cả vật phẩm rơi và các Entity ẩn, dễ gây tác dụng ngoài ý muốn.
