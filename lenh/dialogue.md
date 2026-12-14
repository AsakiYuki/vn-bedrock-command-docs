---
title: /dialogue
---

# /dialogue

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Mở hộp thoại NPC cho Player hoặc thay đổi scene hội thoại của NPC.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/dialogue open <npc: SELECTION> <player: SELECTION> [sceneName: ID]
/dialogue change <npc: SELECTION> <sceneName: ID> [players: SELECTION]
```

- `open` là chế độ mở hộp thoại của NPC cho Player
- `change` là chế độ đổi scene hội thoại mà NPC sẽ hiển thị (không tự mở hộp thoại ngay)
- `<npc: SELECTION>` là NPC mục tiêu
  - Thường dùng bộ chọn Entity kèm `c=1` để chọn đúng một NPC, ví dụ `@e[type=npc,name=Guide,c=1]`
- `<player: SELECTION>` là Player sẽ thấy hộp thoại được mở
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@p`, `@a`
- `[sceneName: ID]` và `<sceneName: ID>` là tên scene hội thoại được định nghĩa trong tệp hội thoại của Behavior Pack (Addon)
  - Ở dạng `open`, bỏ qua thì mở hộp thoại hiện tại của NPC
  - Ở dạng `change`, tham số này bắt buộc
- `[players: SELECTION]` là Player chịu ảnh hưởng khi đổi scene
  - Bỏ qua thì áp dụng scene mới của NPC cho mọi Player (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/dialogue open @e[type=npc,name=Guide,c=1] @p
```

Mở hộp thoại hiện tại của NPC tên `Guide` cho Player gần vị trí chạy lệnh nhất.

```mccommand
/dialogue open @e[type=npc,name=Guide,c=1] @s intro_scene
```

Mở trực tiếp scene `intro_scene` từ NPC tên `Guide` cho chính người chạy lệnh.

```mccommand
/dialogue change @e[type=npc,name=Guide,c=1] quest_done @p
```

Đổi scene hội thoại của NPC tên `Guide` sang `quest_done` đối với Player gần vị trí chạy lệnh nhất.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Muốn dùng `sceneName`, World cần có Behavior Pack (Addon) khai báo tệp dialogue chứa scene tương ứng.
- Bộ chọn `<npc: SELECTION>` cần trỏ đúng vào một Entity là NPC đang ở trong vùng đã tải của World (CẦN KIỂM TRA).
- Với `change`, Player chỉ thấy scene mới khi tương tác với NPC hoặc khi gọi thêm `/dialogue open`.
