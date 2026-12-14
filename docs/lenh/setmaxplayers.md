---
title: /setmaxplayers
---

# /setmaxplayers

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đặt số lượng Player tối đa có thể tham gia phiên chơi hiện tại.

## Đối tượng có thể dùng Command

- Đối tượng có cấp quyền cao hơn OP (permission_level 3 theo dữ liệu của Mojang, thường dành cho chủ/host server)

## Cú pháp

```mccommand
/setmaxplayers <maxPlayers: INT>
```

- `<maxPlayers: INT>` là số lượng Player tối đa (số nguyên)

### Ví dụ

```mccommand
/setmaxplayers 10
```

Đặt giới hạn tối đa là 10 Player cho phiên chơi hiện tại.

```mccommand
/setmaxplayers 20
```

Đặt giới hạn tối đa là 20 Player cho phiên chơi hiện tại.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này yêu cầu cấp quyền cao hơn OP (permission_level 3 theo dữ liệu của Mojang).
- Thay đổi chỉ áp dụng cho phiên chơi hiện tại, không lưu lại sau khi khởi động lại World hoặc server (CẦN KIỂM TRA).
- Giá trị tối thiểu và tối đa hợp lệ của `<maxPlayers: INT>` có thể bị giới hạn tùy theo nền tảng hoặc cấu hình server (CẦN KIỂM TRA).
- Nếu đặt giá trị thấp hơn số Player đang có mặt, các Player hiện tại sẽ không bị đuổi ra mà chỉ chặn Player mới vào (CẦN KIỂM TRA).
