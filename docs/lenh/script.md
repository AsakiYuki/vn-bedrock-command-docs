---
title: /script
---

# /script

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Điều khiển các công cụ gỡ lỗi (debugger), đo hiệu năng (profiler) và thu thập dữ liệu chẩn đoán (diagnostics) cho Script API. Command này dành cho việc phát triển và kiểm tra script trong Addon.

## Đối tượng có thể dùng Command

- Cần cấp quyền cao hơn OP (`permission_level 2` theo dữ liệu của Mojang, thường dành cho chủ/host server)

## Cú pháp

```mccommand
/script debugger listen <port: INT>
/script debugger connect [host: ID] [port: INT]
/script debugger close
/script profiler start
/script profiler stop
/script diagnostics startcapture
/script diagnostics stopcapture
```

- `debugger listen` là mở cổng chờ kết nối từ trình gỡ lỗi bên ngoài
- `debugger connect` là chủ động kết nối tới một trình gỡ lỗi đang chạy
- `debugger close` là ngắt kết nối trình gỡ lỗi hiện tại
- `<port: INT>` là số cổng mạng dùng để lắng nghe kết nối gỡ lỗi
- `[host: ID]` là địa chỉ máy chủ của trình gỡ lỗi khi dùng `debugger connect`
  - Bỏ qua thì dùng địa chỉ mặc định (CẦN KIỂM TRA)
- `[port: INT]` là số cổng mạng khi dùng `debugger connect`
  - Bỏ qua thì dùng cổng mặc định (CẦN KIỂM TRA)
- `profiler start` là bắt đầu ghi nhận dữ liệu đo hiệu năng của script
- `profiler stop` là dừng đo hiệu năng của script
- `diagnostics startcapture` là bắt đầu thu thập dữ liệu chẩn đoán của script
- `diagnostics stopcapture` là dừng thu thập dữ liệu chẩn đoán của script

### Ví dụ

```mccommand
/script debugger listen 19144
```

Mở cổng `19144` để trình gỡ lỗi kết nối vào phiên chạy script hiện tại.

```mccommand
/script debugger connect localhost 19144
```

Kết nối tới trình gỡ lỗi đang lắng nghe tại `localhost` ở cổng `19144`.

```mccommand
/script debugger close
```

Đóng phiên kết nối trình gỡ lỗi đang hoạt động.

```mccommand
/script profiler start
```

Bắt đầu đo hiệu năng các script đang chạy trong World.

```mccommand
/script profiler stop
```

Dừng đo hiệu năng và lưu lại kết quả (CẦN KIỂM TRA).

```mccommand
/script diagnostics startcapture
```

Bắt đầu thu thập dữ liệu chẩn đoán của script.

```mccommand
/script diagnostics stopcapture
```

Dừng thu thập dữ liệu chẩn đoán của script.

## Lưu ý

- Cần bật Cheats trong World. Command này yêu cầu `permission_level 2` theo dữ liệu của Mojang (cao hơn quyền OP thông thường, thường dành cho chủ/host server).
- Nơi lưu file kết quả của `profiler` và `diagnostics` phụ thuộc vào thiết bị hoặc cấu hình server (CẦN KIỂM TRA).
- Trên dedicated server có thể cần bật cấu hình cho phép dùng script debugger trong file cấu hình server (CẦN KIỂM TRA).
