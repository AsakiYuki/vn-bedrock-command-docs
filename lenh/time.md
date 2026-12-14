---
title: /time
---

# /time

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thay đổi, tạm dừng, tiếp tục hoặc kiểm tra thời gian trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/time add <amount: INT>
/time set <amount: INT>
/time set <timeMarkerName: CLOCK_TIMEMARKER_NAME> [timeMarkerOccurrence: TIMEMARKEROCCURRENCE]
/time query <time: TIMEQUERY2>
/time pause
/time resume
/time of minecraft:overworld add <amount: INT>
/time of minecraft:overworld set <amount: INT>
/time of minecraft:overworld set <timeMarkerName: CLOCK_TIMEMARKER_NAME> [timeMarkerOccurrence: TIMEMARKEROCCURRENCE]
/time of minecraft:overworld query time
/time of minecraft:overworld pause
/time of minecraft:overworld resume
```

- `<amount: INT>` là số tick muốn cộng thêm hoặc đặt
  - 20 tick bằng 1 giây; 1 ngày trong game dài 24000 tick
- `<timeMarkerName: CLOCK_TIMEMARKER_NAME>` là tên mốc thời gian muốn chuyển đến, ví dụ `day`, `noon`, `sunset`, `night`, `midnight`, `sunrise` (CẦN KIỂM TRA)
- `[timeMarkerOccurrence: TIMEMARKEROCCURRENCE]` là cách chọn mốc thời gian so với thời điểm hiện tại
  - Nhận một trong các giá trị: `next` (mốc tiếp theo), `previous` (mốc trước đó), `stay` (giữ trong chu kỳ hiện tại) (CẦN KIỂM TRA)
- `<time: TIMEQUERY2>` là loại thời gian cần kiểm tra
  - `time`: thời gian hiện tại của đồng hồ, tính bằng tick (CẦN KIỂM TRA)
  - `daytime`: số tick đã trôi qua trong ngày hiện tại
  - `gametime`: tổng số tick kể từ khi tạo World
  - `day`: số ngày đã trôi qua trong World
- `pause` là lệnh phụ để tạm dừng thời gian
- `resume` là lệnh phụ để cho thời gian chạy tiếp
- `of minecraft:overworld` là phần chỉ định thao tác trực tiếp lên đồng hồ của `minecraft:overworld`

### Ví dụ

```mccommand
/time set 1000
```

Đặt thời gian của World về 1000 tick.

```mccommand
/time add 6000
```

Cộng thêm 6000 tick vào thời gian hiện tại của World.

```mccommand
/time set day
```

Chuyển thời gian sang ban ngày (tên mốc CẦN KIỂM TRA).

```mccommand
/time query daytime
```

Hiển thị số tick đã trôi qua trong ngày hiện tại.

```mccommand
/time pause
```

Tạm dừng thời gian trong World.

```mccommand
/time resume
```

Cho thời gian trong World chạy lại bình thường.

```mccommand
/time of minecraft:overworld query time
```

Kiểm tra thời gian hiện tại của đồng hồ `minecraft:overworld`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- `/time pause` và `/time resume` tạm dừng hoặc chạy lại thời gian của World mà không cần đổi game rule thủ công (CẦN KIỂM TRA).
- Dùng `/time add` trong Repeat Command Block sẽ cộng thêm thời gian mỗi tick, khiến chu kỳ ngày đêm trôi nhanh liên tục.
