Hướng dẫn thêm mô hình 3D thật (.glb) vào ESP32 Highway Racer 3D
====================================================================

1. Xe cộ thực tế (Vehicles):
   - Đặt file .glb (đã nén Draco hoặc chuẩn glTF binary) vào thư mục:
     assets/models/vehicles/
   - Ví dụ: classic.glb, suv.glb, moto.glb, hypercar.glb
   - Mở file manifest.json và thêm đường dẫn tương ứng dưới mục "vehicles", ví dụ:
     "vehicles": {
       "sport": "assets/models/vehicles/sport.glb",
       "suv": "assets/models/vehicles/suv.glb"
     }
   - Khuyến nghị: mặt trước xe hướng về trục -Z (hoặc hướng chuẩn GLTF +Z, trình nạp sẽ căn chỉnh tỷ lệ và mặt đất y=0 tự động). Bánh xe nên đặt tên chứa "wheel" (hoặc wheel_fl, wheel_fr, wheel_rl, wheel_rr) để tự xoay và đánh lái.

2. Địa danh Việt Nam (Landmarks):
   - Tạo mô hình .glb từ ảnh thật bằng Tripo3D / Meshy / Polycam / Blender / Sketchfab CC0.
   - Đặt vào thư mục: assets/models/landmarks/
   - Khai báo theo mã visual của địa danh trong manifest.json dưới mục "landmarks", ví dụ:
     "landmarks": {
       "cho_ben_thanh": "assets/models/landmarks/cho_ben_thanh.glb",
       "nha_tho_duc_ba": "assets/models/landmarks/nha_tho_duc_ba.glb",
       "cau_vang": "assets/models/landmarks/cau_vang.glb"
     }
   - Khi có trong manifest.json, game sẽ tự động tải mô hình .glb thật thay thế cho công trình khối ghép thủ công, đồng thời giữ nguyên bục quảng trường & biển tên 3D.
