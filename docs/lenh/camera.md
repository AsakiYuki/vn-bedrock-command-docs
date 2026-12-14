---
title: /camera
---

# /camera

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Điều khiển góc nhìn camera của Player, bao gồm đổi kiểu camera, đặt vị trí, góc xoay, chuyển động mượt, làm mờ màn hình (`fade`) và chỉnh góc nhìn (FOV).

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/camera <players: SELECTION> set <preset: CAMERAPRESETS> [default]
/camera <players: SELECTION> set <preset: CAMERAPRESETS> pos <position: POSITION_FLOAT> rot <xRot: RVAL> <yRot: RVAL>
/camera <players: SELECTION> set <preset: CAMERAPRESETS> ease <easeTime: VAL> <easeType: EASING> pos <position: POSITION_FLOAT> facing <lookAtEntity: SELECTION>
/camera <players: SELECTION> fade time <fadeInSeconds: VAL> <holdSeconds: VAL> <fadeOutSeconds: VAL> color <red: INT> <green: INT> <blue: INT>
/camera <players: SELECTION> fov_set <fov_value: VAL> [fovEaseTime: VAL] [fovEaseType: EASING]
/camera <players: SELECTION> clear
```

Ngoài ra còn một số dạng ít dùng hơn.

- `<players: SELECTION>` là Player chịu tác động của lệnh
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
- `<preset: CAMERAPRESETS>` là kiểu camera muốn dùng
  - Các giá trị có sẵn: `minecraft:first_person`, `minecraft:fixed_boom`, `minecraft:follow_orbit`, `minecraft:free`, `minecraft:third_person`, `minecraft:third_person_front`, `minecraft:control_scheme_camera`
- `[default]` là tùy chọn đặt lại vị trí và góc xoay về mặc định của preset đó
- `<position: POSITION_FLOAT>` là tọa độ `x y z` đặt camera, hỗ trợ số thập phân và tọa độ tương đối `~`
- `<xRot: RVAL>` là góc xoay dọc (nhìn lên/xuống) của camera
- `<yRot: RVAL>` là góc xoay ngang (quay trái/phải) của camera
- `<easeTime: VAL>` là thời gian chuyển động mượt của camera, tính bằng giây
- `<easeType: EASING>` là kiểu chuyển động mượt
  - Một số giá trị thường dùng: `linear`, `spring`, `in_quad`, `out_quad`, `in_out_quad`, `in_sine`, `out_sine`, `in_out_sine`, `in_cubic`, `out_cubic`, `in_out_cubic`, `in_bounce`, `out_bounce`, `in_elastic`, `out_elastic`
- `<lookAtEntity: SELECTION>` là Entity mà camera sẽ hướng tới
- `<fadeInSeconds: VAL>` là thời gian màn hình mờ dần sang màu đã chọn, tính bằng giây
- `<holdSeconds: VAL>` là thời gian giữ nguyên màu phủ màn hình, tính bằng giây
- `<fadeOutSeconds: VAL>` là thời gian màn hình sáng trở lại, tính bằng giây
- `<red: INT>` là thành phần màu đỏ theo hệ RGB (0 đến 255)
- `<green: INT>` là thành phần màu xanh lá theo hệ RGB (0 đến 255)
- `<blue: INT>` là thành phần màu xanh dương theo hệ RGB (0 đến 255)
- `<fov_value: VAL>` là giá trị góc nhìn (FOV) muốn đặt
- `[fovEaseTime: VAL]` là thời gian chuyển đổi góc nhìn (FOV), tính bằng giây
- `[fovEaseType: EASING]` là kiểu chuyển động mượt khi thay đổi góc nhìn (FOV)

### Ví dụ

```mccommand
/camera @s set minecraft:free pos ~ ~5 ~-5 rot 30 0
```

Đặt camera của bạn sang kiểu tự do (`minecraft:free`) tại vị trí cao hơn 5 Block và lệch -5 Block theo trục Z so với nơi chạy lệnh, với góc xoay dọc 30 và góc xoay ngang 0.

```mccommand
/camera @s set minecraft:free ease 2 in_out_sine pos 100 70 100 facing @s
```

Di chuyển mượt camera của bạn trong 2 giây theo kiểu `in_out_sine` đến tọa độ `100 70 100` và hướng về phía bạn.

```mccommand
/camera @a fade time 1 2 1 color 0 0 0
```

Làm màn hình của mọi Player mờ dần sang màu đen trong 1 giây, giữ nguyên 2 giây rồi sáng trở lại trong 1 giây.

```mccommand
/camera @s clear
```

Xóa các thiết lập camera đang áp dụng cho bạn và đưa góc nhìn về bình thường.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Tọa độ tương đối `~` trong `pos` được tính từ vị trí chạy lệnh (ví dụ vị trí của Command Block), không tính từ từng Player mục tiêu trừ khi kết hợp với `/execute at`.
- Các tùy chọn như `pos`, `rot`, `facing` không áp dụng được cho mọi preset (thường dùng với `minecraft:free`). (CẦN KIỂM TRA)
- Nên luôn chuẩn bị sẵn lệnh `/camera <players: SELECTION> clear` khi làm map để tránh khiến Player bị kẹt ở góc nhìn cố định.
