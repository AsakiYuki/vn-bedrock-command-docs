---
title: /loot
---

# /loot

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Tạo và thả vật phẩm từ bảng loot (loot table) vào World, đưa cho Player, bỏ vào Block chứa đồ hoặc thay vào ô đồ của Entity.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/loot spawn <position: POSITION_FLOAT> loot <loot_table: ID> [<tool>|mainhand|offhand: TOOL]
/loot give <players: SELECTION> loot <loot_table: ID> [<tool>|mainhand|offhand: TOOL]
/loot give <players: SELECTION> kill <entity: SELECTION> [<tool>|mainhand|offhand: TOOL]
/loot give <players: SELECTION> mine <TargetBlockPosition: POSITION_FLOAT> [<tool>|mainhand|offhand: TOOL]
/loot insert <position: POSITION_FLOAT> loot <loot_table: ID> [<tool>|mainhand|offhand: TOOL]
/loot replace entity <entity: SELECTION> <slotType: ENTITYEQUIPMENTSLOT> <slotId: INT> loot <loot_table: ID> [<tool>|mainhand|offhand: TOOL]
```

Ngoài ra còn một số dạng ít dùng hơn.

- `spawn`, `give`, `insert`, `replace entity` là nơi nhận vật phẩm
  - `spawn`: thả vật phẩm ra World tại một tọa độ
  - `give`: đưa trực tiếp vào kho đồ của Player
  - `insert`: bỏ vào Block chứa đồ (như Rương, Thùng) tại một tọa độ
  - `replace entity`: thay thế vật phẩm trong ô đồ của Entity
- `<position: POSITION_FLOAT>` là tọa độ thả vật phẩm hoặc tọa độ của Block chứa đồ (hỗ trợ `~`)
- `<players: SELECTION>` là Player nhận vật phẩm (tên Player hoặc bộ chọn như `@s`, `@a`)
- `<entity: SELECTION>` là Entity mục tiêu (Entity dùng để lấy bảng loot với `kill`, hoặc Entity bị thay đồ với `replace entity`)
- `<slotType: ENTITYEQUIPMENTSLOT>` là loại ô đồ của Entity, ví dụ `slot.hotbar`, `slot.inventory`, `slot.weapon.mainhand`, `slot.armor.head`
- `<slotId: INT>` là số thứ tự của ô đồ cần thay
- `loot`, `kill`, `mine` là nguồn tạo vật phẩm
  - `loot`: lấy vật phẩm từ đường dẫn bảng loot chỉ định
  - `kill`: mô phỏng vật phẩm rơi ra khi giết Entity mục tiêu
  - `mine`: mô phỏng vật phẩm rơi ra khi đào Block tại tọa độ chỉ định
- `<loot_table: ID>` là đường dẫn bảng loot, ví dụ `"chests/simple_dungeon"` hoặc `"entities/zombie"`
- `<TargetBlockPosition: POSITION_FLOAT>` là tọa độ của Block cần mô phỏng việc đào
- `[<tool>|mainhand|offhand: TOOL]` là công cụ dùng để mô phỏng việc giết hoặc đào
  - Có thể ghi ID vật phẩm (như `diamond_pickaxe`), hoặc `mainhand` (tay chính), `offhand` (tay phụ) của người chạy lệnh
  - Bỏ qua thì tính như dùng tay không

### Ví dụ

```mccommand
/loot give @s loot "chests/simple_dungeon"
```

Đưa cho bạn các vật phẩm ngẫu nhiên từ bảng loot rương ngục tối (`chests/simple_dungeon`).

```mccommand
/loot spawn ~ ~1 ~ loot "entities/zombie"
```

Thả các vật phẩm từ bảng loot của Zombie tại vị trí cao hơn nơi chạy lệnh 1 Block.

```mccommand
/loot give @s kill @e[type=zombie,c=1] mainhand
```

Đưa cho bạn các vật phẩm giống như khi giết 1 Zombie gần nhất bằng vật phẩm đang cầm ở tay chính, mà không làm Zombie đó chết.

```mccommand
/loot insert ~ ~-1 ~ loot "chests/simple_dungeon"
```

Bỏ các vật phẩm từ bảng loot `chests/simple_dungeon` vào Block chứa đồ (như Rương) ngay bên dưới nơi chạy lệnh.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Nguồn `kill` và `mine` chỉ mô phỏng vật phẩm rơi ra, không thực sự giết Entity hay phá Block.
- Khi dùng tọa độ tương đối `~`, vị trí luôn được tính từ nơi chạy lệnh (Player hoặc Command Block), không tính từ từng mục tiêu.
- Với `give`, nếu kho đồ của Player đầy thì phần vật phẩm dư sẽ rơi xuống đất cạnh Player. (CẦN KIỂM TRA)
- Bạn có thể dùng bảng loot có sẵn của game hoặc bảng loot tự tạo trong Behavior Pack (Addon).
