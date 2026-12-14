---
title: /place
---

# /place

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đặt một cấu trúc jigsaw (jigsaw structure), feature hoặc feature rule vào trong World.

## Đối tượng có thể dùng Command

- Player có cấp quyền cao hơn OP (`permission_level 2` theo dữ liệu của Mojang, thường dành cho chủ/host server)
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/place structure <structure: JIGSAWSTRUCTURE> [pos: POSITION] [ignoreStartHeight: BOOLEAN] [keepJigsaws: BOOLEAN] [includeEntities: BOOLEAN] [liquidSettings: LIQUIDSETTINGS]
/place jigsaw <pool: PATHCOMMAND> <jigsawTarget: ID> <maxDepth: INT> [pos: POSITION] [keepJigsaws: BOOLEAN] [includeEntities: BOOLEAN] [liquidSettings: LIQUIDSETTINGS]
/place feature <feature: FEATURES> [position: POSITION]
/place featurerule <featurerule: FEATURERULES> [position: POSITION]
```

- `<structure: JIGSAWSTRUCTURE>` là ID của cấu trúc jigsaw cần đặt, ví dụ `minecraft:trial_chambers`, `minecraft:trail_ruins`, `minecraft:abandoned_camp_forest`
- `[pos: POSITION]` là tọa độ `x y z` để đặt cấu trúc hoặc jigsaw
  - Bỏ qua thì mặc định dùng vị trí chạy lệnh (CẦN KIỂM TRA)
- `[ignoreStartHeight: BOOLEAN]` là có bỏ qua độ cao bắt đầu mặc định của cấu trúc hay không (`true` hoặc `false`)
  - Khi là `true`, cấu trúc được đặt theo đúng tọa độ `y` đã chỉ định thay vì tự điều chỉnh theo địa hình (CẦN KIỂM TRA)
- `[keepJigsaws: BOOLEAN]` là có giữ lại các Jigsaw Block sau khi tạo cấu trúc hay không (`true` hoặc `false`)
- `[includeEntities: BOOLEAN]` là có tạo kèm các Entity đi theo cấu trúc hay không (`true` hoặc `false`)
- `[liquidSettings: LIQUIDSETTINGS]` là cách xử lý nước khi đặt cấu trúc
  - `apply_waterlogging`: áp dụng trạng thái ngập nước (waterlogging) cho các Block hỗ trợ (CẦN KIỂM TRA)
  - `ignore_waterlogging`: không áp dụng trạng thái ngập nước khi đặt Block (CẦN KIỂM TRA)
- `<pool: PATHCOMMAND>` là đường dẫn tới template pool của jigsaw cần đặt
- `<jigsawTarget: ID>` là tên đích (target) của Jigsaw Block làm điểm bắt đầu
- `<maxDepth: INT>` là số tầng ghép nối tối đa của jigsaw
- `<feature: FEATURES>` là ID của feature cần đặt, ví dụ `minecraft:copper_ore_feature`, `minecraft:shelf_mushroom_feature`
- `<featurerule: FEATURERULES>` là ID của feature rule cần đặt, ví dụ `minecraft:small_dripstone_feature`, `minecraft:sculk_vein_feature`
- `[position: POSITION]` là tọa độ `x y z` để đặt feature hoặc feature rule
  - Bỏ qua thì mặc định dùng vị trí chạy lệnh (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/place structure minecraft:trial_chambers ~ ~ ~
```

Đặt cấu trúc Trial Chambers tại vị trí chạy lệnh.

```mccommand
/place structure minecraft:trail_ruins ~ ~ ~ false false true ignore_waterlogging
```

Đặt cấu trúc Trail Ruins tại vị trí chạy lệnh, không bỏ qua độ cao bắt đầu, không giữ lại Jigsaw Block, có đặt kèm Entity và bỏ qua trạng thái ngập nước.

```mccommand
/place feature minecraft:copper_ore_feature ~ ~-5 ~
```

Đặt feature quặng đồng tại vị trí thấp hơn nơi chạy lệnh 5 Block.

```mccommand
/place featurerule minecraft:small_dripstone_feature ~ ~ ~
```

Đặt feature rule nhũ đá nhỏ tại vị trí chạy lệnh.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi `permission_level 2` theo dữ liệu của Mojang (thường dành cho chủ/host server).
- Tọa độ dùng `~` được tính từ vị trí chạy lệnh.
- Các cấu trúc và feature được đặt ra sẽ ghi đè Block hiện có trong World và không có lệnh hoàn tác; nên sao lưu World trước khi thử nghiệm. (CẦN KIỂM TRA)
- Một số feature hoặc feature rule có điều kiện về Block nền, không gian trống hoặc biome mới đặt thành công. (CẦN KIỂM TRA)
