# Ghi nhớ nhanh — Pre-test E1-A (React Native)

Ứng dụng gồm một ô nhập, nút **Lưu**, nút **Xóa** và vùng hiển thị kết quả.

## Chức năng

- **Lưu:** hiển thị `Nội dung đã lưu: <giá trị>` sau khi loại khoảng trắng đầu/cuối. Nội dung rỗng hoặc chỉ có khoảng trắng không ghi đè kết quả cũ.
- **Xóa:** làm rỗng ô nhập và trở về `Chưa lưu nội dung`.

## Cách chạy

### Cách 1: Expo Snack

Bản đã lưu: https://snack.expo.dev/@pnh205/cranky-green-juice-box

Hoặc tự tạo bản mới:

1. Mở https://snack.expo.dev
2. Thay nội dung tệp `App.js` bằng `App.js` trong repository này.
3. Chọn nền tảng Web, Android hoặc iOS để chạy thử.

### Cách 2: Expo cục bộ

Yêu cầu đã cài Node.js.

```bash
npx create-expo-app@latest ghi-nho-nhanh --template blank
cd ghi-nho-nhanh
# Chép App.js của repository này đè lên App.js vừa tạo
npx expo install react-dom react-native-web
npx expo start
```

Nhấn `w` để mở trên web, hoặc quét mã QR bằng Expo Go.

## Tình trạng kiểm thử

Đã chạy 4 ca kiểm thử trong `TRA_LOI.md` trên Expo Snack (chế độ Web, Expo SDK 56). Chưa kiểm chứng trên Android, iOS, Expo Go hoặc thiết bị thật.
