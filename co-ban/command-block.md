---
title: Command Block là gì
---

# Command Block là gì

> Trang này là bản nháp, chưa được thử trong game.

## Công dụng

Command Block là Block dùng để chạy Command mà không cần gõ vào khung chat. Dùng nó để làm cửa tự mở, bảng điểm, cổng dịch chuyển, nhiệm vụ trong Map...

## Lấy Command Block

Bạn cần quyền OP và bật Cheats trong World. Gõ vào khung chat:

```mccommand
/give @s command_block
```

Command Block không có trong kho đồ Creative, nên phải lấy bằng lệnh. Khi đặt Block xuống rồi bấm vào nó, bảng chỉnh sẽ hiện ra. Chỉ Player có OP và đang ở chế độ Creative mới mở được bảng này.

## Ba loại Command Block

| Loại | Chạy khi nào |
|---|---|
| Impulse | Chạy một lần mỗi khi nhận tín hiệu Redstone |
| Chain | Chạy ngay sau Command Block đứng trước nó (theo hướng mũi tên). Vẫn cần Redstone hoặc Always Active |
| Repeat | Chạy lặp lại mỗi tick khi đang được bật |

## Các tùy chọn trong bảng

- **Conditional** (có điều kiện): chỉ chạy nếu Command Block đứng trước nó chạy thành công.
- **Always Active**: chạy mà không cần tín hiệu Redstone. Không bật thì cần Redstone.
- **Delay in Ticks**: số tick chờ trước khi chạy. 20 tick bằng 1 giây. Với Repeat, đây là khoảng nghỉ giữa hai lần chạy.

## Lưu ý

- Gamerule `commandblocksenabled` phải là `true`, nếu không Command Block sẽ không chạy.
- Command trong Command Block gõ không cần dấu `/` ở đầu.
- Repeat chạy mỗi tick nên một Command nặng đặt trong đó sẽ làm World giật.
