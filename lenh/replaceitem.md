---
title: /replaceitem
---

# /replaceitem

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thay thế hoặc đặt vật phẩm vào một ô cụ thể trong kho đồ của Block (như rương, lò nung) hoặc Entity (như Player, mob).

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/replaceitem block <position: POSITION> slot.container <slotId: INT> <itemName: ITEM> [amount: INT] [data: INT] [components: JSON_OBJECT]
/replaceitem entity <target: SELECTION> <slotType: ENTITYEQUIPMENTSLOT> <slotId: INT> <itemName: ITEM> [amount: INT] [data: INT] [components: JSON_OBJECT]
/replaceitem block <position: POSITION> slot.container <slotId: INT> <oldItemHandling: REPLACEMODE> <itemName: ITEM> [amount: INT] [data: INT] [components: JSON_OBJECT]
/replaceitem entity <target: SELECTION> <slotType: ENTITYEQUIPMENTSLOT> <slotId: INT> <oldItemHandling: REPLACEMODE> <itemName: ITEM> [amount: INT] [data: INT] [components: JSON_OBJECT]
```

- `block` / `entity` là loại đối tượng cần thay vật phẩm (Block có kho đồ hoặc Entity)
- `<position: POSITION>` là tọa độ của Block cần thay vật phẩm, ví dụ `10 64 20` hoặc `~ ~1 ~`
- `<target: SELECTION>` là Entity mục tiêu
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@e`
- `slot.container` là loại ô dùng cho Block có kho đồ
- `<slotType: ENTITYEQUIPMENTSLOT>` là loại ô trang bị hoặc kho đồ của Entity
  - Các giá trị hỗ trợ: `slot.weapon.mainhand`, `slot.weapon.offhand`, `slot.armor.head`, `slot.armor.chest`, `slot.armor.legs`, `slot.armor.feet`, `slot.armor.body`, `slot.hotbar`, `slot.inventory`, `slot.enderchest`, `slot.saddle`, `slot.armor`, `slot.chest`, `slot.equippable`
- `<slotId: INT>` là số thứ tự của ô, tính từ `0`
  - Với các ô đơn (như `slot.weapon.mainhand`, `slot.armor.head`), thường dùng `0`
  - Với các ô nhiều ngăn (như `slot.hotbar`, `slot.inventory`, `slot.container`), số thứ tự tăng dần tùy sức chứa của kho đồ
- `<oldItemHandling: REPLACEMODE>` là cách xử lý khi ô đó đang có sẵn vật phẩm
  - `destroy`: ghi đè và xóa vật phẩm cũ (hành vi mặc định khi bỏ qua tham số này)
  - `keep`: chỉ đặt vật phẩm mới nếu ô đó đang trống
- `<itemName: ITEM>` là vật phẩm, ví dụ `diamond_sword`
  - Có thể viết `minecraft:diamond_sword`, bỏ `minecraft:` cũng được
- `[amount: INT]` là số lượng
  - Bỏ qua thì mặc định là 1
- `[data: INT]` là giá trị data của vật phẩm
  - Bỏ qua thì mặc định là 0
- `[components: JSON_OBJECT]` là các thành phần thêm vào vật phẩm, viết dạng JSON
  - Chỉ dùng được khi đã điền `amount` và `data`
  - Chỉ hỗ trợ các thành phần `can_place_on`, `can_destroy`, `item_lock` và `keep_on_death` (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/replaceitem entity @s slot.weapon.mainhand 0 diamond_sword
```

Đặt 1 Kiếm kim cương vào tay chính của bạn, ghi đè vật phẩm đang cầm nếu có.

```mccommand
/replaceitem entity @a slot.armor.head 0 keep iron_helmet
```

Đội 1 Mũ sắt cho mọi Player đang không đội mũ; Player đã đội mũ sẵn sẽ không bị thay đổi.

```mccommand
/replaceitem block ~ ~1 ~ slot.container 0 apple 10
```

Đặt 10 Táo vào ô đầu tiên (ô `0`) của Block chứa đồ nằm ngay phía trên vị trí chạy lệnh, ghi đè vật phẩm cũ nếu có.

```mccommand
/replaceitem entity @s slot.hotbar 0 diamond_pickaxe 1 0 {"item_lock":{"mode":"lock_in_slot"}}
```

Đặt 1 Cúp kim cương vào ô đầu tiên của thanh hotbar và khóa cố định ở ô đó.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Khi dùng `destroy` (hoặc không ghi `<oldItemHandling: REPLACEMODE>`), vật phẩm cũ trong ô sẽ bị xóa mất, không rơi ra đất.
- Tên vật phẩm viết bằng ID tiếng Anh, không dùng tên tiếng Việt. Tra ID ở [Minecraft Item AUX IDs](/aux-ids).
- Một số loại ô trong `<slotType: ENTITYEQUIPMENTSLOT>` chỉ áp dụng cho từng loại Entity nhất định (ví dụ `slot.saddle` cho ngựa, `slot.enderchest` cho Player).
- Có thể dùng `air` làm `<itemName: ITEM>` để xóa vật phẩm trong một ô cụ thể. (CẦN KIỂM TRA)
