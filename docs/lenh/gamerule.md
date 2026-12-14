---
title: /gamerule
---

# /gamerule

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đặt hoặc xem giá trị của các luật (game rule) trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/gamerule
/gamerule playerwaypoints <value: PLAYERWAYPOINTSVALUES>
/gamerule <rule: BOOLGAMERULE> [value: BOOLEAN]
/gamerule <rule: INTGAMERULE> [value: INT]
```

- `<value: PLAYERWAYPOINTSVALUES>` là chế độ cho luật `playerwaypoints`
  - Nhận một trong hai giá trị: `everyone` hoặc `off`
- `<rule: BOOLGAMERULE>` là tên luật dạng bật/tắt
  - Gồm các giá trị: `commandblockoutput`, `dodaylightcycle`, `doentitydrops`, `dofiretick`, `recipesunlock`, `dolimitedcrafting`, `domobloot`, `domobspawning`, `dotiledrops`, `doweathercycle`, `drowningdamage`, `falldamage`, `firedamage`, `keepinventory`, `mobgriefing`, `pvp`, `showcoordinates`, `showdaysplayed`, `naturalregeneration`, `tntexplodes`, `sendcommandfeedback`, `doinsomnia`, `commandblocksenabled`, `doimmediaterespawn`, `showdeathmessages`, `showtags`, `freezedamage`, `respawnblocksexplode`, `showbordereffect`, `showrecipemessages`, `projectilescanbreakblocks`, `tntexplosiondropdecay`, `invisiblearmor`
- `[value: BOOLEAN]` là giá trị bật hoặc tắt của luật
  - Nhận `true` hoặc `false`
  - Bỏ qua thì lệnh hiển thị giá trị hiện tại của luật đó
- `<rule: INTGAMERULE>` là tên luật dạng số nguyên
  - Gồm các giá trị: `maxcommandchainlength`, `randomtickspeed`, `functioncommandlimit`, `spawnradius`, `playerssleepingpercentage`
- `[value: INT]` là giá trị số nguyên cần đặt cho luật
  - Bỏ qua thì lệnh hiển thị giá trị hiện tại của luật đó

### Ví dụ

```mccommand
/gamerule
```

Hiển thị danh sách các luật trong World cùng giá trị hiện tại của chúng.

```mccommand
/gamerule keepinventory true
```

Bật giữ vật phẩm trong kho đồ khi Player chết.

```mccommand
/gamerule keepinventory
```

Hiển thị giá trị hiện tại của luật `keepinventory`.

```mccommand
/gamerule randomtickspeed 3
```

Đặt giá trị của luật `randomtickspeed` thành `3`.

```mccommand
/gamerule playerwaypoints off
```

Tắt `playerwaypoints` trong World.

## Lưu ý

- Lệnh này đòi quyền OP.
- Luật thay đổi sẽ áp dụng cho toàn bộ World hiện tại.
- Nếu bỏ qua `[value: BOOLEAN]` hoặc `[value: INT]`, lệnh chỉ xem giá trị hiện tại mà không thay đổi luật.
- Các luật thuộc `BOOLGAMERULE` chỉ nhận `true` hoặc `false`, các luật thuộc `INTGAMERULE` chỉ nhận số nguyên, còn `playerwaypoints` chỉ nhận `everyone` hoặc `off`.
