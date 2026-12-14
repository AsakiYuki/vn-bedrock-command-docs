# vn-bedrock-command-docs

Tài liệu về **Command trong Minecraft Bedrock Edition** bằng tiếng Việt: lệnh nào dùng để làm gì, viết thế nào, ví dụ và những chỗ hay sai.

*(English: Vietnamese documentation for Minecraft Bedrock Edition commands. Bedrock only, no Java.)*

- Viết cho **Minecraft Bedrock 1.26.70.3**. Cú pháp lấy từ [dữ liệu lệnh chính thức của Mojang](https://github.com/Mojang/bedrock-samples) (`metadata/command_modules/mojang-commands.json`), không gõ tay.
- 83 lệnh trong `docs/lenh/`, hai trang nhập môn trong `docs/co-ban/`, mục lục ở `docs/index.md`.
- Được đọc trên trang web tại [asakiyuki.com](https://www.asakiyuki.com/vn-command-wiki) (nội dung ở đây được đồng bộ sang đó).

## Tình trạng

**Các ví dụ chưa được thử trong game.** Chỗ nào ghi `(CẦN KIỂM TRA)` là chưa chắc: dữ liệu của Mojang không nói về hành vi, mặc định hay giới hạn, và chưa có ai thử. Nếu bạn thử rồi, hãy mở issue hoặc pull request kèm kết quả (phiên bản game, lệnh đã gõ, game báo gì).

Phần giải thích bằng văn do người và AI cùng viết. Kiểm tra tự động (xem dưới) chỉ chứng minh **tên** là của Bedrock (lệnh, tham số bộ chọn, ID) và ví dụ đúng số tham số, không chứng minh lệnh làm đúng điều trang nói.

## Viết một trang lệnh

1. Lấy cú pháp từ Mojang, rồi dán vào mục "Cú pháp":

   ```sh
   node scripts/syntax.mjs give
   ```

2. Tạo `docs/lenh/<lệnh>.md` theo khuôn của `docs/lenh/give.md`: **Công dụng, Đối tượng có thể dùng Command, Cú pháp** (mỗi tham số một dòng "X là Y"), **Ví dụ** (kèm kết quả), **Lưu ý**. Dòng đầu trang là `title: /lệnh` trong frontmatter.
3. Khối code lệnh dùng ngôn ngữ `mccommand`. Dấu `<...>` trong văn bản phải nằm trong backtick.
4. Thêm một dòng vào bảng của nhóm tương ứng trong `docs/index.md` (trang trong bảng sẽ có mặt ở thanh bên).
5. Đừng ghi con số mặc định, giới hạn hay hành vi nếu chưa chắc. Ghi `(CẦN KIỂM TRA)`.

Đừng chép văn bản từ các wiki khác (nhất là Minecraft Wiki, giấy phép CC BY-NC-SA). Hãy đọc, đóng lại, rồi viết bằng lời của bạn và thử trong game.

## Kiểm tra

```sh
node scripts/check.mjs                      # tải metadata mới nhất của Mojang
node scripts/check.mjs path/to/mojang-commands.json   # hoặc dùng bản đã tải
```

Cần Node 18 trở lên, không cần cài gói nào. Script kiểm tra: khối cú pháp khớp metadata, mọi lệnh nhắc tới có thật trong Bedrock, bộ chọn chỉ dùng tham số của Bedrock, không có dạng của Java (NBT, `/data`, `limit=`...), không có `<...>` trần trong văn bản, và mỗi ví dụ có số tham số khớp một dạng cú pháp thật. Thoát với mã 1 nếu có lỗi.

## Giấy phép

Chưa chọn. Cho đến khi có file `LICENSE`, mọi quyền được bảo lưu.
