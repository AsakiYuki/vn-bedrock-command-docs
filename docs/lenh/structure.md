---
title: /structure
---

# /structure

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Lưu, tải hoặc xóa một cấu trúc (gồm Block và Entity) trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/structure save <name: ID> <from: POSITION> <to: POSITION> [saveMode: STRUCTURESAVEMODE]
/structure save <name: ID> <from: POSITION> <to: POSITION> [includeEntities: BOOLEAN] [saveMode: STRUCTURESAVEMODE] [includeBlocks: BOOLEAN]
/structure delete <name: ID>
/structure load <name: ID> <to: POSITION> [rotation: ROTATION] [mirror: MIRROR] [includeEntities: BOOLEAN] [includeBlocks: BOOLEAN] [waterlogged: BOOLEAN] [integrity: VAL] [seed: ID]
/structure load <name: ID> <to: POSITION> [rotation: ROTATION] [mirror: MIRROR] [animationMode: STRUCTUREANIMATIONMODE] [animationSeconds: VAL] [includeEntities: BOOLEAN] [includeBlocks: BOOLEAN] [waterlogged: BOOLEAN] [integrity: VAL] [seed: ID]
```

- `<name: ID>` là tên của cấu trúc, ví dụ `nha_nho` hoặc `mystructure:nha_nho`
- `<from: POSITION>` là tọa độ góc bắt đầu của vùng cần lưu
- `<to: POSITION>` là tọa độ góc kết thúc của vùng cần lưu (khi dùng `save`) hoặc tọa độ đặt cấu trúc (khi dùng `load`)
- `[saveMode: STRUCTURESAVEMODE]` là nơi lưu cấu trúc: `disk` hoặc `memory`
  - `disk` lưu vào dữ liệu World, giữ lại sau khi thoát; `memory` lưu tạm trong bộ nhớ và mất khi đóng World
  - Bỏ qua thì mặc định là `memory` (CẦN KIỂM TRA)
- `[includeEntities: BOOLEAN]` là có lưu hoặc tải kèm Entity hay không (`true` hoặc `false`)
- `[includeBlocks: BOOLEAN]` là có lưu hoặc tải kèm Block hay không (`true` hoặc `false`)
- `[rotation: ROTATION]` là góc xoay cấu trúc khi tải: `0_degrees`, `90_degrees`, `180_degrees` hoặc `270_degrees`
- `[mirror: MIRROR]` là hướng lật đối xứng cấu trúc khi tải: `none`, `x`, `z` hoặc `xz`
- `[animationMode: STRUCTUREANIMATIONMODE]` là kiểu hiệu ứng dựng dần cấu trúc khi tải: `block_by_block` (từng Block) hoặc `layer_by_layer` (từng lớp)
- `[animationSeconds: VAL]` là thời gian chạy hiệu ứng dựng cấu trúc (tính bằng giây)
- `[waterlogged: BOOLEAN]` là có cho phép Block giữ trạng thái ngập nước khi tải vào vùng có nước hay không (`true` hoặc `false`) (CẦN KIỂM TRA)
- `[integrity: VAL]` là độ nguyên vẹn của cấu trúc khi tải, tính theo phần trăm từ `0` đến `100` (càng thấp càng nhiều Block bị bỏ qua ngẫu nhiên) (CẦN KIỂM TRA)
- `[seed: ID]` là chuỗi seed giúp cố định kết quả ngẫu nhiên khi `integrity` nhỏ hơn `100` (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/structure save nha_nho 0 64 0 5 68 5 disk
```

Lưu vùng từ tọa độ `0 64 0` đến `5 68 5` thành cấu trúc tên `nha_nho` vào dữ liệu World.

```mccommand
/structure load nha_nho ~5 ~ ~
```

Tải cấu trúc `nha_nho` tại vị trí cách nơi chạy lệnh 5 Block theo trục X.

```mccommand
/structure load nha_nho 20 64 20 90_degrees none layer_by_layer 5
```

Tải cấu trúc `nha_nho` tại tọa độ `20 64 20`, xoay 90 độ, không lật đối xứng và dựng dần từng lớp trong 5 giây.

```mccommand
/structure delete nha_nho
```

Xóa cấu trúc `nha_nho` đã lưu.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Muốn giữ cấu trúc sau khi thoát World, hãy chọn `saveMode` là `disk` thay vì `memory`.
- Vùng lưu và vùng tải cần nằm trong các chunk đang được tải (loaded chunks) trong World (CẦN KIỂM TRA).
- Kích thước tối đa của một cấu trúc bị giới hạn theo từng trục (CẦN KIỂM TRA).
