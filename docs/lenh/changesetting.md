---
title: /changesetting
---

# /changesetting

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thay đổi một cài đặt trên dedicated server trong lúc server đang chạy. Lệnh này dành cho dedicated server.

## Đối tượng có thể dùng Command

- Cấp quyền cao hơn OP (`permission_level 4` theo dữ liệu của Mojang, thường dành cho chủ/host server)

## Cú pháp

```mccommand
/changesetting allow-cheats <value: BOOLEAN>
/changesetting difficulty <value: DIFFICULTY>
/changesetting difficulty <value: INT>
```

- `allow-cheats` là tùy chọn thay đổi cài đặt cho phép dùng Cheats
- `difficulty` là tùy chọn thay đổi độ khó của World
- `<value: BOOLEAN>` là giá trị bật hoặc tắt, gồm `true` hoặc `false`
- `<value: DIFFICULTY>` là mức độ khó, gồm `peaceful`, `easy`, `normal`, `hard` hoặc viết tắt `p`, `e`, `n`, `h`
- `<value: INT>` là mức độ khó dạng số nguyên: `0` (Peaceful), `1` (Easy), `2` (Normal), `3` (Hard)

### Ví dụ

```mccommand
/changesetting allow-cheats true
```

Bật Cheats trên dedicated server đang chạy.

```mccommand
/changesetting difficulty hard
```

Đổi độ khó của World trên dedicated server sang Hard.

```mccommand
/changesetting difficulty 1
```

Đổi độ khó của World trên dedicated server sang Easy.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này yêu cầu cấp quyền cao hơn OP (`permission_level 4` theo dữ liệu của Mojang, thường dành cho chủ/host server).
- Lệnh chỉ dùng cho dedicated server trong khi server đang chạy.
- Thay đổi bằng lệnh này chỉ có hiệu lực tạm thời và không ghi đè vào file cấu hình của server khi khởi động lại (CẦN KIỂM TRA).
