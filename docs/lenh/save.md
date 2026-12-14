---
title: /save
---

# /save

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Kiểm soát hoặc kiểm tra cách game lưu dữ liệu World xuống ổ đĩa. Lệnh này dành cho dedicated server để sao lưu World an toàn khi server đang chạy.

## Đối tượng có thể dùng Command

- Đối tượng có cấp quyền cao hơn OP (`permission_level 4` theo dữ liệu của Mojang, thường dành cho chủ/host server)

## Cú pháp

```mccommand
/save <mode: SAVEMODE>
```

- `<mode: SAVEMODE>` là chế độ lưu dữ liệu
  - `hold`: chuẩn bị sao lưu bằng cách tạm dừng ghi dữ liệu trực tiếp xuống ổ đĩa
  - `query`: kiểm tra trạng thái chuẩn bị từ `hold` và trả về danh sách tệp World cần sao chép khi đã sẵn sàng
  - `resume`: tiếp tục lưu dữ liệu World xuống ổ đĩa như bình thường

### Ví dụ

```mccommand
/save hold
```

Bắt đầu tạm dừng ghi dữ liệu World xuống ổ đĩa để chuẩn bị sao lưu.

```mccommand
/save query
```

Kiểm tra xem quá trình chuẩn bị sao lưu đã xong chưa; nếu xong, liệt kê các tệp World cần sao chép.

```mccommand
/save resume
```

Tiếp tục lưu dữ liệu World xuống ổ đĩa bình thường sau khi sao lưu xong.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi `permission_level 4` theo dữ liệu của Mojang (thường dành cho chủ/host server).
- Khi sao lưu trên dedicated server, thường dùng theo thứ tự `/save hold`, chạy `/save query` đến khi sẵn sàng để sao chép tệp, rồi chạy `/save resume`.
- Nhớ chạy `/save resume` sau khi sao chép xong để World tiếp tục lưu dữ liệu bình thường.
