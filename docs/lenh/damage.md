---
title: /damage
---

# /damage

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Gây sát thương lên các Entity được chỉ định.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/damage <target: SELECTION> <amount: INT> [cause: DAMAGECAUSE]
/damage <target: SELECTION> <amount: INT> <cause: DAMAGECAUSE> entity <damager: SELECTION>
```

- `<target: SELECTION>` là các Entity chịu sát thương
  - Có thể là tên Player hoặc bộ chọn mục tiêu như `@s`, `@a`, `@e[type=zombie]`
- `<amount: INT>` là lượng sát thương gây ra (số nguyên)
  - 1 đơn vị tương ứng nửa tim (ví dụ `4` là 2 tim)
- `[cause: DAMAGECAUSE]` / `<cause: DAMAGECAUSE>` là nguyên nhân gây sát thương
  - Bỏ qua thì mặc định là `none` (CẦN KIỂM TRA)
  - Các giá trị hợp lệ: `anvil`, `block_explosion`, `campfire`, `charging`, `contact`, `drowning`, `entity_attack`, `entity_explosion`, `fall`, `falling_block`, `fire`, `fire_tick`, `fireworks`, `fly_into_wall`, `freezing`, `lava`, `lightning`, `mace_smash`, `magic`, `magma`, `none`, `override`, `piston`, `projectile`, `ram_attack`, `self_destruct`, `sonic_boom`, `soul_campfire`, `stalactite`, `stalagmite`, `starve`, `suffocation`, `temperature`, `thorns`, `void`, `wither`
- `<damager: SELECTION>` là Entity được tính là nguồn gây sát thương (dùng kèm từ khóa `entity`)
  - Chỉ nhận 1 Entity duy nhất (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/damage @s 4
```

Bạn chịu 4 sát thương (2 tim).

```mccommand
/damage @e[type=zombie] 6 fire
```

Mọi Zombie trong World chịu 6 sát thương với nguyên nhân là `fire`.

```mccommand
/damage @e[type=creeper,r=10] 10 entity_attack entity @s
```

Mọi Creeper trong bán kính 10 Block quanh nơi chạy lệnh chịu 10 sát thương dạng `entity_attack`, tính là do bạn gây ra.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lượng sát thương thực tế mà Entity nhận vào có thể thay đổi tùy theo giáp, hiệu ứng và loại `cause` được chọn (CẦN KIỂM TRA).
- Nếu Entity bị tiêu diệt bởi lệnh này, thông báo chết của Player hoặc hành vi rơi vật phẩm sẽ phụ thuộc vào `cause` và `<damager: SELECTION>` (CẦN KIỂM TRA).
- Dùng `@a` hoặc `@e` trong Repeat Command Block sẽ gây sát thương liên tục mỗi tick.
