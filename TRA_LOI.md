# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18B12
- Mã lớp: CDCNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack (chế độ Web, Expo SDK 56), Windows 11
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

**Dữ liệu đầu vào:**
- Chuỗi văn bản người dùng gõ vào `TextInput`.
- Thao tác nhấn nút **Lưu** và nút **Xóa**.

**Giao diện cần hiển thị:**
- Tiêu đề "Ghi nhớ nhanh", một ô nhập, nút "Lưu", nút "Xóa" và một `Text` hiển thị kết quả.
- Ban đầu: ô nhập rỗng, kết quả là "Chưa lưu nội dung".
- Sau khi Lưu dữ liệu hợp lệ: "Nội dung đã lưu: <giá trị>", trong đó giá trị đã được loại khoảng trắng ở đầu và cuối.
- Sau khi nhấn Xóa: ô nhập rỗng, kết quả trở về "Chưa lưu nội dung".

### 1.2. Các state và vai trò

| State | Giá trị ban đầu | Vai trò |
|---|---|---|
| `input` | `''` | Lưu nội dung đang gõ; gắn với `value` của `TextInput` và được cập nhật qua `onChangeText`. |
| `savedText` | `''` | Lưu nội dung hợp lệ đã được Lưu; quyết định dòng kết quả. Chuỗi rỗng nghĩa là chưa lưu nội dung. |

Dòng kết quả được suy ra từ `savedText` khi render nên không cần thêm state thứ ba. Tách hai state giúp việc gõ trong ô nhập không làm thay đổi kết quả đã lưu.

### 1.3. Luồng nhập / Lưu / Xóa

- **Nhập:** người dùng gõ → `onChangeText` gọi `setInput` → component render lại → ô nhập hiển thị giá trị mới. Kết quả đã lưu chưa thay đổi.
- **Lưu:** nhấn "Lưu" → `onPress` gọi `handleSave` → lấy `value = input.trim()` → nếu `value` rỗng thì `return`, giữ nguyên kết quả cũ → ngược lại gọi `setSavedText(value)` → hiển thị "Nội dung đã lưu: <value>".
- **Xóa:** nhấn "Xóa" → `onPress` gọi `handleClear` → `setInput('')` và `setSavedText('')` → ô nhập rỗng, hiển thị "Chưa lưu nội dung".

### 1.4. Đầu vào không hợp lệ và cách xử lý

- **Tình huống:** người dùng để ô nhập rỗng, hoặc chỉ gõ khoảng trắng (ví dụ `"     "`), rồi nhấn "Lưu".
- **Cách xử lý:** dùng `input.trim()` để loại khoảng trắng đầu/cuối. Nếu kết quả là chuỗi rỗng thì dừng hàm và không gọi `setSavedText`. Kết quả cũ (hoặc "Chưa lưu nội dung") được giữ nguyên.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@pnh205/cranky-green-juice-box

### Ghi chú triển khai

- Dùng một function component `App` với hook `useState` và các thành phần `View`, `Text`, `TextInput`, `Button`, `StyleSheet`.
- `TextInput` là controlled component (`value={input}`, `onChangeText={setInput}`).
- `handleSave` loại khoảng trắng đầu/cuối bằng `trim()` và không ghi đè khi nội dung rỗng.
- `handleClear` đưa cả hai state về chuỗi rỗng.
- Không dùng API, đăng nhập hay cơ sở dữ liệu; dữ liệu chỉ nằm trong state nên sẽ mất khi tải lại ứng dụng.
- Đã chạy và tương tác được trên Expo Snack (chế độ Web), không báo lỗi. Chưa kiểm chứng trên Android, iOS, Expo Go hoặc thiết bị thật.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

Dòng 6, biểu thức `onPress={increase()}`:

```jsx
<Button title="Tăng" onPress={increase()} />
```

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

**Nguyên nhân:** `increase()` có cặp ngoặc nên hàm bị **gọi ngay trong lúc render**, thay vì được truyền vào để chạy khi người dùng nhấn nút. `onPress` chỉ nhận giá trị trả về của `increase()` (là `undefined`), không nhận được hàm xử lý sự kiện.

**Hiện tượng có thể xảy ra (theo phân tích mã):**
1. Component render → gọi `increase()` → `setCount(count + 1)`.
2. State thay đổi → component render lại → lại gọi `increase()`.
3. Quá trình lặp vô hạn, React dừng lại và báo lỗi "Too many re-renders. React limits the number of renders to prevent an infinite loop."

Kết quả là ứng dụng không hiển thị được bình thường, dù người dùng chưa nhấn nút nào.

### 3.3. Cách sửa

Truyền tham chiếu hàm cho `onPress`:

```jsx
<Button title="Tăng" onPress={increase} />
```

Hoặc bọc trong arrow function:

```jsx
<Button title="Tăng" onPress={() => increase()} />
```

Khi đó `increase` chỉ chạy khi nút được nhấn, mỗi lần nhấn `count` tăng 1.

Cải thiện thêm (không phải lỗi chính): dùng `setCount(prev => prev + 1)` để luôn tính từ giá trị state mới nhất khi có nhiều lần cập nhật liên tiếp.

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

Môi trường kiểm thử: Expo Snack, chế độ Web (Expo SDK 56). Bốn ca được thực hiện theo thứ tự T1 → T4.

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập rỗng; kết quả hiển thị "Chưa lưu nội dung".

**Hành động:**

Nhập `"   Học React Native   "` (3 khoảng trắng ở đầu và cuối), sau đó nhấn "Lưu".

**Kết quả mong đợi:**

Hiển thị "Nội dung đã lưu: Học React Native" (đã loại khoảng trắng đầu/cuối).

**Kết quả quan sát:**

Kết quả hiển thị đúng "Nội dung đã lưu: Học React Native". Ô nhập vẫn giữ nội dung vừa gõ.

**Kết luận:** Đạt

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Kết quả đang là "Nội dung đã lưu: Học React Native".

**Hành động:**

Chọn toàn bộ nội dung trong ô nhập, xóa để ô thành chuỗi rỗng, sau đó nhấn "Lưu".

**Kết quả mong đợi:**

Không ghi đè; kết quả vẫn là "Nội dung đã lưu: Học React Native".

**Kết quả quan sát:**

Ô nhập rỗng; kết quả vẫn là "Nội dung đã lưu: Học React Native".

**Kết luận:** Đạt

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập rỗng; kết quả đang là "Nội dung đã lưu: Học React Native".

**Hành động:**

Nhập 5 khoảng trắng `"     "`, sau đó nhấn "Lưu".

**Kết quả mong đợi:**

Không ghi đè; kết quả vẫn là "Nội dung đã lưu: Học React Native".

**Kết quả quan sát:**

Ô nhập trông trống nhưng không hiện placeholder (đang chứa khoảng trắng); kết quả vẫn là "Nội dung đã lưu: Học React Native".

**Kết luận:** Đạt

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập đang có "Nội dung mới" (chưa nhấn Lưu); kết quả đang là "Nội dung đã lưu: Học React Native".

**Hành động:**

Nhấn "Xóa".

**Kết quả mong đợi:**

Ô nhập rỗng; kết quả trở về "Chưa lưu nội dung".

**Kết quả quan sát:**

Ô nhập rỗng (hiện lại placeholder); kết quả hiển thị "Chưa lưu nội dung".

**Kết luận:** Đạt

## THÔNG TIN NỘP BÀI

- GitHub repository: [Chưa trả lời]
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Chưa xác nhận
- Đã đưa TRA_LOI.md: Chưa xác nhận
- Đã bổ sung README.md: Chưa xác nhận

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
