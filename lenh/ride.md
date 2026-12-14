---
title: /ride
---

# /ride

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Cho Entity cưỡi lên Entity khác, cho Entity xuống khỏi vật cưỡi, đẩy các Entity đang cưỡi xuống, hoặc triệu hồi thêm vật cưỡi / Entity cưỡi.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/ride <riders: SELECTION> start_riding <ride: SELECTION> [teleportRules: TELEPORTRULES] [howToFill: FILLTYPE]
/ride <riders: SELECTION> stop_riding
/ride <rides: SELECTION> evict_riders
/ride <rides: SELECTION> summon_rider <entityType: ENTITYTYPE> [spawnEvent: ID] [nameTag: ID]
/ride <riders: SELECTION> summon_ride <entityType: ENTITYTYPE> [rideRules: RIDERULES] [spawnEvent: ID] [nameTag: ID]
```

- `<riders: SELECTION>` là các Entity sẽ cưỡi (hoặc ngừng cưỡi)
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@e[type=zombie]`
- `<ride: SELECTION>` là Entity làm vật cưỡi trong `start_riding`
- `<rides: SELECTION>` là các Entity làm vật cưỡi trong `evict_riders` hoặc `summon_rider`
- `start_riding` là chế độ cho `<riders: SELECTION>` cưỡi lên `<ride: SELECTION>`
- `stop_riding` là chế độ cho `<riders: SELECTION>` xuống khỏi Entity đang cưỡi
- `evict_riders` là chế độ đẩy mọi Entity đang cưỡi trên `<rides: SELECTION>` xuống
- `summon_rider` là chế độ triệu hồi một Entity mới cưỡi lên `<rides: SELECTION>`
- `summon_ride` là chế độ triệu hồi một Entity mới làm vật cưỡi cho `<riders: SELECTION>`
- `[teleportRules: TELEPORTRULES]` là cách dịch chuyển khi bắt đầu cưỡi
  - `teleport_rider`: dịch chuyển Entity cưỡi tới vị trí vật cưỡi
  - `teleport_ride`: dịch chuyển vật cưỡi tới vị trí Entity cưỡi
  - Bỏ qua thì mặc định là `teleport_rider` (CẦN KIỂM TRA)
- `[howToFill: FILLTYPE]` là cách xếp `<riders: SELECTION>` lên vật cưỡi
  - `until_full`: xếp lần lượt cho đến khi vật cưỡi hết chỗ
  - `if_group_fits`: chỉ cho cưỡi nếu toàn bộ `<riders: SELECTION>` đều vừa chỗ trên vật cưỡi
  - Bỏ qua thì mặc định là `until_full` (CẦN KIỂM TRA)
- `<entityType: ENTITYTYPE>` là loại Entity cần triệu hồi, ví dụ `horse`, `zombie`, `boat`
  - Có thể viết kèm `minecraft:` phía trước hoặc bỏ qua đều được
- `[rideRules: RIDERULES]` là quy tắc xử lý khi `<riders: SELECTION>` đang cưỡi Entity khác
  - `no_ride_change`: chỉ triệu hồi vật cưỡi cho Entity hiện không cưỡi và không bị Entity khác cưỡi (CẦN KIỂM TRA)
  - `reassign_rides`: cho Entity xuống khỏi vật cưỡi cũ và chuyển sang cưỡi vật mới triệu hồi
  - `skip_riders`: bỏ qua các Entity đang cưỡi, chỉ triệu hồi vật cưỡi cho Entity chưa cưỡi gì
  - Bỏ qua thì mặc định là `reassign_rides` (CẦN KIỂM TRA)
- `[spawnEvent: ID]` là sự kiện sinh ra (spawn event) áp dụng cho Entity được triệu hồi
- `[nameTag: ID]` là tên hiển thị đặt cho Entity được triệu hồi

### Ví dụ

```mccommand
/ride @s start_riding @e[type=horse,c=1]
```

Bạn được đưa lên cưỡi con Ngựa gần nhất (nếu Ngựa đó còn chỗ và có thể cưỡi được).

```mccommand
/ride @s stop_riding
```

Bạn xuống khỏi Entity mà mình đang cưỡi.

```mccommand
/ride @e[type=boat] evict_riders
```

Mọi Entity đang ngồi trên các chiếc Thuyền bị đẩy xuống.

```mccommand
/ride @s summon_ride horse
```

Triệu hồi một con Ngựa và cho bạn cưỡi lên nó.

```mccommand
/ride @e[type=horse,c=1] summon_rider zombie
```

Triệu hồi một con Zombie cưỡi lên con Ngựa gần nhất.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Không phải mọi Entity đều có thể làm vật cưỡi hoặc cưỡi lên nhau; hành vi phụ thuộc vào định nghĩa chỗ ngồi (rideable) của từng Entity trong game hoặc Addon (CẦN KIỂM TRA).
- Khi dùng `start_riding`, `<ride: SELECTION>` nên chỉ chọn đúng 1 Entity (ví dụ thêm `c=1` vào bộ chọn) để tránh lỗi khi có nhiều mục tiêu khớp (CẦN KIỂM TRA).
