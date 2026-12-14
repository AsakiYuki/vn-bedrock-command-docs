---
title: /summon
---

# /summon

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Triệu hồi một Entity vào World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/summon <entityType: ENTITYTYPE> [spawnPos: POSITION_FLOAT] [yRot: RVAL] [xRot: RVAL] [spawnEvent: ENTITYEVENTS] [nameTag: ID]
/summon <entityType: ENTITYTYPE> <nameTag: ID> [spawnPos: POSITION_FLOAT]
/summon <entityType: ENTITYTYPE> [spawnPos: POSITION_FLOAT] facing <lookAtPosition: POSITION_FLOAT> [spawnEvent: ENTITYEVENTS] [nameTag: ID]
/summon <entityType: ENTITYTYPE> [spawnPos: POSITION_FLOAT] facing <lookAtEntity: SELECTION> [spawnEvent: ENTITYEVENTS] [nameTag: ID]
```

- `<entityType: ENTITYTYPE>` là loại Entity cần triệu hồi, ví dụ `zombie`, `creeper`, `lightning_bolt`
  - Có thể viết `minecraft:zombie`, bỏ `minecraft:` cũng được
- `[spawnPos: POSITION_FLOAT]` là tọa độ triệu hồi Entity (`x y z`)
  - Có thể dùng tọa độ tương đối (`~`) tính từ nơi chạy lệnh
  - Bỏ qua thì mặc định là vị trí nơi chạy lệnh (`~ ~ ~`)
- `[yRot: RVAL]` là góc xoay ngang (yaw) của Entity theo độ
  - Bỏ qua thì dùng góc xoay mặc định (CẦN KIỂM TRA)
- `[xRot: RVAL]` là góc xoay dọc (pitch) của Entity theo độ
  - Bỏ qua thì dùng góc xoay mặc định (CẦN KIỂM TRA)
- `[spawnEvent: ENTITYEVENTS]` là sự kiện áp dụng ngay khi Entity được triệu hồi, ví dụ `minecraft:become_charged`, `minecraft:entity_born`
- `[nameTag: ID]` (hoặc `<nameTag: ID>`) là tên hiển thị gắn cho Entity
  - Nếu tên có khoảng trắng thì đặt trong dấu ngoặc kép `"..."`
- `facing <lookAtPosition: POSITION_FLOAT>` là tọa độ (`x y z`) mà Entity sẽ xoay mặt nhìn về
- `facing <lookAtEntity: SELECTION>` là mục tiêu mà Entity sẽ xoay mặt nhìn về
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@p`

### Ví dụ

```mccommand
/summon zombie
```

Triệu hồi 1 Zombie ngay tại vị trí chạy lệnh.

```mccommand
/summon lightning_bolt ~ ~ ~5
```

Triệu hồi 1 tia sét tại vị trí cách nơi chạy lệnh 5 Block theo trục Z.

```mccommand
/summon pig "Heo Con" ~ ~1 ~
```

Triệu hồi 1 con heo có tên `Heo Con` cao hơn vị trí chạy lệnh 1 Block.

```mccommand
/summon creeper ~ ~ ~5 facing @p minecraft:become_charged
```

Triệu hồi 1 Creeper tích điện cách nơi chạy lệnh 5 Block theo trục Z và xoay mặt nhìn về Player gần nhất.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Tên Entity viết bằng ID tiếng Anh, không dùng tên tiếng Việt.
- Không thể triệu hồi Entity ở vùng chunk chưa được tải (CẦN KIỂM TRA).
- `spawnEvent` cần khớp với sự kiện mà loại Entity đó hỗ trợ; nếu không khớp thì sự kiện sẽ không có tác dụng (CẦN KIỂM TRA).
- Đặt lệnh này trong Repeat Command Block sẽ triệu hồi Entity mới mỗi tick, dễ làm giật lag World.
