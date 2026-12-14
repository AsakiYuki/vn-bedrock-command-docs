---
title: /gametest
---

# /gametest

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Chạy, tạo và quản lý các bài kiểm thử tự động của GameTest (dành cho người làm Addon sử dụng GameTest Framework / Script API).

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/gametest run <testName: GAMETESTNAME> [rotationSteps: INT]
/gametest runset <tag list (optional flags 'withoutTags' and 'rotationSteps'): MESSAGE_ROOT>
/gametest runthis
/gametest create <testName: ID> [width: INT] [height: INT] [depth: INT]
/gametest clearall
/gametest stopall
```

Ngoài ra còn một số dạng ít dùng hơn.

- `run` là chế độ chạy một bài kiểm thử cụ thể theo tên
- `runset` là chế độ chạy một nhóm bài kiểm thử theo tag
- `runthis` là chế độ chạy bài kiểm thử gần nhất mà Player đang đứng trong phạm vi (CẦN KIỂM TRA)
- `create` là chế độ tạo khung cấu trúc trống cho một bài kiểm thử mới
- `clearall` là chế độ xóa các cấu trúc bài kiểm thử đang có trong World (CẦN KIỂM TRA)
- `stopall` là chế độ dừng tất cả bài kiểm thử đang chạy
- `<testName: GAMETESTNAME>` là tên bài kiểm thử GameTest đã được đăng ký trong Addon
- `[rotationSteps: INT]` là số bước xoay cấu trúc bài kiểm thử khi chạy (CẦN KIỂM TRA)
- `<tag list (optional flags 'withoutTags' and 'rotationSteps'): MESSAGE_ROOT>` là danh sách tag của các bài kiểm thử cần chạy, có thể kèm cờ tùy chọn `withoutTags` và `rotationSteps`
- `<testName: ID>` là tên định danh của khung bài kiểm thử mới cần tạo
- `[width: INT]` là chiều rộng của khung bài kiểm thử
- `[height: INT]` là chiều cao của khung bài kiểm thử
- `[depth: INT]` là chiều sâu của khung bài kiểm thử

### Ví dụ

```mccommand
/gametest run mypack:basic_test
```

Chạy bài kiểm thử có tên `mypack:basic_test` tại nơi chạy lệnh.

```mccommand
/gametest runset suite:all
```

Chạy tất cả bài kiểm thử có gắn tag `suite:all`.

```mccommand
/gametest create test_redstone 5 5 5
```

Tạo một khung cấu trúc bài kiểm thử mới tên `test_redstone` với kích thước 5x5x5 Block.

```mccommand
/gametest stopall
```

Dừng toàn bộ các bài kiểm thử GameTest đang chạy.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh này dành riêng cho GameTest trong quá trình phát triển Addon; nếu World chưa cài Addon có đăng ký bài kiểm thử thì sẽ không có bài kiểm thử nào để chạy.
- World cần bật tùy chọn thử nghiệm Beta APIs để sử dụng GameTest Framework (CẦN KIỂM TRA).
