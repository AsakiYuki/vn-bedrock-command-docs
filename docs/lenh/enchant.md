---
title: /enchant
---

# /enchant

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thêm phù phép (enchantment) vào vật phẩm Player đang cầm trên tay.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/enchant <player: SELECTION> <enchantmentName: ENCHANT> [level: INT]
/enchant <player: SELECTION> <enchantmentId: INT> [level: INT]
```

- `<player: SELECTION>` là Player mục tiêu
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@p`
- `<enchantmentName: ENCHANT>` là tên phù phép bằng tiếng Anh, ví dụ `sharpness`, `unbreaking`, `mending`
  - Các giá trị hợp lệ: `protection`, `fire_protection`, `feather_falling`, `blast_protection`, `projectile_protection`, `thorns`, `respiration`, `depth_strider`, `aqua_affinity`, `sharpness`, `smite`, `bane_of_arthropods`, `knockback`, `fire_aspect`, `looting`, `efficiency`, `silk_touch`, `unbreaking`, `fortune`, `power`, `punch`, `flame`, `infinity`, `luck_of_the_sea`, `lure`, `frost_walker`, `mending`, `binding`, `vanishing`, `impaling`, `riptide`, `loyalty`, `channeling`, `multishot`, `piercing`, `quick_charge`, `soul_speed`, `swift_sneak`, `wind_burst`, `density`, `breach`, `lunge`
- `<enchantmentId: INT>` là ID dạng số của phù phép
- `[level: INT]` là cấp độ phù phép
  - Bỏ qua thì mặc định là 1
  - Không thể vượt quá cấp độ tối đa thông thường của phù phép đó trong game

### Ví dụ

```mccommand
/enchant @s sharpness
```

Thêm phù phép `sharpness` cấp 1 vào vật phẩm bạn đang cầm trên tay (ví dụ: kiếm hoặc rìu).

```mccommand
/enchant @s unbreaking 3
```

Thêm phù phép `unbreaking` cấp 3 vào vật phẩm bạn đang cầm trên tay.

```mccommand
/enchant @a mending
```

Thêm phù phép `mending` vào vật phẩm mà mọi Player đang cầm trên tay (chỉ áp dụng cho những Player đang cầm vật phẩm phù hợp).

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Chỉ tác động lên vật phẩm đang cầm trên tay chính của Player. Nếu Player không cầm gì hoặc vật phẩm không tương thích với phù phép, lệnh sẽ báo lỗi.
- Không thể gắn hai phù phép xung khắc lên cùng một vật phẩm (ví dụ: `silk_touch` và `fortune`), và không thể vượt quá cấp độ tối đa của phù phép đó.
- Tên phù phép phải viết bằng ID tiếng Anh (ví dụ `unbreaking`), không dùng tên tiếng Việt.
