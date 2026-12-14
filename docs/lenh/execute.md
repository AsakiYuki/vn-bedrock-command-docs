---
title: /execute
---

# /execute

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Chạy một Command khác dưới ngữ cảnh mới (thay đổi Entity thực thi, vị trí, góc quay, chiều không gian) hoặc chỉ chạy khi thỏa mãn điều kiện về Block, Entity hay điểm số.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

`/execute` ghép nhiều nhánh con nối tiếp nhau, mỗi nhánh đổi một thứ, rồi kết thúc bằng `run <Command>`. Các dạng dưới đây lấy nguyên văn từ dữ liệu của Mojang:

```mccommand
/execute as <origin: SELECTION> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute at <origin: SELECTION> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute in <dimension: DIMENSION> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute positioned <position: POSITION_FLOAT> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute positioned as <origin: SELECTION> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute rotated <yaw: RVAL> <pitch: RVAL> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute rotated as <origin: SELECTION> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute facing <position: POSITION_FLOAT> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute facing entity <origin: SELECTION> <anchor: ACTORLOCATION> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute align <axes: ID> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute anchored <anchored: ACTORLOCATION> <chainedCommand: EXECUTECHAINEDOPTION_0>
/execute <subcommand: OPTION_IF_UNLESS> block <position: POSITION> <block: BLOCK> [chainedCommand: EXECUTECHAINEDOPTION_0]
/execute <subcommand: OPTION_IF_UNLESS> block <position: POSITION> <block: BLOCK> <blockStates: BLOCK_STATE_ARRAY> [chainedCommand: EXECUTECHAINEDOPTION_0]
/execute <subcommand: OPTION_IF_UNLESS> blocks <begin: POSITION> <end: POSITION> <destination: POSITION> <scan mode: BLOCKSSCANMODE> [chainedCommand: EXECUTECHAINEDOPTION_0]
/execute <subcommand: OPTION_IF_UNLESS> entity <target: SELECTION> [chainedCommand: EXECUTECHAINEDOPTION_0]
/execute <subcommand: OPTION_IF_UNLESS> score <target: SELECTION> <objective: SCOREBOARDOBJECTIVES> <operation: COMPAREOPERATOR> <source: SELECTION> <objective: SCOREBOARDOBJECTIVES> [chainedCommand: EXECUTECHAINEDOPTION_0]
/execute <subcommand: OPTION_IF_UNLESS> score <target: SELECTION> <objective: SCOREBOARDOBJECTIVES> matches <range: FULLINTEGERRANGE> [chainedCommand: EXECUTECHAINEDOPTION_0]
/execute run <command: CODEBUILDERARGS>
```

### Nhánh đổi ngữ cảnh

- `as <origin: SELECTION>` đổi Entity thực thi: `@s` ở phía sau là từng Entity được chọn. Vị trí chạy lệnh giữ nguyên
- `at <origin: SELECTION>` đổi vị trí, góc quay và chiều không gian theo từng Entity được chọn. `@s` giữ nguyên
- `in <dimension: DIMENSION>` đổi chiều không gian
  - Giá trị: `overworld`, `nether`, `the_end`
- `positioned <position: POSITION_FLOAT>` đặt vị trí chạy lệnh mới
  - Hỗ trợ tọa độ tương đối `~` và tọa độ cục bộ `^`
- `positioned as <origin: SELECTION>` lấy vị trí của Entity được chọn
- `rotated <yaw: RVAL> <pitch: RVAL>` đặt góc quay ngang và dọc
- `rotated as <origin: SELECTION>` lấy góc quay của Entity được chọn
- `facing <position: POSITION_FLOAT>` quay mặt về một tọa độ
- `facing entity <origin: SELECTION> <anchor: ACTORLOCATION>` quay mặt về một Entity
  - `eyes` là mắt, `feet` là chân
- `align <axes: ID>` làm tròn vị trí xuống góc Block theo các trục được chọn, ví dụ `xyz` (CẦN KIỂM TRA)
- `anchored <anchored: ACTORLOCATION>` chọn điểm neo `eyes` hoặc `feet` cho tọa độ cục bộ `^` (CẦN KIỂM TRA)

### Nhánh điều kiện

Mỗi nhánh có `if` (chạy tiếp khi đúng) hoặc `unless` (chạy tiếp khi sai), viết ở chỗ `<subcommand: OPTION_IF_UNLESS>`.

- `block <position: POSITION> <block: BLOCK> [blockStates]` kiểm tra Block tại một tọa độ
  - Ví dụ `diamond_block`, có thể viết `minecraft:diamond_block`
- `blocks <begin> <end> <destination> <scan mode>` so sánh vùng `begin` đến `end` với vùng có góc đầu tại `destination`
  - `scan mode` là `all` hoặc `masked`
- `entity <target: SELECTION>` kiểm tra có Entity nào khớp bộ chọn
- `score <target> <objective> <operation> <source> <objective>` so sánh điểm của hai mục tiêu
  - `operation` là phép so sánh, ví dụ `=`, `<`, `>` (CẦN KIỂM TRA danh sách đầy đủ)
- `score <target> <objective> matches <range>` kiểm tra điểm nằm trong khoảng
  - Ví dụ `5` (đúng bằng 5), `1..10` (từ 1 đến 10), `10..` (từ 10 trở lên) (CẦN KIỂM TRA)

Với nhánh điều kiện, phần `[chainedCommand]` ở cuối là tùy chọn: bỏ qua thì chỉ kiểm tra điều kiện (hữu ích trong Command Block kiểu Chain có Conditional).

### Nhánh kết thúc

- `run <command>` là Command sẽ chạy với ngữ cảnh đã đổi
  - Không cần viết dấu `/` ở đầu Command sau `run`

### Ví dụ

```mccommand
/execute as @a run give @s apple 1
```

Chạy `/give` với tư cách từng Player, đưa 1 Táo cho mọi Player.

```mccommand
/execute at @a run setblock ~ ~-1 ~ gold_block
```

Đặt `gold_block` ngay dưới chân mỗi Player (do `at @a` đã dời vị trí chạy lệnh sang từng Player nên `~ ~-1 ~` tính từ vị trí của mỗi Player).

```mccommand
/execute as @a at @s if block ~ ~-1 ~ diamond_block run give @s emerald 1
```

Đưa 1 Ngọc lục bảo cho mỗi Player đang đứng trên `diamond_block`.

```mccommand
/execute as @a at @s if score @s coin matches 10.. run say Du tien
```

Với mỗi Player có từ 10 điểm trở lên ở objective `coin`, gửi dòng `Du tien`. Objective phải được tạo trước bằng `/scoreboard objectives add coin dummy`.

```mccommand
/execute in nether run summon blaze 0 64 0
```

Triệu hồi một Blaze tại tọa độ `0 64 0` của Nether, dù bạn đang đứng ở chiều không gian nào.

```mccommand
/execute unless entity @e[type=zombie] run say Khong con Zombie nao
```

Nếu không có Entity `zombie` nào trong các vùng đang được tải của World, gửi dòng `Khong con Zombie nao` vào khung chat.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- `as` chỉ đổi đối tượng `@s` chứ không đổi vị trí chạy lệnh; `~` vẫn tính từ nơi gọi lệnh ban đầu. Muốn vừa đổi `@s` vừa tính `~` từ từng mục tiêu, hãy kết hợp `as <origin: SELECTION> at @s`.
- Có thể nối nhiều nhánh con liên tiếp trong cùng một lệnh trước `run`.
- Command sau `run` không cần gõ dấu `/` ở đầu.
- Khi đặt trong Repeat Command Block, lệnh sẽ chạy mỗi tick; cần cẩn thận khi kết hợp với các Command như `/give` hoặc `/summon`.
