# ESP32 Highway Racer

Game đua xe né chướng ngại vật trên cao tốc chạy trên trình duyệt Laptop, điều khiển bằng **Module Joystick KY-023 + ESP32** qua cổng USB (Web Serial API) hoặc **Bàn phím** dự phòng.

---

## 1. Sơ đồ nối dây (ESP32 + Joystick KY-023)

| Chân trên Joystick KY-023 | Chân trên ESP32 | Ghi chú |
| :--- | :--- | :--- |
| `GND` | `GND` | Nối mass chung |
| `+5V` | `3V3` | Khuyên dùng `3V3` để khớp dải đọc ADC (0–4095) của ESP32 |
| `VRx` | `GPIO 34` | Đọc trục X (đánh lái trái / phải) |
| `VRy` | `GPIO 35` | Đọc trục Y (tăng ga / phanh) |
| `SW` | `GPIO 32` | Nút nhấn (kéo trở nội `INPUT_PULLUP`, nhấn = `LOW`) |

> **Lưu ý:** Nếu khi gạt joystick mà xe bị ngược chiều Trái/Phải hoặc Lên/Xuống (tùy hướng bạn cầm module), chỉ cần mở file `esp32_joystick/esp32_joystick.ino` và đổi `false <-> true` ở hai dòng `mapAxis(...)`.

---

## 2. Nạp code cho ESP32

1. Mở Arduino IDE (hoặc PlatformIO).
2. Mở file `esp32_joystick/esp32_joystick.ino`.
3. Chọn đúng bo mạch **ESP32 Dev Module** (hoặc loại ESP32 bạn đang dùng) và đúng cổng **COM**.
4. Bấm **Upload** để nạp code.
5. *(Quan trọng)* Sau khi nạp xong, **đóng Serial Monitor** của Arduino IDE lại để tránh chiếm cổng COM khi trình duyệt kết nối.

---

## 3. Cách mở và chơi Game trên Laptop

1. Chạy file **`start_game.bat`** (hoặc mở terminal trong thư mục `game/` và chạy `python -m http.server 8000`).
2. Mở **`http://localhost:8000`** bằng **Google Chrome** hoặc **Microsoft Edge**.
3. Nhấn nút **`🔌 Kết nối ESP32`** ở góc trên, chọn cổng COM của ESP32 và bấm **Connect**.
   - Bạn có thể thử gạt cần joystick và xem chấm tròn xanh ở góc trên di chuyển để kiểm tra kết nối ngay tại Menu!
   - Nếu chưa cắm ESP32, bạn vẫn có thể chơi thử ngay bằng **Bàn phím**.

---

## 4. Hướng dẫn điều khiển & Tính năng

### Điều khiển
* **Joystick ESP32:**
  * Gạt Trái / Phải (`VRx`): Bẻ lái mượt theo góc nghiêng.
  * Đẩy Lên / Kéo Xuống (`VRy`): Tăng ga / Rà phanh.
  * Nhấn nút giữa (`SW`): Bấm còi khi đang chạy, hoặc Chơi lại khi hết lượt.
* **Bàn phím dự phòng:**
  * `←` / `→` hoặc `A` / `D`: Lái trái / phải.
  * `↑` / `↓` hoặc `W` / `S`: Tăng ga / Phanh.
  * `V`: Chuyển đổi qua lại giữa 2 góc nhìn (**Từ trên xuống 2D** và **Sau lưng xe 3D**).
  * `Space` / `H`: Bấm còi (hoặc Chơi lại).
  * `P` / `Esc`: Tạm dừng.
  * `M`: Tắt / Bật âm thanh.

### Hai chế độ chơi
1. **🏁 Đua Tính Điểm (Arcade):**
   * Tốc độ tăng dần theo thời gian.
   * Cán vào vật phẩm trên đường:
     * **⏳ Giảm tốc độ 5 giây:** Làm chậm xe cộ & đường chạy trong 5s để dễ né, nhưng **điểm số vẫn tăng bình thường**.
     * **🛡️ Vòng bảo vệ:** Đỡ được 1 lần va chạm.
     * **❤️ +1 Mạng:** Cộng thêm 1 mạng (tối đa 5).
2. **🎧 Chế độ Chill:**
   * Không tính điểm, ít xe cản, không có Game Over (chỉ đẩy nhẹ nếu chạm xe).
   * Nhạc nền Lo-fi êm dịu để vừa lái xe ngắm cảnh vừa thư giãn.

### 5 Map, 4 Loại Xe & Thời Tiết
* **5 Map:** Đường biển, Đường rừng, Thành phố, Phố cổ, Đường phố Nhật Bản.
* **4 Loại Xe:** Xe Thể Thao, Xe Cổ, Mô Tô, SUV / Bán Tải (khởi đầu +1 mạng).
* **Thời tiết:** Ban ngày, Hoàng hôn, Ban đêm (bật đèn pha), Mưa (kèm tiếng mưa nhẹ), hoặc Tự động đổi theo thời gian.
