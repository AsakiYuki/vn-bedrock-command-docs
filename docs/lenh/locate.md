---
title: /locate
---

# /locate

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Hiển thị tọa độ của công trình (structure), quần xã sinh vật (biome) hoặc điểm quan trọng (POI) gần nhất theo loại chỉ định.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/locate structure <structure: STRUCTUREFEATURE> [useNewChunksOnly: BOOLEAN]
/locate biome <biome: BIOME>
/locate poi <poi_type: POI_TYPE>
/locate poi <tags: POI_TAG>
```

- `<structure: STRUCTUREFEATURE>` là loại công trình cần tìm, ví dụ `minecraft:village`, `minecraft:stronghold`, `minecraft:ancient_city`, `minecraft:trial_chambers`
  - Có thể bỏ tiền tố `minecraft:` khi nhập lệnh (CẦN KIỂM TRA)
- `[useNewChunksOnly: BOOLEAN]` là tùy chọn chỉ tìm trong các chunk chưa từng được tải trước đó
  - Nhận giá trị `true` hoặc `false`
  - Bỏ qua thì mặc định là `false` (CẦN KIỂM TRA)
- `<biome: BIOME>` là loại quần xã sinh vật cần tìm, ví dụ `minecraft:plains`, `minecraft:desert`, `minecraft:cherry_grove`, `minecraft:deep_dark`
  - Có thể bỏ tiền tố `minecraft:` khi nhập lệnh (CẦN KIỂM TRA)
- `<poi_type: POI_TYPE>` là loại điểm quan trọng (Point of Interest) cần tìm (CẦN KIỂM TRA)
- `<tags: POI_TAG>` là thẻ nhóm (tag) của điểm quan trọng cần tìm (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/locate structure minecraft:village
```

Hiển thị tọa độ của ngôi làng gần nhất tính từ vị trí chạy lệnh.

```mccommand
/locate structure minecraft:ancient_city true
```

Hiển thị tọa độ của Thành cổ (Ancient City) gần nhất chỉ nằm trong các chunk mới chưa từng được tải.

```mccommand
/locate biome minecraft:cherry_grove
```

Hiển thị tọa độ của quần xã Rừng anh đào (Cherry Grove) gần nhất tính từ vị trí chạy lệnh.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh chỉ tìm trong chiều không gian hiện tại nơi chạy lệnh; ví dụ không tìm thấy `minecraft:fortress` khi đang ở Overworld (CẦN KIỂM TRA).
- Nếu không có mục tiêu phù hợp trong phạm vi tìm kiếm, lệnh sẽ báo không tìm thấy (CẦN KIỂM TRA).
- Lệnh chỉ trả về tọa độ, không tự dịch chuyển Player tới đó; cần dùng thêm `/tp` nếu muốn đi tới vị trí vừa tìm được.
- Tên công trình và quần xã sinh vật viết bằng ID tiếng Anh, không dùng tên tiếng Việt.
