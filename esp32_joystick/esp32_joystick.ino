/*
 * ESP32 Highway Racer - Joystick Controller Firmware
 * 
 * Sơ đồ nối dây (Module Joystick KY-023 -> ESP32):
 *   GND  -> GND
 *   +5V  -> 3V3 (Khuyên dùng 3.3V để khớp dải ADC 0-4095 của ESP32)
 *   VRx  -> GPIO 34 (ADC1_CH6)
 *   VRy  -> GPIO 35 (ADC1_CH7)
 *   SW   -> GPIO 32 (Input Pull-up, nhấn = LOW)
 * 
 * Giao thức Serial (115200 baud):
 *   Gửi chuỗi: "x,y,sw\n" mỗi 16ms (~60Hz)
 *   - x: -100 đến 100 (Trái âm, Phải dương, 0 ở giữa)
 *   - y: -100 đến 100 (Lên/Ga dương, Xuống/Phanh âm, 0 ở giữa)
 *   - sw: 1 khi nhấn nút, 0 khi thả
 */

const int PIN_VRX = 34;
const int PIN_VRY = 35;
const int PIN_SW  = 32;

// Vùng chết (deadzone) quanh tâm để tránh trôi xe khi không chạm cần gạt
const int DEADZONE = 12;

// Giá trị tâm mặc định (có thể tự cân chỉnh lúc khởi động)
int centerX = 2048;
int centerY = 2048;

void calibrateCenter() {
  long sumX = 0;
  long sumY = 0;
  const int samples = 32;
  for (int i = 0; i < samples; i++) {
    sumX += analogRead(PIN_VRX);
    sumY += analogRead(PIN_VRY);
    delay(5);
  }
  centerX = sumX / samples;
  centerY = sumY / samples;
}

int mapAxis(int raw, int center, bool invert) {
  int diff = raw - center;
  int mapped = 0;

  if (diff > 0) {
    int maxRange = max(1, 4095 - center);
    mapped = (diff * 100) / maxRange;
  } else {
    int minRange = max(1, center);
    mapped = (diff * 100) / minRange;
  }

  mapped = constrain(mapped, -100, 100);
  if (abs(mapped) < DEADZONE) {
    mapped = 0;
  }
  return invert ? -mapped : mapped;
}

void setup() {
  Serial.begin(115200);
  pinMode(PIN_SW, INPUT_PULLUP);

  // Thiết lập độ phân giải ADC 12-bit (0 - 4095)
  analogReadResolution(12);
  analogSetAttenuation(ADC_11db);

  delay(200);
  calibrateCenter();
}

void loop() {
  int rawX = analogRead(PIN_VRX);
  int rawY = analogRead(PIN_VRY);
  int swPressed = (digitalRead(PIN_SW) == LOW) ? 1 : 0;

  // Tùy chiều gắn module joystick, nếu bị ngược trục hãy đổi false <-> true
  int x = mapAxis(rawX, centerX, false);
  int y = mapAxis(rawY, centerY, true); // Đẩy lên thường là giá trị ADC giảm -> đảo dấu để thành +100

  Serial.print(x);
  Serial.print(',');
  Serial.print(y);
  Serial.print(',');
  Serial.println(swPressed);

  delay(16); // ~60 FPS
}
