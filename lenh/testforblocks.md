---
title: /testforblocks
---

# /testforblocks

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Kiểm tra xem các Block trong hai vùng có khớp với nhau hay không.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/testforblocks <begin: POSITION> <end: POSITION> <destination: POSITION> [mode: TESTFORBLOCKSMODE]
```

- `<begin: POSITION>` là tọa độ góc thứ nhất của vùng mẫu cần so sánh
- `<end: POSITION>` là tọa độ góc đối diện của vùng mẫu cần so sánh
- `<destination: POSITION>` là tọa độ góc có giá trị X, Y, Z nhỏ nhất của vùng đích muốn kiểm tra
- `[mode: TESTFORBLOCKSMODE]` là chế độ so sánh
  - `all`: so sánh toàn bộ Block trong vùng, kể cả không khí (mặc định nếu bỏ qua)
  - `masked`: bỏ qua các Block không khí trong vùng mẫu, chỉ kiểm tra những vị trí có Block

### Ví dụ

```mccommand
/testforblocks 0 64 0 2 66 2 10 64 10
```

Kiểm tra xem vùng Block từ `10 64 10` đến `12 66 12` có giống hệt vùng mẫu từ `0 64 0` đến `2 66 2` hay không (bao gồm cả Block không khí).

```mccommand
/testforblocks 0 64 0 2 66 2 10 64 10 masked
```

Kiểm tra xem vùng Block từ `10 64 10` đến `12 66 12` có khớp với vùng mẫu từ `0 64 0` đến `2 66 2` hay không, bỏ qua các ô không khí trong vùng mẫu.

```mccommand
/testforblocks ~ ~-2 ~ ~2 ~ ~2 ~5 ~-2 ~ all
```

So sánh vùng Block từ `~ ~-2 ~` đến `~2 ~ ~2` (tính từ vị trí chạy lệnh) với vùng cùng kích thước bắt đầu tại `~5 ~-2 ~`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh chỉ so sánh Block, không kiểm tra Entity đứng trong vùng.
- Cả vùng mẫu và vùng đích đều phải nằm trong khu vực đã được tải (loaded chunks) trong World, nếu không lệnh sẽ thất bại.
- Thường dùng với Command Block (kết hợp Comparator hoặc Conditional Command Block) để phát hiện khi Player xếp đúng cấu trúc Block mẫu trong map.
- Vùng có kích thước quá lớn sẽ vượt giới hạn và báo lỗi. (CẦN KIỂM TRA)
