(function () {
  // Complete South-to-North Cross-Vietnam Route: 34 Provincial-Level Administrative Units (2025)
  // Includes dedicated sea-crossing legs to: Đảo Phú Quốc & Đảo Thổ Châu (An Giang), Côn Đảo (TP.HCM),
  // Quần đảo Trường Sa (Khánh Hòa), Đảo Lý Sơn (Quảng Ngãi), Quần đảo Hoàng Sa (Đà Nẵng).
  const VIETNAM_PROVINCES = [
    {
      idx: 1, id: 'ca_mau', name: 'Tỉnh Cà Mau', region: 'mekong',
      specialty: 'Cua Cà Mau, Mắm ba khía Rạch Gốc, Mật ong rừng U Minh, Bạc Liêu bánh củ cải',
      agriculture: 'Rừng ngập mặn đước – tràm, vuông tôm & cánh đồng điện gió',
      segments: [
        {
          sub: 'Đất Mũi & Rừng U Minh', terrain: 'mekong', dist: 520,
          ground: ['#14532d', '#166534'], crops: ['tramsu', 'rice_paddy', 'coconut'],
          landmarks: [
            { name: 'Cột mốc Tọa độ Quốc gia Mũi Cà Mau', visual: 'mui_ca_mau', side: 1 },
            { name: 'Rừng Quốc gia U Minh Hạ', visual: 'tramsu_gate', side: -1 },
            { name: 'Cánh đồng Điện gió Bạc Liêu', visual: 'wind_farm', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 2, id: 'an_giang', name: 'Tỉnh An Giang', region: 'mekong',
      specialty: 'Bún cá Châu Đốc, Đường thốt nốt, Mắm Châu Đốc, Nước mắm & Ghẹ Hàm Ninh Phú Quốc, Hải sản Thổ Châu',
      agriculture: 'Cây Thốt Nốt, lúa thơm Tà Pạ, Rừng tràm Trà Sư & vườn tiêu Phú Quốc',
      segments: [
        {
          sub: 'Đất liền — Thất Sơn & Trà Sư', terrain: 'mekong', dist: 480,
          ground: ['#365314', '#4d7c0f'], crops: ['thot_not', 'rice_paddy', 'tramsu'],
          landmarks: [
            { name: 'Miếu Bà Chúa Xứ Núi Sam', visual: 'mieu_chua', side: -1 },
            { name: 'Rừng Tràm Trà Sư', visual: 'tramsu_gate', side: 1 },
            { name: 'Cánh đồng Thốt Nốt Tà Pạ', visual: 'thot_not_grove', side: -1 },
          ],
        },
        {
          sub: '🌊 Xuống biển vượt khơi ra Đảo Phú Quốc', terrain: 'sea', dist: 260,
          ground: ['#0284c7', '#0369a1'], crops: ['sea_buoy'],
          landmarks: [
            { name: 'Vịnh Thái Lan — Đường biển ra Đảo Ngọc', visual: 'hai_dang_bien', side: 1 },
          ],
        },
        {
          sub: '🏝️ Đảo Ngọc Phú Quốc', terrain: 'island', dist: 560,
          ground: ['#d9b982', '#0284c7'], crops: ['pepper_garden', 'coconut', 'fruit_orchard'],
          landmarks: [
            { name: 'Di tích Lịch sử Nhà tù Phú Quốc', visual: 'nha_tu_di_tich', side: -1 },
            { name: 'Cáp treo Hòn Thơm vượt biển', visual: 'cap_treo', side: 1 },
            { name: 'Cầu Hôn (Kiss Bridge) — Thị trấn Hoàng Hôn', visual: 'cau_hon', side: 1 },
            { name: 'Dinh Cậu Phú Quốc', visual: 'hai_dang_bien', side: -1 },
          ],
        },
        {
          sub: '🌊 Xuống biển ra Đảo Thổ Châu', terrain: 'sea', dist: 240,
          ground: ['#0369a1', '#075985'], crops: ['sea_buoy'],
          landmarks: [
            { name: 'Vùng biển Tây Nam Tổ quốc', visual: 'sea_ship', side: 1 },
          ],
        },
        {
          sub: '🏝️ Đảo Thổ Châu (Tiền tiêu Tây Nam)', terrain: 'island', dist: 400,
          ground: ['#15803d', '#0284c7'], crops: ['bang_vuong', 'coconut'],
          landmarks: [
            { name: 'Cột cờ Chủ quyền Đảo Thổ Châu', visual: 'cot_co_chu_quyen', side: -1 },
            { name: 'Đền Thổ Châu & Bãi Ngự', visual: 'mieu_chua', side: 1 },
          ],
        },
        {
          sub: '🌊 Từ Đảo Thổ Châu vượt biển về Đất liền An Giang', terrain: 'sea', dist: 240,
          ground: ['#0284c7', '#0ea5e9'], crops: ['sea_buoy'],
          landmarks: [
            { name: 'Cửa biển Rạch Giá — Hà Tiên', visual: 'hai_dang_bien', side: -1 },
          ],
        },
        {
          sub: 'Đất liền — Châu Đốc & Núi Cấm', terrain: 'mekong', dist: 460,
          ground: ['#3f6212', '#65a30d'], crops: ['thot_not', 'rice_paddy', 'fruit_orchard'],
          landmarks: [
            { name: 'Chùa Hang — Núi Sam', visual: 'mieu_chua', side: -1, mode: 'cave' },
            { name: 'Tượng Phật Di Lặc Núi Cấm', visual: 'tuong_phat_nui_cam', side: -1 },
            { name: 'Làng bè Châu Đốc', visual: 'cho_noi', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 3, id: 'can_tho', name: 'TP. Cần Thơ', region: 'mekong',
      specialty: 'Lẩu mắm Cần Thơ, Bánh cống, Bánh pía Sóc Trăng, Nem nướng Cái Răng',
      agriculture: 'Vườn cây ăn trái Phong Điền, lúa đồng bằng & sông Hậu',
      segments: [
        {
          sub: 'Tây Đô — Sông Hậu', terrain: 'mekong', dist: 560,
          ground: ['#15803d', '#16a34a'], crops: ['fruit_orchard', 'rice_paddy', 'coconut'],
          landmarks: [
            { name: 'Chợ nổi Cái Răng', visual: 'cho_noi', side: 1 },
            { name: 'Cầu Cần Thơ bắc qua sông Hậu', visual: 'cau_day_vang', side: -1, mode: 'bridge' },
            { name: 'Bến Ninh Kiều', visual: 'cho_noi', side: 1 },
            { name: 'Chùa Dơi Sóc Trăng', visual: 'mieu_chua', side: -1 },
          ],
        },
      ],
    },
    {
      idx: 4, id: 'vinh_long', name: 'Tỉnh Vĩnh Long', region: 'mekong',
      specialty: 'Kẹo dừa Bến Tre, Bún nước lèo Trà Vinh, Cá tai tượng chiên xù, Bưởi Năm Roi',
      agriculture: 'Xứ dừa Bến Tre, vườn chôm chôm, sầu riêng & bưởi Năm Roi',
      segments: [
        {
          sub: 'Xứ Dừa & Cù lao Trái cây', terrain: 'mekong', dist: 460,
          ground: ['#166534', '#22c55e'], crops: ['coconut', 'fruit_orchard', 'rice_paddy'],
          landmarks: [
            { name: 'Cầu Mỹ Thuận — Sông Tiền', visual: 'cau_day_vang', side: -1, mode: 'bridge' },
            { name: 'Làng nghề Gốm Đỏ Mang Thít & Chùa Âng', visual: 'mieu_chua', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 5, id: 'dong_thap', name: 'Tỉnh Đồng Tháp', region: 'mekong',
      specialty: 'Hủ tiếu Sa Đéc, Hủ tiếu Mỹ Tho, Nem Lai Vung, Xoài Cao Lãnh, Sen Tháp Mười',
      agriculture: 'Đầm sen hồng Đồng Tháp Mười, Làng hoa Sa Đéc & vườn xoài cát',
      segments: [
        {
          sub: 'Đất Sen Hồng & Tiền Giang', terrain: 'mekong', dist: 460,
          ground: ['#15803d', '#4d7c0f'], crops: ['lotus_pond', 'fruit_orchard', 'rice_paddy'],
          landmarks: [
            { name: 'Khu di tích Xẻo Quýt & Đầm Sen Tháp Mười', visual: 'lang_sen', side: -1 },
            { name: 'Làng Hoa Sa Đéc & Chùa Vĩnh Tràng', visual: 'mieu_chua', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 6, id: 'tay_ninh', name: 'Tỉnh Tây Ninh', region: 'southeast',
      specialty: 'Bánh tráng phơi sương Trảng Bàng, Muối tôm Tây Ninh, Mãng cầu Bà Đen, Lẩu mắm Long An',
      agriculture: 'Vườn mãng cầu, mía đường, thanh long & cao su',
      segments: [
        {
          sub: 'Núi Bà Đen & Vàm Cỏ', terrain: 'southeast', dist: 440,
          ground: ['#3f6212', '#65a30d'], crops: ['dragonfruit', 'fruit_orchard', 'rice_paddy'],
          landmarks: [
            { name: 'Núi Bà Đen — Nóc nhà Nam Bộ', visual: 'cap_treo', side: -1 },
            { name: 'Tòa Thánh Tây Ninh', visual: 'mieu_chua', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 7, id: 'tp_hcm', name: 'TP. Hồ Chí Minh', region: 'southeast',
      specialty: 'Cơm tấm Sài Gòn, Bánh mì, Bánh khọt Vũng Tàu, Hạt bàng Côn Đảo',
      agriculture: 'Đô thị hiện đại, cảng biển Vũng Tàu & rừng nguyên sinh Côn Đảo',
      segments: [
        {
          sub: 'Trung tâm Sài Gòn & Vũng Tàu', terrain: 'city', dist: 680,
          ground: ['#334155', '#475569'], crops: ['city_trees'],
          landmarks: [
            { name: 'Chợ Bến Thành', visual: 'cho_ben_thanh', side: -1 },
            { name: 'Dinh Độc Lập — Di tích Quốc gia đặc biệt', visual: 'dinh_doc_lap', side: 1 },
            { name: 'Nhà thờ Đức Bà Sài Gòn', visual: 'nha_tho_duc_ba', side: -1 },
            { name: 'Tòa nhà Landmark 81', visual: 'landmark_81', side: 1 },
            { name: 'Tượng Chúa Kitô Vũng Tàu', visual: 'tuong_chua_kito', side: 1 },
          ],
        },
        {
          sub: '🌊 Xuống biển ra Côn Đảo Huyền thoại', terrain: 'sea', dist: 240,
          ground: ['#0284c7', '#0369a1'], crops: ['sea_buoy'],
          landmarks: [
            { name: 'Hải trình ra Côn Đảo', visual: 'sea_ship', side: 1 },
          ],
        },
        {
          sub: '🏝️ Côn Đảo — Vùng đất Anh hùng', terrain: 'island', dist: 500,
          ground: ['#15803d', '#0284c7'], crops: ['bang_vuong', 'coconut'],
          landmarks: [
            { name: 'Di tích Lịch sử Nhà tù Côn Đảo', visual: 'nha_tu_di_tich', side: -1 },
            { name: 'Nghĩa trang Hàng Dương', visual: 'cot_co_chu_quyen', side: 1 },
            { name: 'Bãi Đầm Trầu Côn Đảo', visual: 'hai_dang_bien', side: 1 },
          ],
        },
        {
          sub: '🌊 Vượt biển trở về Đất liền', terrain: 'sea', dist: 200,
          ground: ['#0284c7', '#0ea5e9'], crops: ['sea_buoy'],
          landmarks: [],
        },
      ],
    },
    {
      idx: 8, id: 'dong_nai', name: 'Tỉnh Đồng Nai', region: 'southeast',
      specialty: 'Bưởi Tân Triều, Gỏi cá Biên Hòa, Hạt điều Bình Phước, Cơm lam',
      agriculture: 'Rừng cao su bạt ngàn, vườn điều & bưởi Tân Triều',
      segments: [
        {
          sub: 'Biên Hòa — Cát Tiên — Bình Phước', terrain: 'southeast', dist: 420,
          ground: ['#365314', '#4d7c0f'], crops: ['fruit_orchard', 'coffee_tea'],
          landmarks: [
            { name: 'Vườn Quốc gia Nam Cát Tiên', visual: 'tramsu_gate', side: -1 },
            { name: 'Núi Chứa Chan & Sóc Bom Bo', visual: 'karst_peak', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 9, id: 'lam_dong', name: 'Tỉnh Lâm Đồng', region: 'highlands',
      specialty: 'Bánh căn Đà Lạt, Lẩu gà lá é, Trà Bảo Lộc, Thanh long Bình Thuận, Bơ sáp Đắk Nông',
      agriculture: 'Vườn thanh long Mũi Né, đồi chè Cầu Đất, cà phê & hoa Đà Lạt',
      segments: [
        {
          sub: 'Mũi Né — Cao nguyên Đà Lạt', terrain: 'highlands', dist: 620,
          ground: ['#14532d', '#7c2d12'], crops: ['dragonfruit', 'coffee_tea', 'sand_dune'],
          landmarks: [
            { name: 'Đồi cát bay Mũi Né', visual: 'doi_cat_mui_ne', side: 1 },
            { name: 'Tháp Chăm Po Sah Inư', visual: 'thap_cham', side: -1 },
            { name: 'Quảng trường Lâm Viên — Nụ Hoa Atisô Đà Lạt', visual: 'hoa_atiso', side: -1 },
            { name: 'Hồ Xuân Hương Đà Lạt', visual: 'thap_rua', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 10, id: 'khanh_hoa', name: 'Tỉnh Khánh Hòa', region: 'south_central',
      specialty: 'Yến sào Khánh Hòa, Nem nướng Ninh Hòa, Bún chả cá Nha Trang, Nho & Táo Ninh Thuận',
      agriculture: 'Vườn nho xanh Ninh Thuận, biển đảo Nha Trang & Quần đảo Trường Sa',
      segments: [
        {
          sub: 'Vịnh Nha Trang & Ninh Thuận', terrain: 'coast', dist: 540,
          ground: ['#d9b982', '#0284c7'], crops: ['fruit_orchard', 'coconut'],
          landmarks: [
            { name: 'Tháp Bà Po Nagar Nha Trang', visual: 'thap_cham', side: -1 },
            { name: 'Tháp Po Klong Garai Ninh Thuận', visual: 'thap_cham', side: -1 },
            { name: 'Cáp treo Vinpearl Vịnh Nha Trang', visual: 'cap_treo', side: 1 },
          ],
        },
        {
          sub: '🌊 Ra khơi đến Quần đảo Trường Sa thân yêu', terrain: 'sea', dist: 280,
          ground: ['#0369a1', '#075985'], crops: ['sea_buoy'],
          landmarks: [
            { name: 'Biển Đông — Hướng về Trường Sa', visual: 'sea_ship', side: 1 },
          ],
        },
        {
          sub: '🇻🇳 Quần đảo Trường Sa (Chủ quyền thiêng liêng)', terrain: 'island', dist: 500,
          ground: ['#e2c792', '#0284c7'], crops: ['bang_vuong', 'coconut'],
          landmarks: [
            { name: 'Cột mốc Chủ quyền Quần đảo Trường Sa', visual: 'cot_co_chu_quyen', side: -1 },
            { name: 'Ngọn Hải đăng Đảo Song Tử Tây — Trường Sa', visual: 'hai_dang_bien', side: 1 },
            { name: 'Chùa Trường Sa Lớn & Cây Bàng Vuông', visual: 'mieu_chua', side: -1 },
          ],
        },
        {
          sub: '🌊 Từ Trường Sa vượt biển vào Đất liền', terrain: 'sea', dist: 220,
          ground: ['#0284c7', '#0ea5e9'], crops: ['sea_buoy'],
          landmarks: [],
        },
      ],
    },
    {
      idx: 11, id: 'dak_lak', name: 'Tỉnh Đắk Lắk', region: 'highlands',
      specialty: 'Cà phê Buôn Ma Thuột, Gà nướng Bản Đôn, Sò huyết Ô Loan, Mắt cá ngừ đại dương Phú Yên',
      agriculture: 'Đất đỏ bazan cà phê, hồ tiêu & bờ biển Gành Đá Đĩa',
      segments: [
        {
          sub: 'Thủ phủ Cà phê & Phú Yên', terrain: 'highlands', dist: 460,
          ground: ['#7c2d12', '#15803d'], crops: ['coffee_tea', 'pepper_garden'],
          landmarks: [
            { name: 'Thác Dray Nur & Bảo tàng Thế giới Cà phê', visual: 'thac_ban_gioc', side: -1 },
            { name: 'Tháp Nghinh Phong & Gành Đá Đĩa', visual: 'mui_ca_mau', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 12, id: 'gia_lai', name: 'Tỉnh Gia Lai', region: 'highlands',
      specialty: 'Phở khô hai tô Gia Lai, Bánh ít lá gai Bình Định, Nem chợ Huyện, Rượu Bầu Đá',
      agriculture: 'Cao nguyên Pleiku, rừng thông & rặng dừa duyên hải Quy Nhơn',
      segments: [
        {
          sub: 'Biển Hồ Pleiku & Eo Gió Quy Nhơn', terrain: 'highlands', dist: 460,
          ground: ['#713f12', '#166534'], crops: ['coffee_tea', 'coconut'],
          landmarks: [
            { name: 'Biển Hồ T\'Nưng — Đôi mắt Pleiku', visual: 'thap_rua', side: -1 },
            { name: 'Tháp Đôi Quy Nhơn & Eo Gió Kỳ Co', visual: 'thap_cham', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 13, id: 'quang_ngai', name: 'Tỉnh Quảng Ngãi', region: 'south_central',
      specialty: 'Don Quảng Ngãi, Cá bống sông Trà, Tỏi Lý Sơn, Gỏi lá Kon Tum, Sâm Ngọc Linh',
      agriculture: 'Ruộng tỏi cát trắng Lý Sơn, mía đường & rừng thông Măng Đen',
      segments: [
        {
          sub: 'Sông Trà Khúc & Măng Đen', terrain: 'coast', dist: 400,
          ground: ['#3f6212', '#ca8a04'], crops: ['rice_paddy', 'coffee_tea'],
          landmarks: [
            { name: 'Núi Thiên Ấn & Nhà thờ Gỗ Kon Tum', visual: 'nha_tho_duc_ba', side: -1 },
          ],
        },
        {
          sub: '🌊 Xuống biển ra Đảo Lý Sơn', terrain: 'sea', dist: 220,
          ground: ['#0284c7', '#0369a1'], crops: ['sea_buoy'],
          landmarks: [],
        },
        {
          sub: '🏝️ Đảo Lý Sơn — Vương quốc Tỏi & Hải đội Hoàng Sa', terrain: 'island', dist: 440,
          ground: ['#d6d3d1', '#0284c7'], crops: ['garlic_field', 'bang_vuong'],
          landmarks: [
            { name: 'Cổng Tò Vò — Kỳ quan đá núi lửa Lý Sơn', visual: 'cong_to_vo', side: 1 },
            { name: 'Cột cờ Tổ quốc đỉnh Thới Lơi & Tượng đài Hải đội Hoàng Sa', visual: 'cot_co_chu_quyen', side: -1 },
          ],
        },
        {
          sub: '🌊 Từ Đảo Lý Sơn trở về Đất liền', terrain: 'sea', dist: 200,
          ground: ['#0284c7', '#0ea5e9'], crops: ['sea_buoy'],
          landmarks: [],
        },
      ],
    },
    {
      idx: 14, id: 'da_nang', name: 'TP. Đà Nẵng', region: 'central',
      specialty: 'Mì Quảng, Cao lầu Hội An, Bánh tráng cuốn thịt heo, Bún chả cá Đà Nẵng',
      agriculture: 'Phố cổ Hội An, Bà Nà Hills & Quần đảo Hoàng Sa',
      segments: [
        {
          sub: 'Hội An — Thành phố Cầu Rồng', terrain: 'city', dist: 640,
          ground: ['#334155', '#0284c7'], crops: ['city_trees', 'coconut'],
          landmarks: [
            { name: 'Chùa Cầu Phố cổ Hội An', visual: 'chua_cau', side: -1 },
            { name: 'Thánh địa Mỹ Sơn', visual: 'thap_cham', side: -1 },
            { name: 'Cầu Vàng Bà Nà Hills (Bàn tay khổng lồ)', visual: 'cau_vang', side: -1 },
            { name: 'Cầu Rồng Đà Nẵng phun lửa', visual: 'cau_rong', side: 1, mode: 'bridge' },
          ],
        },
        {
          sub: '🌊 Ra khơi đến Quần đảo Hoàng Sa thân yêu', terrain: 'sea', dist: 260,
          ground: ['#0369a1', '#075985'], crops: ['sea_buoy'],
          landmarks: [
            { name: 'Biển Đông — Hướng về Hoàng Sa', visual: 'sea_ship', side: 1 },
          ],
        },
        {
          sub: '🇻🇳 Quần đảo Hoàng Sa (Chủ quyền Việt Nam)', terrain: 'island', dist: 460,
          ground: ['#e2c792', '#0284c7'], crops: ['bang_vuong', 'coconut'],
          landmarks: [
            { name: 'Bia Chủ quyền Quần đảo Hoàng Sa', visual: 'cot_co_chu_quyen', side: -1 },
            { name: 'Hải đăng Đảo Hoàng Sa & Nhà trưng bày Hoàng Sa', visual: 'hai_dang_bien', side: 1 },
          ],
        },
        {
          sub: '🌊 Từ Hoàng Sa vượt biển vào Đất liền', terrain: 'sea', dist: 200,
          ground: ['#0284c7', '#0ea5e9'], crops: ['sea_buoy'],
          landmarks: [],
        },
      ],
    },
    {
      idx: 15, id: 'hue', name: 'TP. Huế', region: 'central',
      specialty: 'Bún bò Huế, Cơm hến, Bánh bèo – nậm – lọc, Mè xửng, Chè cung đình',
      agriculture: 'Sông Hương, đồi thông Thiên An & đầm phá Tam Giang',
      segments: [
        {
          sub: 'Cố đô Huế mộng mơ', terrain: 'central', dist: 480,
          ground: ['#3f6212', '#78350f'], crops: ['lotus_pond', 'rice_paddy'],
          landmarks: [
            { name: 'Ngọ Môn — Đại Nội Kinh thành Huế', visual: 'ngo_mon_hue', side: -1 },
            { name: 'Chùa Thiên Mụ bên dòng Sông Hương', visual: 'mieu_chua', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 16, id: 'quang_tri', name: 'Tỉnh Quảng Trị', region: 'north_central',
      specialty: 'Cháo canh Quảng Bình, Khoai deo, Bún hến Mai Xá, Thịt trâu lá trơng',
      agriculture: 'Đồi cát trắng, rừng Phong Nha – Kẻ Bàng & hồ tiêu Vĩnh Linh',
      segments: [
        {
          sub: 'Đất lửa Anh hùng & Di sản Phong Nha', terrain: 'central', dist: 560,
          ground: ['#365314', '#d6d3d1'], crops: ['sand_dune', 'pepper_garden', 'karst_peak'],
          landmarks: [
            { name: 'Thành cổ Quảng Trị', visual: 'nha_tu_di_tich', side: -1 },
            { name: 'Cầu Hiền Lương — Sông Bến Hải', visual: 'cau_hien_luong', side: -1, mode: 'bridge' },
            { name: 'Động Phong Nha – Sơn Đoòng', visual: 'karst_peak', side: 1, mode: 'cave' },
          ],
        },
      ],
    },
    {
      idx: 17, id: 'ha_tinh', name: 'Tỉnh Hà Tĩnh', region: 'north_central',
      specialty: 'Kẹo cu đơ, Bưởi Phúc Trạch, Ram bánh mướt, Mực nhảy Vũng Áng',
      agriculture: 'Vườn bưởi Phúc Trạch, cánh đồng lúa & núi Hồng Lĩnh',
      segments: [
        {
          sub: 'Núi Hồng — Sông La', terrain: 'central', dist: 400,
          ground: ['#15803d', '#3f6212'], crops: ['fruit_orchard', 'rice_paddy'],
          landmarks: [
            { name: 'Ngã ba Đồng Lộc — Di tích Lịch sử Anh hùng', visual: 'cot_co_chu_quyen', side: -1 },
            { name: 'Chùa Hương Tích — Hoan Châu đệ nhất danh lam', visual: 'mieu_chua', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 18, id: 'nghe_an', name: 'Tỉnh Nghệ An', region: 'north_central',
      specialty: 'Cháo lươn Vinh, Nhút Thanh Chương, Tương Nam Đàn, Cam Vinh',
      agriculture: 'Đầm sen Làng Sen, đồi chè Thanh Chương & vườn cam Vinh',
      segments: [
        {
          sub: 'Quê hương Chủ tịch Hồ Chí Minh', terrain: 'central', dist: 460,
          ground: ['#166534', '#4d7c0f'], crops: ['lotus_pond', 'fruit_orchard', 'rice_paddy'],
          landmarks: [
            { name: 'Khu di tích Kim Liên — Làng Sen quê Bác', visual: 'lang_sen', side: -1 },
            { name: 'Đảo chè Thanh Chương & Biển Cửa Lò', visual: 'hai_dang_bien', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 19, id: 'thanh_hoa', name: 'Tỉnh Thanh Hóa', region: 'north_central',
      specialty: 'Nem chua Thanh Hóa, Chả tôm, Bánh cuốn, Hải sản Sầm Sơn',
      agriculture: 'Đồng bằng sông Mã, ruộng bậc thang Pù Luông & biển Sầm Sơn',
      segments: [
        {
          sub: 'Xứ Thanh — Sông Mã', terrain: 'central', dist: 440,
          ground: ['#15803d', '#65a30d'], crops: ['rice_paddy', 'terraced_rice'],
          landmarks: [
            { name: 'Thành Nhà Hồ — Di sản Văn hóa Thế giới', visual: 'ngo_mon_hue', side: -1 },
            { name: 'Cầu Hàm Rồng & Biển Sầm Sơn', visual: 'cau_hien_luong', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 20, id: 'ninh_binh', name: 'Tỉnh Ninh Bình', region: 'red_river',
      specialty: 'Cơm cháy dê núi Ninh Bình, Phở bò Nam Định, Cá kho Vũ Đại (Hà Nam)',
      agriculture: 'Cánh đồng lúa Tam Cốc giữa núi đá vôi trùng điệp',
      segments: [
        {
          sub: 'Tràng An — Tam Chúc — Nam Định', terrain: 'karst', dist: 580,
          ground: ['#15803d', '#166534'], crops: ['karst_peak', 'rice_paddy', 'lotus_pond'],
          landmarks: [
            { name: 'Quần thể Danh thắng Tràng An', visual: 'karst_peak', side: -1, mode: 'cave' },
            { name: 'Chùa Bái Đính Ninh Bình', visual: 'mieu_chua', side: -1 },
            { name: 'Cố đô Hoa Lư', visual: 'ngo_mon_hue', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 21, id: 'hung_yen', name: 'Tỉnh Hưng Yên', region: 'red_river',
      specialty: 'Nhãn lồng Hưng Yên, Tương Bần, Bánh cáy Thái Bình, Canh cá Quỳnh Côi',
      agriculture: 'Vườn nhãn lồng sai trĩu quả & vựa lúa quê lúa Thái Bình',
      segments: [
        {
          sub: 'Phố Hiến & Quê Lúa Thái Bình', terrain: 'red_river', dist: 400,
          ground: ['#4d7c0f', '#65a30d'], crops: ['fruit_orchard', 'rice_paddy'],
          landmarks: [
            { name: 'Chùa Keo Thái Bình & Văn Miếu Xích Đằng', visual: 'mieu_chua', side: -1 },
          ],
        },
      ],
    },
    {
      idx: 22, id: 'hai_phong', name: 'TP. Hải Phòng', region: 'red_river',
      specialty: 'Bánh đa cua Hải Phòng, Nem cua bể, Bánh mì que, Bánh đậu xanh Hải Dương, Vải thiều Thanh Hà',
      agriculture: 'Vườn vải thiều Thanh Hà, cảng biển & Quần đảo Cát Bà',
      segments: [
        {
          sub: 'Thành phố Hoa Phượng Đỏ & Cát Bà', terrain: 'city', dist: 460,
          ground: ['#334155', '#0284c7'], crops: ['fruit_orchard', 'city_trees'],
          landmarks: [
            { name: 'Nhà hát Lớn Hải Phòng & Côn Sơn – Kiếp Bạc', visual: 'dinh_doc_lap', side: -1 },
            { name: 'Cầu Tân Vũ – Lạch Huyện & Vịnh Lan Hạ Cát Bà', visual: 'cau_day_vang', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 23, id: 'quang_ninh', name: 'Tỉnh Quảng Ninh', region: 'northeast',
      specialty: 'Chả mực Hạ Long, Sá sùng Vân Đồn, Gà đồi Tiên Yên, Bánh gật gù',
      agriculture: 'Kỳ quan Vịnh Hạ Long, rừng thông Yên Tử',
      segments: [
        {
          sub: 'Kỳ quan Vịnh Hạ Long & Yên Tử', terrain: 'karst', dist: 580,
          ground: ['#0284c7', '#14532d'], crops: ['karst_peak', 'bang_vuong'],
          landmarks: [
            { name: 'Vịnh Hạ Long — Hòn Trống Mái', visual: 'hon_trong_mai', side: 1 },
            { name: 'Cầu Bãi Cháy', visual: 'cau_day_vang', side: -1, mode: 'bridge' },
            { name: 'Chùa Đồng Yên Tử', visual: 'mieu_chua', side: -1 },
          ],
        },
      ],
    },
    {
      idx: 24, id: 'bac_ninh', name: 'Tỉnh Bắc Ninh', region: 'red_river',
      specialty: 'Bánh phu thê Đình Bảng, Nem Bùi, Vải thiều Lục Ngạn, Mỳ Chũ Bắc Giang',
      agriculture: 'Vườn vải thiều Lục Ngạn đỏ rực & làng quan họ Kinh Bắc',
      segments: [
        {
          sub: 'Kinh Bắc Quan họ & Lục Ngạn', terrain: 'red_river', dist: 400,
          ground: ['#166534', '#4d7c0f'], crops: ['fruit_orchard', 'rice_paddy'],
          landmarks: [
            { name: 'Đền Đô & Chùa Vĩnh Nghiêm (Tây Yên Tử)', visual: 'mieu_chua', side: -1 },
          ],
        },
      ],
    },
    {
      idx: 25, id: 'ha_noi', name: 'TP. Hà Nội', region: 'red_river',
      specialty: 'Phở Hà Nội, Bún chả, Chả cá Lã Vọng, Cốm Làng Vòng, Cà phê trứng',
      agriculture: 'Thủ đô nghìn năm văn hiến — Hồ Gươm, Ba Đình & Sông Hồng',
      segments: [
        {
          sub: 'Thủ đô Hà Nội — Trái tim cả nước', terrain: 'city', dist: 740,
          ground: ['#334155', '#15803d'], crops: ['city_trees', 'lotus_pond'],
          landmarks: [
            { name: 'Hồ Hoàn Kiếm — Tháp Rùa', visual: 'thap_rua', side: 1 },
            { name: 'Lăng Chủ tịch Hồ Chí Minh', visual: 'lang_bac', side: -1 },
            { name: 'Chùa Một Cột', visual: 'chua_mot_cot', side: -1 },
            { name: 'Văn Miếu Quốc Tử Giám', visual: 'ngo_mon_hue', side: -1 },
            { name: 'Cầu Long Biên', visual: 'cau_hien_luong', side: 1, mode: 'bridge' },
          ],
        },
      ],
    },
    {
      idx: 26, id: 'phu_tho', name: 'Tỉnh Phú Thọ', region: 'northeast',
      specialty: 'Bánh chưng Đất Tổ, Thịt chua Thanh Sơn, Cá lăng Việt Trì, Cơm lam Hòa Bình',
      agriculture: 'Đồi chè Long Cốc xanh mướt, bưởi Đoan Hùng & núi Tam Đảo',
      segments: [
        {
          sub: 'Đất Tổ Hùng Vương — Tam Đảo — Hòa Bình', terrain: 'highlands', dist: 460,
          ground: ['#14532d', '#365314'], crops: ['coffee_tea', 'fruit_orchard'],
          landmarks: [
            { name: 'Khu di tích Lịch sử Đền Hùng', visual: 'mieu_chua', side: -1 },
            { name: 'Đập Thủy điện Hòa Bình & Đỉnh Tam Đảo', visual: 'thac_ban_gioc', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 27, id: 'thai_nguyen', name: 'Tỉnh Thái Nguyên', region: 'northeast',
      specialty: 'Trà Tân Cương đệ nhất danh trà, Bánh chưng Bờ Đậu, Cơm lam, Cá nướng Hồ Ba Bể',
      agriculture: 'Đồi chè Tân Cương bát ngát & rừng nguyên sinh Ba Bể',
      segments: [
        {
          sub: 'Đệ nhất Danh trà & Hồ Ba Bể', terrain: 'highlands', dist: 420,
          ground: ['#15803d', '#166534'], crops: ['coffee_tea', 'karst_peak'],
          landmarks: [
            { name: 'Đồi chè Tân Cương & Vườn Quốc gia Ba Bể', visual: 'thap_rua', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 28, id: 'lang_son', name: 'Tỉnh Lạng Sơn', region: 'northeast',
      specialty: 'Vịt quay Lạng Sơn, Khâu nhục, Phở chua, Na Chi Lăng, Hồng Bảo Lâm',
      agriculture: 'Vườn na Chi Lăng, hồi xứ Lạng & hoa đào Mẫu Sơn',
      segments: [
        {
          sub: 'Ải Chi Lăng — Đỉnh Mẫu Sơn', terrain: 'mountain', dist: 420,
          ground: ['#14532d', '#3f6212'], crops: ['peach_tree', 'karst_peak'],
          landmarks: [
            { name: 'Ải Chi Lăng & Thành Nhà Mạc', visual: 'ngo_mon_hue', side: -1 },
          ],
        },
      ],
    },
    {
      idx: 29, id: 'cao_bang', name: 'Tỉnh Cao Bằng', region: 'northeast',
      specialty: 'Phở vịt quay Cao Bằng, Bánh cuốn trứng, Hạt dẻ Trùng Khánh, Lạp sườn hun khói',
      agriculture: 'Rừng hạt dẻ Trùng Khánh, núi non nước Cao Bằng',
      segments: [
        {
          sub: 'Non nước Cao Bằng — Pác Bó', terrain: 'mountain', dist: 480,
          ground: ['#14532d', '#0f766e'], crops: ['karst_peak', 'terraced_rice'],
          landmarks: [
            { name: 'Khu di tích Quốc gia đặc biệt Pác Bó', visual: 'lang_sen', side: -1 },
            { name: 'Thác Bản Giốc hùng vĩ', visual: 'thac_ban_gioc', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 30, id: 'tuyen_quang', name: 'Tỉnh Tuyên Quang', region: 'northeast',
      specialty: 'Thắng cố Hà Giang, Cháo ấu tẩu, Cam sành Hàm Yên, Bánh tam giác mạch',
      agriculture: 'Cao nguyên đá Đồng Văn, hoa tam giác mạch & cam sành',
      segments: [
        {
          sub: 'Tân Trào — Cao nguyên đá Đồng Văn — Lũng Cú', terrain: 'mountain', dist: 520,
          ground: ['#365314', '#475569'], crops: ['karst_peak', 'terraced_rice', 'peach_tree'],
          landmarks: [
            { name: 'Cây Đa Tân Trào — Thủ đô Khu giải phóng', visual: 'lang_sen', side: -1 },
            { name: 'Đèo Mã Pí Lèng & Sông Nho Quế', visual: 'thac_ban_gioc', side: 1 },
            { name: 'Cột cờ Lũng Cú — Điểm Cực Bắc Tổ quốc', visual: 'cot_co_chu_quyen', side: -1 },
          ],
        },
      ],
    },
    {
      idx: 31, id: 'lao_cai', name: 'Tỉnh Lào Cai', region: 'northwest',
      specialty: 'Thắng cố Sa Pa, Cá hồi vân, Lợn cắp nách, Cốm Tú Lệ, Xôi ngũ sắc Yên Bái',
      agriculture: 'Ruộng bậc thang Mù Cang Chải – Sa Pa, vườn đào mận',
      segments: [
        {
          sub: 'Mù Cang Chải — Sa Pa — Fansipan', terrain: 'mountain', dist: 500,
          ground: ['#3f6212', '#ca8a04'], crops: ['terraced_rice', 'peach_tree'],
          landmarks: [
            { name: 'Ruộng bậc thang Mù Cang Chải', visual: 'thot_not_grove', side: -1 },
            { name: 'Đỉnh Fansipan 3.143m — Nóc nhà Đông Dương', visual: 'dinh_fansipan', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 32, id: 'son_la', name: 'Tỉnh Sơn La', region: 'northwest',
      specialty: 'Sữa tươi & Bê chao Mộc Châu, Nậm pịa, Mận hậu Mộc Châu, Thịt trâu gác bếp',
      agriculture: 'Đồi chè trái tim Mộc Châu, vườn mận trắng & hoa cải',
      segments: [
        {
          sub: 'Cao nguyên Mộc Châu & Nhà tù Sơn La', terrain: 'mountain', dist: 440,
          ground: ['#15803d', '#166534'], crops: ['coffee_tea', 'peach_tree'],
          landmarks: [
            { name: 'Đồi chè Mộc Châu & Di tích Nhà tù Sơn La', visual: 'nha_tu_di_tich', side: -1 },
          ],
        },
      ],
    },
    {
      idx: 33, id: 'dien_bien', name: 'Tỉnh Điện Biên', region: 'northwest',
      specialty: 'Gạo tám Điện Biên, Thịt trâu gác bếp, Pa pỉnh tộp, Xôi nếp nương',
      agriculture: 'Cánh đồng Mường Thanh bát ngát & hoa ban trắng Tây Bắc',
      segments: [
        {
          sub: 'Chiến trường Điện Biên Phủ lịch sử', terrain: 'mountain', dist: 460,
          ground: ['#3f6212', '#65a30d'], crops: ['rice_paddy', 'peach_tree'],
          landmarks: [
            { name: 'Đồi A1 & Tượng đài Chiến thắng Điện Biên Phủ', visual: 'cot_co_chu_quyen', side: -1 },
            { name: 'Hầm Đờ Cát & Cánh đồng Mường Thanh', visual: 'nha_tu_di_tich', side: 1 },
          ],
        },
      ],
    },
    {
      idx: 34, id: 'lai_chau', name: 'Tỉnh Lai Châu', region: 'northwest',
      specialty: 'Lợn cắp nách, Cá bống vùi tro, Rượu ngô Sùng Phài, Trà cổ thụ Tân Uyên',
      agriculture: 'Đồi chè Tân Uyên, ruộng bậc thang & đèo Ô Quy Hồ mây phủ',
      segments: [
        {
          sub: 'Đèo Ô Quy Hồ — Tây Bắc hùng vĩ', terrain: 'mountain', dist: 460,
          ground: ['#14532d', '#365314'], crops: ['terraced_rice', 'coffee_tea', 'peach_tree'],
          landmarks: [
            { name: 'Đỉnh Đèo Ô Quy Hồ — Tứ đại đỉnh đèo Việt Nam', visual: 'dinh_fansipan', side: 1 },
            { name: 'Cầu kính Rồng Mây Lai Châu', visual: 'cau_vang', side: -1 },
          ],
        },
      ],
    },
  ];

  // Flatten all segments for fast O(1) distance lookup across the entire South->North journey
  const FLAT_SEGMENTS = [];
  let TOTAL_VIETNAM_DIST = 0;
  for (const prov of VIETNAM_PROVINCES) {
    const provStartDist = TOTAL_VIETNAM_DIST;
    const provTotalDist = prov.segments.reduce((acc, sg) => acc + sg.dist, 0);
    const provEndDist = provStartDist + provTotalDist;
    for (let sIdx = 0; sIdx < prov.segments.length; sIdx++) {
      const seg = prov.segments[sIdx];
      FLAT_SEGMENTS.push({
        provIdx: prov.idx,
        provId: prov.id,
        provName: prov.name,
        region: prov.region,
        specialty: prov.specialty,
        agriculture: prov.agriculture,
        sub: seg.sub,
        terrain: seg.terrain,
        ground: seg.ground,
        crops: seg.crops,
        landmarks: seg.landmarks,
        startDist: TOTAL_VIETNAM_DIST,
        endDist: TOTAL_VIETNAM_DIST + seg.dist,
        dist: seg.dist,
        provStartDist,
        provEndDist,
        isFirstSegOfProv: sIdx === 0,
        isLastSegOfProv: sIdx === prov.segments.length - 1,
      });
      TOTAL_VIETNAM_DIST += seg.dist;
    }
  }

  function getSegmentAtDistance(dist) {
    const wrapped = ((dist % TOTAL_VIETNAM_DIST) + TOTAL_VIETNAM_DIST) % TOTAL_VIETNAM_DIST;
    for (let i = 0; i < FLAT_SEGMENTS.length; i++) {
      if (wrapped >= FLAT_SEGMENTS[i].startDist && wrapped < FLAT_SEGMENTS[i].endDist) {
        return { seg: FLAT_SEGMENTS[i], segIndex: i, localDist: wrapped - FLAT_SEGMENTS[i].startDist, totalWrapped: wrapped };
      }
    }
    return { seg: FLAT_SEGMENTS[0], segIndex: 0, localDist: 0, totalWrapped: 0 };
  }

  function getNextProvinceStartDist(curProvIdx) {
    const nextIdx = (curProvIdx % VIETNAM_PROVINCES.length) + 1;
    const found = FLAT_SEGMENTS.find((s) => s.provIdx === nextIdx);
    return found ? found.startDist : 0;
  }

  // Helper: fluttering Vietnam National Flag (Red with crisp 5-point yellow star!)
  function drawVNFlag(ctx, x, y, w, h, timeSec) {
    const wave = Math.sin(timeSec * 6.5) * h * 0.14;
    ctx.fillStyle = '#da251d';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w * 0.5, y - wave, x + w, y + wave * 0.5);
    ctx.lineTo(x + w, y + h + wave * 0.5);
    ctx.quadraticCurveTo(x + w * 0.5, y + h - wave, x, y + h);
    ctx.closePath();
    ctx.fill();

    // Crisp 5-point golden star
    const sx = x + w * 0.5;
    const sy = y + h * 0.5;
    const rOuter = Math.min(w, h) * 0.34;
    const rInner = rOuter * 0.4;
    ctx.fillStyle = '#ffff00';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? rOuter : rInner;
      const px = sx + Math.cos(ang) * r;
      const py = sy + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  // Crisp Official Vietnamese Heritage / Tourist Signboard mounted in front of each landmark (viewport-clamped & unclipped!)
  function drawLandmarkSignboard(ctx, label, s, side, worldX = 450) {
    if (!label || s < 0.22) return;
    const shortName = label.length > 38 ? label.slice(0, 36) + '…' : label;
    const fontSize = Math.max(9, Math.min(17, Math.round(11.5 * s)));
    ctx.save();
    ctx.font = `800 ${fontSize}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    const textW = ctx.measureText(shortName).width;
    const padX = Math.max(8, 10 * s);
    const boxW = Math.min(320, textW + padX * 2 + 16);
    const boxH = Math.max(19, fontSize + 10);
    // Shift signboard slightly toward road AND clamp to [10..890] screen bounds so it NEVER clips off-screen!
    const roadShift = (side < 0 ? 1 : -1) * Math.min(30, 20 * s);
    let bx = roadShift - boxW * 0.5;
    if (worldX + bx < 10) bx = 10 - worldX;
    if (worldX + bx + boxW > 890) bx = 890 - boxW - worldX;
    const by = -boxH - 12 * s;

    // Twin metallic signpost poles with subtle drop shadow
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(bx + boxW * 0.22, by + boxH, Math.max(2, 2.6 * s), 13 * s);
    ctx.fillRect(bx + boxW * 0.78 - Math.max(2, 2.6 * s), by + boxH, Math.max(2, 2.6 * s), 13 * s);

    // Heritage dark-navy signboard with double golden border & subtle inner glow
    const bgGrad = ctx.createLinearGradient(bx, by, bx, by + boxH);
    bgGrad.addColorStop(0, 'rgba(15, 23, 42, 0.95)');
    bgGrad.addColorStop(1, 'rgba(30, 41, 59, 0.95)');
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(bx, by, boxW, boxH, 5);
    else ctx.rect(bx, by, boxW, boxH);
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = Math.max(1.3, 1.9);
    ctx.stroke();

    // Red-gold Vietnam heritage pin dot + crisp unclipped name
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(bx + 10, by + boxH * 0.5, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(bx + 10, by + boxH * 0.5, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef9c3';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(shortName, bx + 18, by + boxH * 0.52, boxW - 24);
    ctx.restore();
  }

  // Dedicated, High-Detail Recognizable 3D Vietnamese Landmarks Renderer!
  function drawVietnamLandmark(ctx, visual, x, y, scale, weatherId, timeSec, side, label = '') {
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(scale) || scale < 0.04) return;
    const isNight = weatherId === 'night';
    const isLit = isNight || weatherId === 'sunset';
    ctx.save();
    ctx.translate(x, y);
    const s = scale * 2.05;

    // Grounded architectural plaza / contact shadow
    ctx.fillStyle = 'rgba(2, 6, 23, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, 3 * s, 60 * s, 12.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Warm architectural floodlight aura illuminating monuments at Night & Sunset!
    if (isLit) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const uG = ctx.createRadialGradient(0, -34 * s, 4 * s, 0, -34 * s, 78 * s);
      uG.addColorStop(0, 'rgba(253, 224, 71, 0.28)');
      uG.addColorStop(0.55, 'rgba(251, 146, 60, 0.11)');
      uG.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = uG;
      ctx.beginPath();
      ctx.arc(0, -34 * s, 78 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (visual === 'mui_ca_mau') {
      // Mũi Cà Mau — Iconic White Ship-Prow Monument + GPS 0001 Stele on stepped granite plaza!
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-52 * s, -6 * s, 104 * s, 8 * s);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-44 * s, -12 * s, 88 * s, 6 * s);
      // Iconic ship hull pointing toward sea
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-26 * s, -12 * s);
      ctx.lineTo(40 * s, -12 * s);
      ctx.lineTo(52 * s, -28 * s);
      ctx.lineTo(-18 * s, -28 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#da251d';
      ctx.fillRect(-16 * s, -22 * s, 60 * s, 4.5 * s);
      // Billowing multi-panel white sail with "GPS 0001" emblem
      const sailG = ctx.createLinearGradient(-4 * s, -112 * s, 36 * s, -28 * s);
      sailG.addColorStop(0, '#ffffff');
      sailG.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = sailG;
      ctx.beginPath();
      ctx.moveTo(-2 * s, -28 * s);
      ctx.quadraticCurveTo(10 * s, -75 * s, 16 * s, -112 * s);
      ctx.quadraticCurveTo(38 * s, -68 * s, 34 * s, -28 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = Math.max(1, 1.5 * s);
      ctx.stroke();
      // GPS 0001 coordinate pillar on left
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(-42 * s, -62 * s, 20 * s, 50 * s);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-39 * s, -56 * s, 14 * s, 18 * s);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(-32 * s, -47 * s, 4 * s, 0, Math.PI * 2);
      ctx.fill();
      drawVNFlag(ctx, 16 * s, -128 * s, 28 * s, 18 * s, timeSec);
    } else if (visual === 'cot_co_chu_quyen') {
      // Sacred Sovereignty Flagpole & Obelisk (Thổ Châu, Trường Sa, Hoàng Sa, Lý Sơn, Lũng Cú!)
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-42 * s, -8 * s, 84 * s, 10 * s);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-32 * s, -16 * s, 64 * s, 8 * s);
      const obG = ctx.createLinearGradient(-22 * s, -68 * s, 22 * s, -16 * s);
      obG.addColorStop(0, '#ffffff');
      obG.addColorStop(1, '#94a3b8');
      ctx.fillStyle = obG;
      ctx.beginPath();
      ctx.moveTo(-24 * s, -16 * s);
      ctx.lineTo(-14 * s, -68 * s);
      ctx.lineTo(14 * s, -68 * s);
      ctx.lineTo(24 * s, -16 * s);
      ctx.closePath();
      ctx.fill();
      // Crimson sovereignty shield + golden star
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-12 * s, -56 * s, 24 * s, 26 * s);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = Math.max(1, 1.5 * s);
      ctx.strokeRect(-12 * s, -56 * s, 24 * s, 26 * s);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, -43 * s, 6 * s, 0, Math.PI * 2);
      ctx.fill();
      // Towering steel mast + huge fluttering Vietnamese flag
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-3 * s, -142 * s, 6 * s, 76 * s);
      drawVNFlag(ctx, 3 * s, -140 * s, 54 * s, 34 * s, timeSec);
    } else if (visual === 'cau_hon') {
      // Phú Quốc Kiss Bridge (Cầu Hôn) — Twin curving sunset-lit sculptural spans over turquoise bay!
      ctx.fillStyle = 'rgba(2, 132, 199, 0.72)';
      ctx.beginPath();
      ctx.ellipse(0, 2 * s, 76 * s, 12 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      // Concrete sea-pier bases
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-62 * s, -18 * s, 10 * s, 20 * s);
      ctx.fillRect(52 * s, -18 * s, 10 * s, 20 * s);
      // Twin dramatic arched golden-amber bridge spans
      ctx.strokeStyle = isNight ? '#fbbf24' : '#f59e0b';
      ctx.lineWidth = Math.max(3, 8 * s);
      ctx.beginPath();
      ctx.moveTo(-76 * s, -4 * s);
      ctx.quadraticCurveTo(-38 * s, -68 * s, -5 * s, -52 * s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(76 * s, -4 * s);
      ctx.quadraticCurveTo(38 * s, -68 * s, 5 * s, -52 * s);
      ctx.stroke();
      // Glowing glass handrails
      ctx.strokeStyle = 'rgba(254, 249, 195, 0.85)';
      ctx.lineWidth = Math.max(1, 2 * s);
      ctx.beginPath();
      ctx.moveTo(-74 * s, -10 * s);
      ctx.quadraticCurveTo(-38 * s, -74 * s, -5 * s, -58 * s);
      ctx.moveTo(74 * s, -10 * s);
      ctx.quadraticCurveTo(38 * s, -74 * s, 5 * s, -58 * s);
      ctx.stroke();
      // Glowing golden sunset sun right in the 30cm kiss gap!
      const sunG = ctx.createRadialGradient(0, -54 * s, 2, 0, -54 * s, 16 * s);
      sunG.addColorStop(0, '#fef08a');
      sunG.addColorStop(0.5, 'rgba(251, 146, 60, 0.75)');
      sunG.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = sunG;
      ctx.beginPath();
      ctx.arc(0, -54 * s, 16 * s, 0, Math.PI * 2);
      ctx.fill();
    } else if (visual === 'cap_treo') {
      // Hòn Thơm / Núi Bà Đen / Vinpearl Roman-style Cable Car Tower + 2 moving gondolas!
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-16 * s, -138 * s, 10 * s, 138 * s);
      ctx.fillRect(6 * s, -138 * s, 10 * s, 138 * s);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-16 * s, -96 * s, 32 * s, 8 * s);
      ctx.fillRect(-16 * s, -52 * s, 32 * s, 8 * s);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-38 * s, -128 * s, 76 * s, 10 * s);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = Math.max(1.2, 2.2 * s);
      ctx.beginPath();
      ctx.moveTo(-82 * s, -106 * s);
      ctx.lineTo(82 * s, -134 * s);
      ctx.stroke();
      // Moving red & yellow gondola cabins
      const c1 = Math.sin(timeSec * 1.2) * 34 * s;
      const c2 = -c1;
      [
        { cx: c1, col: '#ef4444' },
        { cx: c2, col: '#eab308' },
      ].forEach(({ cx, col }) => {
        const cy = -118 * s - (cx / (82 * s)) * 14 * s;
        ctx.strokeStyle = '#1e293b';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, cy + 12 * s);
        ctx.stroke();
        ctx.fillStyle = col;
        ctx.fillRect(cx - 11 * s, cy + 12 * s, 22 * s, 15 * s);
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(cx - 8 * s, cy + 15 * s, 16 * s, 7 * s);
      });
    } else if (visual === 'cau_vang') {
      // Cầu Vàng Bà Nà Hills — Massive mossy stone hands cradling a gleaming golden curved bridge!
      ctx.fillStyle = '#78716c';
      ctx.beginPath();
      ctx.ellipse(-26 * s, -38 * s, 19 * s, 30 * s, -0.22, 0, Math.PI * 2);
      ctx.ellipse(26 * s, -38 * s, 19 * s, 30 * s, 0.22, 0, Math.PI * 2);
      ctx.fill();
      // Mossy stone texture + sculpted fingers gripping the golden deck
      ctx.fillStyle = '#57534e';
      for (let f = -2; f <= 2; f++) {
        ctx.fillRect((-26 + f * 5) * s, -68 * s, 4 * s, 20 * s);
        ctx.fillRect((26 + f * 5) * s, -68 * s, 4 * s, 20 * s);
      }
      ctx.fillStyle = 'rgba(74, 222, 128, 0.28)';
      ctx.beginPath();
      ctx.arc(-28 * s, -32 * s, 9 * s, 0, Math.PI * 2);
      ctx.arc(24 * s, -28 * s, 10 * s, 0, Math.PI * 2);
      ctx.fill();
      // Curved shining golden bridge deck + tiny railings
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = Math.max(4, 12 * s);
      ctx.beginPath();
      ctx.moveTo(-76 * s, -50 * s);
      ctx.quadraticCurveTo(0, -76 * s, 76 * s, -50 * s);
      ctx.stroke();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = Math.max(1.5, 3 * s);
      ctx.beginPath();
      ctx.moveTo(-76 * s, -56 * s);
      ctx.quadraticCurveTo(0, -82 * s, 76 * s, -56 * s);
      ctx.stroke();
    } else if (visual === 'cau_rong') {
      // Cầu Rồng Đà Nẵng — Detailed Golden Dragon Arch breathing roaring fire!
      ctx.fillStyle = '#475569';
      ctx.fillRect(-76 * s, -12 * s, 152 * s, 8 * s);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = Math.max(4, 11 * s);
      ctx.beginPath();
      ctx.moveTo(-74 * s, -12 * s);
      ctx.bezierCurveTo(-40 * s, -84 * s, 12 * s, -24 * s, 58 * s, -62 * s);
      ctx.stroke();
      // Dragon dorsal scales & sculpted horned head
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(60 * s, -62 * s, 13 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(64 * s, -65 * s, 2.5 * s, 0, Math.PI * 2);
      ctx.fill();
      // Roaring animated fire plume!
      const firePulse = 0.75 + 0.25 * Math.sin(timeSec * 12);
      const fg = ctx.createRadialGradient(78 * s, -60 * s, 2, 84 * s, -60 * s, 28 * s * firePulse);
      fg.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      fg.addColorStop(0.35, 'rgba(254, 240, 138, 0.92)');
      fg.addColorStop(0.7, 'rgba(249, 115, 22, 0.75)');
      fg.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(82 * s, -60 * s, 26 * s * firePulse, 0, Math.PI * 2);
      ctx.fill();
    } else if (visual === 'landmark_81') {
      // Landmark 81 (TP.HCM) — Iconic 25-tube bundled glass supertall spire!
      const cols = [
        { x: -30, w: 12, h: 86 }, { x: -18, w: 12, h: 132 },
        { x: -6, w: 14, h: 184 }, { x: 8, w: 12, h: 126 }, { x: 20, w: 12, h: 78 },
      ];
      for (const c of cols) {
        const g = ctx.createLinearGradient(c.x * s, -c.h * s, (c.x + c.w) * s, 0);
        g.addColorStop(0, isNight ? '#0284c7' : '#38bdf8');
        g.addColorStop(0.45, isNight ? '#1e293b' : '#e0f2fe');
        g.addColorStop(1, '#0f172a');
        ctx.fillStyle = g;
        ctx.fillRect(c.x * s, -c.h * s, c.w * s, c.h * s);
        // Horizontal lit floor ribs
        ctx.fillStyle = isNight ? 'rgba(125, 211, 252, 0.55)' : 'rgba(255, 255, 255, 0.35)';
        for (let fy = -12; fy > -c.h + 6; fy -= 12) {
          ctx.fillRect((c.x + 1) * s, fy * s, (c.w - 2) * s, 2 * s);
        }
      }
      // Tall glowing pinnacle spire
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-0.5 * s, -222 * s, 3.5 * s, 38 * s);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(1.2 * s, -222 * s, 4.5 * s, 0, Math.PI * 2);
      ctx.fill();
    } else if (visual === 'cho_ben_thanh') {
      // Chợ Bến Thành — Terracotta roofs, cream stucco, iconic Clocktower & 3 arched portals!
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-56 * s, -54 * s, 112 * s, 54 * s);
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(-64 * s, -54 * s);
      ctx.lineTo(0, -78 * s);
      ctx.lineTo(64 * s, -54 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(-20 * s, -94 * s, 40 * s, 44 * s);
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(-24 * s, -94 * s);
      ctx.lineTo(0, -110 * s);
      ctx.lineTo(24 * s, -94 * s);
      ctx.closePath();
      ctx.fill();
      // Iconic clock face with hands
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, -74 * s, 11 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = Math.max(1.2, 1.8 * s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -74 * s);
      ctx.lineTo(0, -81 * s);
      ctx.moveTo(0, -74 * s);
      ctx.lineTo(6 * s, -74 * s);
      ctx.stroke();
      // 3 grand arched market entrances
      ctx.fillStyle = '#1e293b';
      [-32, 0, 32].forEach((dx) => {
        ctx.beginPath();
        ctx.arc(dx * s, -20 * s, 10 * s, Math.PI, 0);
        ctx.lineTo((dx + 10) * s, 0);
        ctx.lineTo((dx - 10) * s, 0);
        ctx.closePath();
        ctx.fill();
      });
    } else if (visual === 'nha_tho_duc_ba') {
      // Nhà thờ Đức Bà Sài Gòn / Nhà thờ Gỗ Kon Tum — Twin Red-Brick Gothic Bell Towers!
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-46 * s, -68 * s, 92 * s, 68 * s);
      ctx.fillStyle = '#9a3412';
      ctx.fillRect(-44 * s, -124 * s, 24 * s, 56 * s);
      ctx.fillRect(20 * s, -124 * s, 24 * s, 56 * s);
      // Pointed Gothic steeples + iron crosses
      ctx.fillStyle = '#475569';
      [-32, 32].forEach((tx) => {
        ctx.beginPath();
        ctx.moveTo((tx - 13) * s, -124 * s);
        ctx.lineTo(tx * s, -158 * s);
        ctx.lineTo((tx + 13) * s, -124 * s);
        ctx.closePath();
        ctx.fill();
      });
      // Central stained-glass rose window + 3 Gothic doors
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(0, -48 * s, 10 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      [-26, 0, 26].forEach((dx) => ctx.fillRect((dx - 6) * s, -26 * s, 12 * s, 26 * s));
    } else if (visual === 'dinh_doc_lap') {
      // Dinh Độc Lập — White modernist palace with iconic vertical concrete sun-breakers & red carpet!
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(-68 * s, -4 * s, 136 * s, 6 * s);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-62 * s, -62 * s, 124 * s, 58 * s);
      ctx.fillStyle = '#cbd5e1';
      for (let i = -54; i <= 54; i += 7) {
        ctx.fillRect(i * s, -54 * s, 3 * s, 38 * s);
      }
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-10 * s, -16 * s, 20 * s, 14 * s);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-66 * s, -66 * s, 132 * s, 6 * s);
      drawVNFlag(ctx, -2 * s, -96 * s, 26 * s, 16 * s, timeSec);
    } else if (visual === 'hoa_atiso') {
      // Quảng trường Lâm Viên Đà Lạt — Giant Faceted Emerald-Glass Artichoke Bud!
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-48 * s, -8 * s, 96 * s, 10 * s);
      const g = ctx.createLinearGradient(-36 * s, -92 * s, 36 * s, -8 * s);
      g.addColorStop(0, '#059669');
      g.addColorStop(0.5, '#34d399');
      g.addColorStop(1, '#064e3b');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-36 * s, -8 * s);
      ctx.quadraticCurveTo(-42 * s, -58 * s, 0, -96 * s);
      ctx.quadraticCurveTo(42 * s, -58 * s, 36 * s, -8 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = Math.max(1.5, 2.6 * s);
      ctx.stroke();
      // Spiral glass petals
      for (let p = -2; p <= 2; p++) {
        ctx.beginPath();
        ctx.moveTo(p * 12 * s, -8 * s);
        ctx.quadraticCurveTo(p * 16 * s, -50 * s, 0, -92 * s);
        ctx.stroke();
      }
    } else if (visual === 'thap_cham') {
      // Ancient Red-Brick Stepped Cham Tower (Po Nagar / Po Sah Inư / Po Klong Garai)
      const tiers = [
        { w: 54, h: 38, y: 0 }, { w: 40, h: 28, y: -38 },
        { w: 28, h: 22, y: -66 }, { w: 16, h: 18, y: -88 },
      ];
      for (const t of tiers) {
        ctx.fillStyle = '#b45309';
        ctx.fillRect((-t.w * 0.5) * s, (t.y - t.h) * s, t.w * s, t.h * s);
        ctx.fillStyle = '#78350f';
        ctx.fillRect((-t.w * 0.5 - 4) * s, (t.y - t.h) * s, (t.w + 8) * s, 5 * s);
      }
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-8 * s, -26 * s, 16 * s, 26 * s);
    } else if (visual === 'ngo_mon_hue') {
      // Ngọ Môn — Đại Nội Kinh thành Huế (5-gate stone fortress + Yellow Five-Phoenix Pavilion!)
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-68 * s, -38 * s, 136 * s, 38 * s);
      ctx.fillStyle = '#0f172a';
      [-42, -21, 0, 21, 42].forEach((dx) => ctx.fillRect((dx - 5.5) * s, -24 * s, 11 * s, 24 * s));
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-52 * s, -62 * s, 104 * s, 24 * s);
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(-64 * s, -60 * s);
      ctx.lineTo(0, -88 * s);
      ctx.lineTo(64 * s, -60 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(-42 * s, -82 * s);
      ctx.lineTo(0, -104 * s);
      ctx.lineTo(42 * s, -82 * s);
      ctx.closePath();
      ctx.fill();
    } else if (visual === 'chua_cau') {
      // Chùa Cầu Hội An — Arched wooden covered bridge + glowing silk lanterns over canal!
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.ellipse(0, 2 * s, 68 * s, 11 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(-58 * s, 0);
      ctx.quadraticCurveTo(0, -28 * s, 58 * s, 0);
      ctx.lineTo(58 * s, -34 * s);
      ctx.quadraticCurveTo(0, -62 * s, -58 * s, -34 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(-66 * s, -34 * s);
      ctx.quadraticCurveTo(0, -76 * s, 66 * s, -34 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      [-32, -12, 12, 32].forEach((lx) => {
        ctx.beginPath();
        ctx.arc(lx * s, -24 * s, 4.5 * s, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (visual === 'cong_to_vo') {
      // Cổng Tò Vò Lý Sơn — Natural dark volcanic basalt sea-arch with turquoise surf!
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.ellipse(0, 2 * s, 64 * s, 12 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#292524';
      ctx.beginPath();
      ctx.arc(0, 0, 52 * s, Math.PI, 0);
      ctx.lineTo(32 * s, 0);
      ctx.arc(0, 0, 30 * s, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
    } else if (visual === 'thap_rua') {
      // Tháp Rùa Hồ Hoàn Kiếm + Red Cầu Thê Húc Bridge!
      ctx.fillStyle = '#0d9488';
      ctx.beginPath();
      ctx.ellipse(0, 2 * s, 70 * s, 15 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#166534';
      ctx.beginPath();
      ctx.ellipse(-6 * s, -2 * s, 34 * s, 9 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d6d3d1';
      ctx.fillRect(-24 * s, -38 * s, 36 * s, 34 * s);
      ctx.fillRect(-19 * s, -62 * s, 26 * s, 24 * s);
      ctx.fillStyle = '#78716c';
      ctx.beginPath();
      ctx.moveTo(-28 * s, -62 * s);
      ctx.lineTo(-6 * s, -78 * s);
      ctx.lineTo(16 * s, -62 * s);
      ctx.closePath();
      ctx.fill();
      // Red arched Cầu Thê Húc on right!
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = Math.max(2.5, 5 * s);
      ctx.beginPath();
      ctx.moveTo(22 * s, 0);
      ctx.quadraticCurveTo(44 * s, -22 * s, 66 * s, 0);
      ctx.stroke();
    } else if (visual === 'lang_bac') {
      // Lăng Chủ tịch Hồ Chí Minh — Grand granite colonnade + Ba Đình flagpole!
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(-72 * s, -4 * s, 144 * s, 6 * s);
      ctx.fillStyle = '#475569';
      ctx.fillRect(-62 * s, -18 * s, 124 * s, 16 * s);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-52 * s, -60 * s, 104 * s, 42 * s);
      ctx.fillStyle = '#1e293b';
      for (let c = -44; c <= 44; c += 11) {
        ctx.fillRect(c * s, -56 * s, 5.5 * s, 36 * s);
      }
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-58 * s, -76 * s, 116 * s, 17 * s);
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(-40 * s, -71 * s, 80 * s, 7 * s);
    } else if (visual === 'hon_trong_mai') {
      // Vịnh Hạ Long — Twin iconic Hòn Trống Mái islets + red-sail wooden junk boat!
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.ellipse(0, 2 * s, 72 * s, 14 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(-42 * s, 0);
      ctx.lineTo(-52 * s, -54 * s);
      ctx.lineTo(-12 * s, -68 * s);
      ctx.lineTo(-4 * s, -26 * s);
      ctx.lineTo(-22 * s, 0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(42 * s, 0);
      ctx.lineTo(52 * s, -48 * s);
      ctx.lineTo(14 * s, -62 * s);
      ctx.lineTo(6 * s, -22 * s);
      ctx.lineTo(22 * s, 0);
      ctx.closePath();
      ctx.fill();
      // Red-sail Hạ Long junk boat
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(42 * s, -6 * s);
      ctx.lineTo(56 * s, -32 * s);
      ctx.lineTo(64 * s, -6 * s);
      ctx.closePath();
      ctx.fill();
    } else if (visual === 'thac_ban_gioc') {
      // Roaring multi-tiered emerald & white Thác Bản Giốc waterfall!
      ctx.fillStyle = '#14532d';
      ctx.beginPath();
      ctx.moveTo(-68 * s, 0);
      ctx.lineTo(-54 * s, -84 * s);
      ctx.lineTo(54 * s, -84 * s);
      ctx.lineTo(68 * s, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      [-38, -14, 10, 30].forEach((wx, idx) => {
        const anim = Math.sin(timeSec * 9 + idx) * 2.5 * s;
        ctx.fillRect(wx * s, -76 * s, 14 * s, 76 * s + anim);
      });
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.beginPath();
      ctx.ellipse(0, 1 * s, 58 * s, 12 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (visual === 'dinh_fansipan') {
      // Fansipan 3.143m Peak Monument above sea of clouds!
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(-72 * s, 0);
      ctx.lineTo(0, -96 * s);
      ctx.lineTo(72 * s, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.ellipse(-28 * s, -22 * s, 32 * s, 10 * s, 0, 0, Math.PI * 2);
      ctx.ellipse(32 * s, -18 * s, 34 * s, 10 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-14 * s, -88 * s);
      ctx.lineTo(0, -130 * s);
      ctx.lineTo(14 * s, -88 * s);
      ctx.closePath();
      ctx.fill();
      drawVNFlag(ctx, 3 * s, -144 * s, 30 * s, 19 * s, timeSec);
    } else if (visual === 'cau_day_vang' || visual === 'cau_hien_luong') {
      // Cable-stayed bridge (Cầu Cần Thơ / Mỹ Thuận / Bãi Cháy) or Historic Cầu Hiền Lương
      ctx.fillStyle = visual === 'cau_hien_luong' ? '#0284c7' : '#e2e8f0';
      ctx.fillRect(-18 * s, -138 * s, 8 * s, 138 * s);
      ctx.fillStyle = visual === 'cau_hien_luong' ? '#eab308' : '#e2e8f0';
      ctx.fillRect(10 * s, -138 * s, 8 * s, 138 * s);
      ctx.fillRect(-18 * s, -104 * s, 36 * s, 7 * s);
      ctx.strokeStyle = isNight ? '#38bdf8' : '#cbd5e1';
      ctx.lineWidth = Math.max(1.2, 1.8 * s);
      for (let c = 1; c <= 5; c++) {
        ctx.beginPath();
        ctx.moveTo(-14 * s, (-132 + c * 11) * s);
        ctx.lineTo((-22 - c * 13) * s, -14 * s);
        ctx.moveTo(14 * s, (-132 + c * 11) * s);
        ctx.lineTo((22 + c * 13) * s, -14 * s);
        ctx.stroke();
      }
      if (visual === 'cau_hien_luong') {
        drawVNFlag(ctx, -2 * s, -162 * s, 32 * s, 20 * s, timeSec);
      }
    } else if (visual === 'hai_dang_bien') {
      // Striped Island Lighthouse (Song Tử Tây Trường Sa / Hoàng Sa / Dinh Cậu) with sweeping beam!
      ctx.fillStyle = '#475569';
      ctx.fillRect(-24 * s, -10 * s, 48 * s, 12 * s);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-14 * s, -104 * s, 28 * s, 96 * s);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-14 * s, -88 * s, 28 * s, 16 * s);
      ctx.fillRect(-14 * s, -54 * s, 28 * s, 16 * s);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, -112 * s, 11 * s, 0, Math.PI * 2);
      ctx.fill();
      const bAng = Math.sin(timeSec * 2.5) * 0.4;
      ctx.fillStyle = 'rgba(254, 240, 138, 0.32)';
      ctx.beginPath();
      ctx.moveTo(0, -112 * s);
      ctx.lineTo(Math.cos(bAng) * 115 * s, -112 * s - 28 * s);
      ctx.lineTo(Math.cos(bAng) * 115 * s, -112 * s + 22 * s);
      ctx.closePath();
      ctx.fill();
    } else if (visual === 'nha_tu_di_tich') {
      // Historic Memorial / Prison Site (Nhà tù Phú Quốc, Nhà tù Côn Đảo, Sơn La, Điện Biên Phủ)
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-52 * s, -64 * s, 16 * s, 64 * s);
      ctx.fillRect(36 * s, -64 * s, 16 * s, 64 * s);
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-58 * s, -80 * s, 116 * s, 18 * s);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-40 * s, -74 * s, 80 * s, 6 * s);
      // Memorial eternal flame sculpture in center courtyard
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(-8 * s, 0);
      ctx.lineTo(0, -34 * s);
      ctx.lineTo(8 * s, 0);
      ctx.closePath();
      ctx.fill();
      drawVNFlag(ctx, -2 * s, -114 * s, 32 * s, 20 * s, timeSec);
    } else if (visual === 'cho_noi') {
      // Bustling Mekong Floating Market (Chợ nổi Cái Răng / Làng bè Châu Đốc): crowded boats, nón lá vendors, fruit mounds & cây bẹo poles!
      const waterG = ctx.createRadialGradient(0, 2 * s, 10 * s, 0, 2 * s, 96 * s);
      waterG.addColorStop(0, '#0284c7');
      waterG.addColorStop(1, 'rgba(3, 105, 161, 0.35)');
      ctx.fillStyle = waterG;
      ctx.beginPath();
      ctx.ellipse(0, 4 * s, 96 * s, 22 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      const boats = [
        { bx: -54, by: -2, fruit: '#16a34a', shirt: '#ec4899', hasPole: true },
        { bx: -18, by: 4, fruit: '#f59e0b', shirt: '#38bdf8', hasPole: true },
        { bx: 20, by: -1, fruit: '#ef4444', shirt: '#a855f7', hasPole: true },
        { bx: 56, by: 3, fruit: '#facc15', shirt: '#22c55e', hasPole: false },
        { bx: 2, by: -12, fruit: '#f472b6', shirt: '#fb923c', hasPole: false },
      ];
      for (const b of boats) {
        const bob = Math.sin(timeSec * 3 + b.bx * 0.1) * 1.5 * s;
        // Wooden sampan hull
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.moveTo((b.bx - 22) * s, (b.by - 4) * s + bob);
        ctx.lineTo((b.bx + 22) * s, (b.by - 4) * s + bob);
        ctx.lineTo((b.bx + 15) * s, (b.by + 5) * s + bob);
        ctx.lineTo((b.bx - 15) * s, (b.by + 5) * s + bob);
        ctx.closePath();
        ctx.fill();
        // Piled fresh tropical fruits/flowers
        ctx.fillStyle = b.fruit;
        ctx.beginPath();
        ctx.arc((b.bx - 4) * s, (b.by - 7) * s + bob, 8.5 * s, Math.PI, 0);
        ctx.fill();
        // Vendor torso & iconic Vietnamese conical hat (Nón lá!)
        ctx.fillStyle = b.shirt;
        ctx.fillRect((b.bx + 6) * s, (b.by - 14) * s + bob, 6 * s, 10 * s);
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo((b.bx + 1) * s, (b.by - 15) * s + bob);
        ctx.lineTo((b.bx + 9) * s, (b.by - 23) * s + bob);
        ctx.lineTo((b.bx + 17) * s, (b.by - 15) * s + bob);
        ctx.closePath();
        ctx.fill();
        // Tall bamboo cây bẹo pole with hanging sample produce
        if (b.hasPole) {
          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = Math.max(1.2, 2 * s);
          ctx.beginPath();
          ctx.moveTo((b.bx - 12) * s, (b.by - 4) * s + bob);
          ctx.lineTo((b.bx - 4) * s, (b.by - 56) * s + bob);
          ctx.stroke();
          ctx.fillStyle = b.fruit;
          ctx.beginPath();
          ctx.arc((b.bx - 5) * s, (b.by - 50) * s + bob, 3.8 * s, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (visual === 'lang_sen') {
      // Làng Sen quê Bác / Pác Bó peaceful thatched cottage + pink lotus pond
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(-52 * s, -34 * s);
      ctx.lineTo(0, -68 * s);
      ctx.lineTo(52 * s, -34 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-40 * s, -34 * s, 80 * s, 34 * s);
      ctx.fillStyle = '#f472b6';
      [-34, -12, 14, 36].forEach((lx) => {
        ctx.beginPath();
        ctx.arc(lx * s, 2 * s, 5.5 * s, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (visual === 'chua_mot_cot') {
      // Authentic Chùa Một Cột (Hà Nội) — Single stone pillar rising from lotus pond supporting curved lotus pavilion!
      ctx.fillStyle = '#0d9488';
      ctx.beginPath();
      ctx.ellipse(0, 2 * s, 58 * s, 13 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f472b6';
      [-32, -16, 18, 34].forEach((lx) => {
        ctx.beginPath();
        ctx.arc(lx * s, 1 * s, 4 * s, 0, Math.PI * 2);
        ctx.fill();
      });
      // Iconic single stone pillar + wooden brackets
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-7 * s, -48 * s, 14 * s, 50 * s);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = Math.max(1.5, 3 * s);
      ctx.beginPath();
      ctx.moveTo(-24 * s, -46 * s);
      ctx.lineTo(0, -34 * s);
      ctx.lineTo(24 * s, -46 * s);
      ctx.stroke();
      // Red wooden sanctuary + upturned curved pagoda roof
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-24 * s, -68 * s, 48 * s, 22 * s);
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.moveTo(-40 * s, -66 * s);
      ctx.quadraticCurveTo(0, -104 * s, 40 * s, -66 * s);
      ctx.closePath();
      ctx.fill();
    } else if (visual === 'tuong_phat_nui_cam') {
      // Tượng Phật Di Lặc Núi Cấm (An Giang) — Monumental radiant white seated statue on lush mountain pedestal!
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.moveTo(-58 * s, 0);
      ctx.quadraticCurveTo(0, -42 * s, 58 * s, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(0, -44 * s, 32 * s, 28 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -80 * s, 17 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(0, -80 * s, 22 * s, 0, Math.PI * 2);
      ctx.globalAlpha = 0.25;
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (visual === 'doi_cat_mui_ne') {
      // Sweeping golden-red Mũi Né Sand Dunes with wind-carved ridges!
      const dg = ctx.createLinearGradient(-72 * s, -54 * s, 72 * s, 0);
      dg.addColorStop(0, '#f59e0b');
      dg.addColorStop(0.55, '#ea580c');
      dg.addColorStop(1, '#fbbf24');
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(-76 * s, 0);
      ctx.quadraticCurveTo(-24 * s, -62 * s, 18 * s, -22 * s);
      ctx.quadraticCurveTo(48 * s, -52 * s, 76 * s, 0);
      ctx.closePath();
      ctx.fill();
    } else if (visual === 'tuong_chua_kito') {
      // Tượng Chúa Kitô Vũng Tàu white hilltop monument
      ctx.fillStyle = '#475569';
      ctx.fillRect(-22 * s, -26 * s, 44 * s, 26 * s);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-11 * s, -108 * s, 22 * s, 82 * s);
      ctx.fillRect(-46 * s, -90 * s, 92 * s, 11 * s);
      ctx.beginPath();
      ctx.arc(0, -118 * s, 10 * s, 0, Math.PI * 2);
      ctx.fill();
    } else if (visual === 'wind_farm') {
      // Bạc Liêu coastal wind turbines
      [-26, 26].forEach((wx, idx) => {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect((wx - 3) * s, -116 * s, 6 * s, 116 * s);
        ctx.save();
        ctx.translate(wx * s, -116 * s);
        ctx.rotate(timeSec * 2.4 + idx);
        for (let b = 0; b < 3; b++) {
          ctx.rotate((Math.PI * 2) / 3);
          ctx.fillRect(-2.4 * s, 0, 4.8 * s, -40 * s);
        }
        ctx.restore();
      });
    } else if (visual === 'sea_ship') {
      // Vietnamese Ocean Patrol / Ferry Vessel sailing beside sea causeway!
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-48 * s, 0);
      ctx.lineTo(48 * s, 0);
      ctx.lineTo(58 * s, -18 * s);
      ctx.lineTo(-42 * s, -18 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(-40 * s, -12 * s, 86 * s, 4 * s);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-24 * s, -38 * s, 44 * s, 20 * s);
      drawVNFlag(ctx, -4 * s, -62 * s, 24 * s, 15 * s, timeSec);
    } else if (visual === 'tramsu_gate' || visual === 'thot_not_grove') {
      // Rừng Tràm Trà Sư bamboo bridge / Cánh đồng Thốt Nốt Tà Pạ scenic grove
      ctx.fillStyle = '#15803d';
      [-36, -12, 12, 36].forEach((tx, idx) => {
        ctx.fillStyle = '#57534e';
        ctx.fillRect((tx - 3.5) * s, (-78 - (idx % 2) * 16) * s, 7 * s, (78 + (idx % 2) * 16) * s);
        ctx.fillStyle = idx % 2 === 0 ? '#15803d' : '#22c55e';
        ctx.beginPath();
        ctx.arc(tx * s, (-82 - (idx % 2) * 16) * s, 22 * s, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-52 * s, -12 * s, 104 * s, 6 * s);
    } else {
      // Classic Tiered Vietnamese Temple / Pagoda (Miếu Bà Chúa Xứ, Chùa Thiên Mụ, Đền Hùng, Chùa Bái Đính...)
      // Stone courtyard steps + twin tam-quan gate pillars
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-54 * s, -6 * s, 108 * s, 8 * s);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-52 * s, -34 * s, 5 * s, 28 * s);
      ctx.fillRect(47 * s, -34 * s, 5 * s, 28 * s);
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-42 * s, -42 * s, 84 * s, 36 * s);
      // Warm interior sanctuary glow + golden columns
      ctx.fillStyle = isLit ? '#fef08a' : '#78350f';
      [-24, 0, 24].forEach((cxP) => ctx.fillRect((cxP - 5) * s, -28 * s, 10 * s, 22 * s));
      // Sweeping curved upturned roof eaves (đầu đao mái cong!) — Tier 1
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(-62 * s, -44 * s);
      ctx.quadraticCurveTo(-48 * s, -38 * s, 0, -68 * s);
      ctx.quadraticCurveTo(48 * s, -38 * s, 62 * s, -44 * s);
      ctx.lineTo(52 * s, -38 * s);
      ctx.lineTo(-52 * s, -38 * s);
      ctx.closePath();
      ctx.fill();
      // Tier 2 upper sanctuary & curved roof + golden finial
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-26 * s, -84 * s, 52 * s, 24 * s);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(-46 * s, -86 * s);
      ctx.quadraticCurveTo(-34 * s, -78 * s, 0, -110 * s);
      ctx.quadraticCurveTo(34 * s, -78 * s, 46 * s, -86 * s);
      ctx.lineTo(36 * s, -80 * s);
      ctx.lineTo(-36 * s, -80 * s);
      ctx.closePath();
      ctx.fill();
      // Hanging red-gold temple lanterns + golden courtyard incense burner (Lư hương)
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(-34 * s, -34 * s, 3.5 * s, 0, Math.PI * 2);
      ctx.arc(34 * s, -34 * s, 3.5 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, -12 * s, 6 * s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shimmering water reflection streaks beneath aquatic Vietnamese landmarks!
    if (visual === 'thap_rua' || visual === 'chua_mot_cot' || visual === 'chua_cau' || visual === 'hon_trong_mai' || visual === 'cau_hon' || visual === 'cho_noi') {
      ctx.fillStyle = isLit ? 'rgba(253, 224, 71, 0.34)' : 'rgba(224, 242, 254, 0.36)';
      for (let wr = 0; wr < 4; wr++) {
        const wy = (4 + wr * 3.2) * s;
        const ww = (38 - wr * 7) * s + Math.sin(timeSec * 4 + wr) * 4 * s;
        ctx.fillRect(-ww * 0.5, wy, ww, 1.6 * s);
      }
    }

    // Mount crisp official Vietnamese Tourist Signboard right in front of the landmark (clamped inside screen)!
    if (label) {
      drawLandmarkSignboard(ctx, label, s * 0.72, side, x);
    }
    ctx.restore();
  }

  // Regional Vietnamese Crops, Fruit Orchards & Detailed Countryside Scenery Renderer
  function drawVietnamCropProp(ctx, cropType, x, y, scale, weatherId, timeSec) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(scale) || scale < 0.05) return;
    const s = scale * 1.18;
    ctx.save();
    ctx.translate(x, y);

    if (cropType === 'thot_not') {
      // Iconic An Giang Palmyra Palm (Cây Thốt Nốt) — ribbed dark trunk, hanging fruit clusters & star fan crown!
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(0, 2 * s, 20 * s, 5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      const trunkG = ctx.createLinearGradient(-5 * s, 0, 5 * s, 0);
      trunkG.addColorStop(0, '#292524');
      trunkG.addColorStop(0.5, '#57534e');
      trunkG.addColorStop(1, '#1c1917');
      ctx.fillStyle = trunkG;
      ctx.beginPath();
      ctx.moveTo(-6 * s, 0);
      ctx.lineTo(-3.5 * s, -86 * s);
      ctx.lineTo(3.5 * s, -86 * s);
      ctx.lineTo(6 * s, 0);
      ctx.closePath();
      ctx.fill();
      // Hanging dark palmyra fruit clusters (trái thốt nốt)
      ctx.fillStyle = '#3b1d14';
      [-5, 5].forEach((fx) => {
        ctx.beginPath();
        ctx.arc(fx * s, -76 * s, 4.5 * s, 0, Math.PI * 2);
        ctx.fill();
      });
      // Dense radiating fan-shaped fronds
      for (let a = 0; a < 9; a++) {
        const ang = (a / 9) * Math.PI * 2 + Math.sin(timeSec * 1.6 + x * 0.01) * 0.05;
        ctx.fillStyle = a % 2 === 0 ? '#15803d' : '#166534';
        ctx.beginPath();
        ctx.ellipse(Math.cos(ang) * 18 * s, -86 * s + Math.sin(ang) * 14 * s, 16 * s, 6.5 * s, ang, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (cropType === 'rice_paddy' || cropType === 'terraced_rice') {
      // Detailed Golden Ripe Rice Field / Terraces with swaying stalks & white storks (cò trắng)!
      const isTerrace = cropType === 'terraced_rice';
      const levels = isTerrace ? 4 : 2;
      for (let l = 0; l < levels; l++) {
        const w = (46 - l * 7) * s;
        const ly = (-l * 11) * s;
        ctx.fillStyle = l % 2 === 0 ? '#ca8a04' : '#65a30d';
        ctx.beginPath();
        ctx.ellipse(0, ly, w, 11 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#365314';
        ctx.lineWidth = Math.max(1, 1.5 * s);
        ctx.stroke();
        // Individual swaying golden rice stalks
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = Math.max(1, 1.2 * s);
        const sway = Math.sin(timeSec * 3.2 + l) * 2.5 * s;
        for (let k = -3; k <= 3; k++) {
          const rx = k * (w * 0.24);
          ctx.beginPath();
          ctx.moveTo(rx, ly);
          ctx.quadraticCurveTo(rx + sway, ly - 8 * s, rx + sway * 1.4, ly - 13 * s);
          ctx.stroke();
        }
      }
      // Occasional white stork (cò trắng) standing in the rice paddy!
      if (Math.floor(Math.abs(x)) % 3 === 0) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(10 * s, -12 * s, 4 * s, 2.5 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(12 * s, -17 * s, 1.5 * s, 5 * s);
        ctx.fillStyle = '#f97316';
        ctx.fillRect(13.5 * s, -17 * s, 3 * s, 1.2 * s);
      }
    } else if (cropType === 'dragonfruit') {
      // Detailed Dragonfruit concrete pillar with multi-ribbed green cactus arms & bright magenta fruits!
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-4 * s, -38 * s, 8 * s, 38 * s);
      ctx.fillStyle = '#15803d';
      for (let a = 0; a < 5; a++) {
        const ang = -Math.PI * 0.9 + (a / 4) * Math.PI * 0.8;
        ctx.beginPath();
        ctx.ellipse(Math.cos(ang) * 12 * s, -38 * s + Math.sin(ang) * 8 * s, 12 * s, 4.5 * s, ang + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ec4899';
      [[-10, -34], [0, -30], [11, -35]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.ellipse(dx * s, dy * s, 4.2 * s, 5.2 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4ade80';
        ctx.fillRect((dx - 1) * s, (dy + 4) * s, 2 * s, 2.5 * s);
        ctx.fillStyle = '#ec4899';
      });
    } else if (cropType === 'fruit_orchard') {
      // Lush Multi-Layered Fruit Orchard Tree laden with ripe mangoes/oranges/lychees!
      ctx.fillStyle = '#5c3415';
      ctx.beginPath();
      ctx.moveTo(-6 * s, 0);
      ctx.lineTo(-4 * s, -30 * s);
      ctx.lineTo(4 * s, -30 * s);
      ctx.lineTo(6 * s, 0);
      ctx.closePath();
      ctx.fill();
      // Shaded 3-cluster canopy
      ctx.fillStyle = '#14532d';
      ctx.beginPath();
      ctx.arc(-12 * s, -38 * s, 16 * s, 0, Math.PI * 2);
      ctx.arc(12 * s, -38 * s, 16 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(0, -48 * s, 20 * s, 0, Math.PI * 2);
      ctx.fill();
      // Bright ripe fruits
      [[-14, -40, '#f59e0b'], [-4, -52, '#ef4444'], [10, -44, '#f59e0b'], [14, -34, '#eab308'], [-8, -32, '#ef4444']].forEach(([fx, fy, fc]) => {
        ctx.fillStyle = fc;
        ctx.beginPath();
        ctx.arc(fx * s, fy * s, 3.6 * s, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (cropType === 'pepper_garden') {
      // Phú Quốc / Central Highlands tall lush green peppercorn vine pillars with red/green berry clusters!
      ctx.fillStyle = '#14532d';
      ctx.fillRect(-10 * s, -54 * s, 20 * s, 54 * s);
      ctx.fillStyle = '#16a34a';
      for (let py = -12; py >= -50; py -= 12) {
        ctx.beginPath();
        ctx.ellipse(0, py * s, 12 * s, 7 * s, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ef4444';
      [[-5, -24], [6, -38], [-4, -44]].forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px * s, py * s, 2.2 * s, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (cropType === 'coffee_tea') {
      // Sculpted Emerald Tea-Hill Rows (Mộc Châu / Thái Nguyên / Cầu Đất) with sunlit contour bands!
      ctx.fillStyle = '#14532d';
      ctx.beginPath();
      ctx.ellipse(-16 * s, -8 * s, 24 * s, 13 * s, 0, 0, Math.PI * 2);
      ctx.ellipse(16 * s, -10 * s, 26 * s, 14 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(0, -16 * s, 22 * s, 10 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#86efac';
      ctx.beginPath();
      ctx.ellipse(-4 * s, -20 * s, 14 * s, 5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (cropType === 'garlic_field') {
      // Lý Sơn white-sand terraced garlic rows
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(-32 * s, -5 * s, 64 * s, 10 * s);
      ctx.fillStyle = '#16a34a';
      for (let g = -26; g <= 26; g += 7) {
        ctx.fillRect(g * s, -15 * s, 3.2 * s, 11 * s);
      }
    } else if (cropType === 'bang_vuong') {
      // Sacred Trường Sa / Hoàng Sa / Thổ Châu Bàng Vuông coastal tree with white-pink blossoms!
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-6 * s, -34 * s, 12 * s, 34 * s);
      ctx.fillStyle = '#14532d';
      ctx.beginPath();
      ctx.ellipse(0, -46 * s, 32 * s, 20 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(-6 * s, -52 * s, 20 * s, 12 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbcfe8';
      [[-12, -48], [10, -42], [2, -56]].forEach(([bx, by]) => {
        ctx.beginPath();
        ctx.arc(bx * s, by * s, 3.5 * s, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (cropType === 'lotus_pond') {
      // Shimmering Emerald Lotus Pond with multi-petaled pink lotus flowers & golden centers!
      ctx.fillStyle = '#0f766e';
      ctx.beginPath();
      ctx.ellipse(0, 0, 40 * s, 11 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      [-22, -6, 10, 24].forEach((lx) => {
        ctx.beginPath();
        ctx.ellipse(lx * s, -1 * s, 9 * s, 3.8 * s, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      [-16, 4, 20].forEach((lx) => {
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(lx * s, -7 * s, 5.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(lx * s, -7 * s, 2 * s, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (cropType === 'peach_tree') {
      // Northern Mountain Blooming Pink Peach / White Plum Blossom Tree
      ctx.fillStyle = '#44403c';
      ctx.fillRect(-4.5 * s, -30 * s, 9 * s, 30 * s);
      ctx.fillStyle = '#ec4899';
      ctx.beginPath();
      ctx.arc(-10 * s, -40 * s, 16 * s, 0, Math.PI * 2);
      ctx.arc(10 * s, -40 * s, 16 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath();
      ctx.arc(0, -48 * s, 18 * s, 0, Math.PI * 2);
      ctx.fill();
    } else if (cropType === 'karst_peak') {
      // Sculpted Mossy Limestone Karst Peak (Ninh Bình / Hạ Long / Cao Bằng)
      const kg = ctx.createLinearGradient(-42 * s, -78 * s, 42 * s, 0);
      kg.addColorStop(0, '#14532d');
      kg.addColorStop(0.55, '#334155');
      kg.addColorStop(1, '#1e293b');
      ctx.fillStyle = kg;
      ctx.beginPath();
      ctx.moveTo(-44 * s, 0);
      ctx.lineTo(-12 * s, -82 * s);
      ctx.lineTo(14 * s, -66 * s);
      ctx.lineTo(44 * s, 0);
      ctx.closePath();
      ctx.fill();
    } else if (cropType === 'sand_dune') {
      // Golden Mũi Né / Quảng Bình Sand Dune
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(-48 * s, 0);
      ctx.quadraticCurveTo(0, -38 * s, 48 * s, 0);
      ctx.closePath();
      ctx.fill();
    } else if (cropType === 'may_gat_lua') {
      // Animated Red/Orange Combine Harvester (Máy gặt đập liên hợp) harvesting golden rice in the field!
      const chug = Math.sin(timeSec * 14) * 1.2 * s;
      ctx.fillStyle = '#eab308';
      ctx.fillRect(-42 * s, -8 * s, 84 * s, 10 * s);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-22 * s, -9 * s, 44 * s, 10 * s);
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(-24 * s, -32 * s + chug, 48 * s, 24 * s);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-18 * s, -29 * s + chug, 18 * s, 12 * s);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(-28 * s, -13 * s + chug, 10 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(253, 224, 71, 0.78)';
      ctx.beginPath();
      ctx.arc(30 * s, -26 * s + chug, 9 * s, 0, Math.PI * 2);
      ctx.arc(40 * s, -19 * s + chug, 7 * s, 0, Math.PI * 2);
      ctx.fill();
    } else if (cropType === 'sea_buoy') {
      // Floating red/white marine channel buoy on open sea causeway
      const bob = Math.sin(timeSec * 4 + x * 0.05) * 3 * s;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-7 * s, bob);
      ctx.lineTo(0, -22 * s + bob);
      ctx.lineTo(7 * s, bob);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, -23 * s + bob, 3 * s, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Curved Mekong Coconut Palm with feathered fronds & coconut clusters!
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = Math.max(3, 6.5 * s);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(8 * s, -32 * s, 2 * s, -62 * s);
      ctx.stroke();
      ctx.fillStyle = '#65a30d';
      ctx.beginPath();
      ctx.arc(-2 * s, -58 * s, 4 * s, 0, Math.PI * 2);
      ctx.arc(6 * s, -57 * s, 4 * s, 0, Math.PI * 2);
      ctx.fill();
      for (let a = 0; a < 6; a++) {
        const ang = (a / 6) * Math.PI * 2 + Math.sin(timeSec * 2 + x * 0.02) * 0.06;
        ctx.fillStyle = a % 2 === 0 ? '#15803d' : '#16a34a';
        ctx.beginPath();
        ctx.ellipse(2 * s + Math.cos(ang) * 18 * s, -62 * s + Math.sin(ang) * 10 * s, 18 * s, 5.5 * s, ang, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // Live Wikipedia Real-Photo Lookup for Vietnamese Landmarks & Provinces (CORS-enabled & cached!)
  const WIKI_TITLES = {
    ca_mau: 'Mũi_Cà_Mau',
    an_giang: 'Miếu_Bà_Chúa_Xứ_Núi_Sam',
    phu_quoc: 'Phú_Quốc',
    tho_chau: 'Quần_đảo_Thổ_Chu',
    can_tho: 'Chợ_nổi_Cái_Răng',
    vinh_long: 'Cầu_Mỹ_Thuận',
    dong_thap: 'Vườn_quốc_gia_Tràm_Chim',
    tay_ninh: 'Núi_Bà_Đen',
    tp_hcm: 'Landmark_81',
    con_dao: 'Côn_Đảo',
    dong_nai: 'Vườn_quốc_gia_Cát_Tiên',
    lam_dong: 'Đà_Lạt',
    khanh_hoa: 'Tháp_Bà_Po_Nagar',
    truong_sa: 'Quần_đảo_Trường_Sa',
    dak_lak: 'Thác_Dray_Nur',
    gia_lai: 'Biển_Hồ_(Pleiku)',
    quang_ngai: 'Lý_Sơn',
    ly_son: 'Lý_Sơn',
    da_nang: 'Cầu_Vàng_(Đà_Nẵng)',
    hoang_sa: 'Quần_đảo_Hoàng_Sa',
    hue: 'Ngọ_Môn',
    quang_tri: 'Vườn_quốc_gia_Phong_Nha_-_Kẻ_Bàng',
    ha_tinh: 'Ngã_ba_Đồng_Lộc',
    nghe_an: 'Khu_di_tích_lịch_sử_Kim_Liên',
    thanh_hoa: 'Thành_nhà_Hồ',
    ninh_binh: 'Quần_thể_danh_thắng_Tràng_An',
    hung_yen: 'Chùa_Keo_(Thái_Bình)',
    hai_phong: 'Quần_đảo_Cát_Bà',
    quang_ninh: 'Vịnh_Hạ_Long',
    bac_ninh: 'Đền_Đô',
    ha_noi: 'Tháp_Rùa',
    phu_tho: 'Đền_Hùng',
    thai_nguyen: 'Hồ_Ba_Bể',
    lang_son: 'Ải_Chi_Lăng',
    cao_bang: 'Thác_Bản_Giốc',
    tuyen_quang: 'Cột_cờ_Lũng_Cú',
    lao_cai: 'Fansipan',
    son_la: 'Cao_nguyên_Mộc_Châu',
    dien_bien: 'Chiến_dịch_Điện_Biên_Phủ',
    lai_chau: 'Đèo_Ô_Quy_Hồ',
  };

  const photoCache = {};
  function resolveWikiKey(seg) {
    if (!seg) return 'ca_mau';
    const sub = (seg.sub || '').toLowerCase();
    if (sub.includes('phú quốc')) return 'phu_quoc';
    if (sub.includes('thổ châu')) return 'tho_chau';
    if (sub.includes('côn đảo')) return 'con_dao';
    if (sub.includes('trường sa')) return 'truong_sa';
    if (sub.includes('lý sơn')) return 'ly_son';
    if (sub.includes('hoàng sa')) return 'hoang_sa';
    return seg.provId || 'ca_mau';
  }

  // Per-Landmark Real Wikipedia Photo Mapping (every single landmark gets its own authentic real photograph!)
  const LANDMARK_WIKI = {
    'Cột mốc Tọa độ Quốc gia Mũi Cà Mau': 'Mũi_Cà_Mau',
    'Rừng Quốc gia U Minh Hạ': 'Vườn_quốc_gia_U_Minh_Hạ',
    'Cánh đồng Điện gió Bạc Liêu': 'Nhà_máy_điện_gió_Bạc_Liêu',
    'Miếu Bà Chúa Xứ Núi Sam': 'Miếu_Bà_Chúa_Xứ_Núi_Sam',
    'Rừng Tràm Trà Sư': 'Rừng_tràm_Trà_Sư',
    'Cánh đồng Thốt Nốt Tà Pạ': 'Hồ_Tà_Pạ',
    'Vịnh Thái Lan — Đường biển ra Đảo Ngọc': 'Vịnh_Thái_Lan',
    'Di tích Lịch sử Nhà tù Phú Quốc': 'Nhà_tù_Phú_Quốc',
    'Cáp treo Hòn Thơm vượt biển': 'Cáp_treo_Hòn_Thơm',
    'Cầu Hôn (Kiss Bridge) — Thị trấn Hoàng Hôn': 'Phú_Quốc',
    'Dinh Cậu Phú Quốc': 'Dinh_Cậu',
    'Cột cờ Chủ quyền Đảo Thổ Châu': 'Quần_đảo_Thổ_Chu',
    'Đền Thổ Châu & Bãi Ngự': 'Quần_đảo_Thổ_Chu',
    'Chùa Hang — Núi Sam': 'Chùa_Hang_(An_Giang)',
    'Tượng Phật Di Lặc Núi Cấm': 'Núi_Cấm',
    'Làng bè Châu Đốc': 'Châu_Đốc',
    'Chợ nổi Cái Răng': 'Chợ_nổi_Cái_Răng',
    'Cầu Cần Thơ bắc qua sông Hậu': 'Cầu_Cần_Thơ',
    'Bến Ninh Kiều': 'Bến_Ninh_Kiều',
    'Chùa Dơi Sóc Trăng': 'Chùa_Dơi',
    'Cầu Mỹ Thuận — Sông Tiền': 'Cầu_Mỹ_Thuận',
    'Làng nghề Gốm Đỏ Mang Thít & Chùa Âng': 'Chùa_Âng',
    'Khu di tích Xẻo Quýt & Đầm Sen Tháp Mười': 'Khu_di_tích_Xẻo_Quýt',
    'Làng Hoa Sa Đéc & Chùa Vĩnh Tràng': 'Chùa_Vĩnh_Tràng',
    'Núi Bà Đen — Nóc nhà Nam Bộ': 'Núi_Bà_Đen',
    'Tòa Thánh Tây Ninh': 'Tòa_Thánh_Tây_Ninh',
    'Chợ Bến Thành': 'Chợ_Bến_Thành',
    'Dinh Độc Lập — Di tích Quốc gia đặc biệt': 'Dinh_Độc_Lập',
    'Nhà thờ Đức Bà Sài Gòn': 'Nhà_thờ_Đức_Bà_Sài_Gòn',
    'Tòa nhà Landmark 81': 'Landmark_81',
    'Tượng Chúa Kitô Vũng Tàu': 'Tượng_Chúa_Kitô_Vua_(Vũng_Tàu)',
    'Di tích Lịch sử Nhà tù Côn Đảo': 'Nhà_tù_Côn_Đảo',
    'Nghĩa trang Hàng Dương': 'Nghĩa_trang_Hàng_Dương',
    'Bãi Đầm Trầu Côn Đảo': 'Côn_Đảo',
    'Vườn Quốc gia Nam Cát Tiên': 'Vườn_quốc_gia_Cát_Tiên',
    'Đồi cát bay Mũi Né': 'Mũi_Né',
    'Tháp Chăm Po Sah Inư': 'Tháp_Po_Sah_Inư',
    'Quảng trường Lâm Viên — Nụ Hoa Atisô Đà Lạt': 'Đà_Lạt',
    'Hồ Xuân Hương Đà Lạt': 'Hồ_Xuân_Hương_(Đà_Lạt)',
    'Tháp Bà Po Nagar Nha Trang': 'Tháp_Bà_Po_Nagar',
    'Tháp Po Klong Garai Ninh Thuận': 'Tháp_Po_Klong_Garai',
    'Cáp treo Vinpearl Vịnh Nha Trang': 'Vịnh_Nha_Trang',
    'Cột mốc Chủ quyền Quần đảo Trường Sa': 'Quần_đảo_Trường_Sa',
    'Ngọn Hải đăng Đảo Song Tử Tây — Trường Sa': 'Đảo_Song_Tử_Tây',
    'Chùa Trường Sa Lớn & Cây Bàng Vuông': 'Đảo_Trường_Sa',
    'Thác Dray Nur & Bảo tàng Thế giới Cà phê': 'Thác_Dray_Nur',
    'Tháp Nghinh Phong & Gành Đá Đĩa': 'Gành_Đá_Đĩa',
    'Biển Hồ T\'Nưng — Đôi mắt Pleiku': 'Biển_Hồ_(Pleiku)',
    'Tháp Đôi Quy Nhơn & Eo Gió Kỳ Co': 'Tháp_Đôi',
    'Núi Thiên Ấn & Nhà thờ Gỗ Kon Tum': 'Nhà_thờ_chính_tòa_Kon_Tum',
    'Cổng Tò Vò — Kỳ quan đá núi lửa Lý Sơn': 'Lý_Sơn',
    'Cột cờ Tổ quốc đỉnh Thới Lơi & Tượng đài Hải đội Hoàng Sa': 'Hải_đội_Hoàng_Sa',
    'Chùa Cầu Phố cổ Hội An': 'Chùa_Cầu',
    'Thánh địa Mỹ Sơn': 'Thánh_địa_Mỹ_Sơn',
    'Cầu Vàng Bà Nà Hills (Bàn tay khổng lồ)': 'Cầu_Vàng_(Đà_Nẵng)',
    'Cầu Rồng Đà Nẵng phun lửa': 'Cầu_Rồng',
    'Bia Chủ quyền Quần đảo Hoàng Sa': 'Quần_đảo_Hoàng_Sa',
    'Hải đăng Đảo Hoàng Sa & Nhà trưng bày Hoàng Sa': 'Đảo_Hoàng_Sa',
    'Ngọ Môn — Đại Nội Kinh thành Huế': 'Ngọ_Môn',
    'Chùa Thiên Mụ bên dòng Sông Hương': 'Chùa_Thiên_Mụ',
    'Thành cổ Quảng Trị': 'Thành_cổ_Quảng_Trị',
    'Cầu Hiền Lương — Sông Bến Hải': 'Cầu_Hiền_Lương',
    'Động Phong Nha – Sơn Đoòng': 'Hang_Sơn_Đoòng',
    'Ngã ba Đồng Lộc — Di tích Lịch sử Anh hùng': 'Ngã_ba_Đồng_Lộc',
    'Chùa Hương Tích — Hoan Châu đệ nhất danh lam': 'Chùa_Hương_Tích_(Hà_Tĩnh)',
    'Khu di tích Kim Liên — Làng Sen quê Bác': 'Khu_di_tích_lịch_sử_Kim_Liên',
    'Đảo chè Thanh Chương & Biển Cửa Lò': 'Cửa_Lò',
    'Thành Nhà Hồ — Di sản Văn hóa Thế giới': 'Thành_nhà_Hồ',
    'Cầu Hàm Rồng & Biển Sầm Sơn': 'Cầu_Hàm_Rồng',
    'Quần thể Danh thắng Tràng An': 'Quần_thể_danh_thắng_Tràng_An',
    'Chùa Bái Đính Ninh Bình': 'Chùa_Bái_Đính',
    'Cố đô Hoa Lư': 'Cố_đô_Hoa_Lư',
    'Chùa Keo Thái Bình & Văn Miếu Xích Đằng': 'Chùa_Keo_(Thái_Bình)',
    'Nhà hát Lớn Hải Phòng & Côn Sơn – Kiếp Bạc': 'Nhà_hát_lớn_Hải_Phòng',
    'Cầu Tân Vũ – Lạch Huyện & Vịnh Lan Hạ Cát Bà': 'Quần_đảo_Cát_Bà',
    'Vịnh Hạ Long — Hòn Trống Mái': 'Vịnh_Hạ_Long',
    'Cầu Bãi Cháy': 'Cầu_Bãi_Cháy',
    'Chùa Đồng Yên Tử': 'Khu_di_tích_và_danh_thắng_Yên_Tử',
    'Đền Đô & Chùa Vĩnh Nghiêm (Tây Yên Tử)': 'Đền_Đô',
    'Hồ Hoàn Kiếm — Tháp Rùa': 'Tháp_Rùa',
    'Lăng Chủ tịch Hồ Chí Minh': 'Lăng_Chủ_tịch_Hồ_Chí_Minh',
    'Chùa Một Cột': 'Chùa_Một_Cột',
    'Văn Miếu Quốc Tử Giám': 'Văn_Miếu_–_Quốc_Tử_Giám',
    'Cầu Long Biên': 'Cầu_Long_Biên',
    'Khu di tích Lịch sử Đền Hùng': 'Đền_Hùng',
    'Đập Thủy điện Hòa Bình & Đỉnh Tam Đảo': 'Thủy_điện_Hòa_Bình',
    'Đồi chè Tân Cương & Vườn Quốc gia Ba Bể': 'Hồ_Ba_Bể',
    'Ải Chi Lăng & Thành Nhà Mạc': 'Ải_Chi_Lăng',
    'Khu di tích Quốc gia đặc biệt Pác Bó': 'Pác_Bó',
    'Thác Bản Giốc hùng vĩ': 'Thác_Bản_Giốc',
    'Cây Đa Tân Trào — Thủ đô Khu giải phóng': 'Tân_Trào',
    'Đèo Mã Pí Lèng & Sông Nho Quế': 'Đèo_Mã_Pí_Lèng',
    'Cột cờ Lũng Cú — Điểm Cực Bắc Tổ quốc': 'Cột_cờ_Lũng_Cú',
    'Ruộng bậc thang Mù Cang Chải': 'Mù_Cang_Chải',
    'Đỉnh Fansipan 3.143m — Nóc nhà Đông Dương': 'Fansipan',
    'Đồi chè Mộc Châu & Di tích Nhà tù Sơn La': 'Nhà_tù_Sơn_La',
    'Đồi A1 & Tượng đài Chiến thắng Điện Biên Phủ': 'Đồi_A1',
    'Hầm Đờ Cát & Cánh đồng Mường Thanh': 'Hầm_Đờ_Cát',
    'Đỉnh Đèo Ô Quy Hồ — Tứ đại đỉnh đèo Việt Nam': 'Đèo_Ô_Quy_Hồ',
    'Cầu kính Rồng Mây Lai Châu': 'Lai_Châu',
  };

  function fetchLandmarkPhoto(seg, onUrl, landmarkName = '') {
    const cacheKey = landmarkName || resolveWikiKey(seg);
    if (photoCache[cacheKey] !== undefined) {
      onUrl(photoCache[cacheKey]);
      return;
    }
    if (typeof fetch !== 'function') return;
    const wikiTitle = (landmarkName && LANDMARK_WIKI[landmarkName])
      ? LANDMARK_WIKI[landmarkName]
      : (WIKI_TITLES[resolveWikiKey(seg)] || 'Việt_Nam');

    const fallbackSearch = () => {
      const q = (landmarkName || (seg && seg.provName) || 'Việt Nam').split('—')[0].split('&')[0].trim();
      fetch(`https://vi.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=3&prop=pageimages&pithumbsize=320&format=json&origin=*`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          const pages = d && d.query && d.query.pages ? Object.values(d.query.pages) : [];
          const hit = pages.find((p) => p.thumbnail && p.thumbnail.source);
          const url = hit ? hit.thumbnail.source : null;
          photoCache[cacheKey] = url;
          onUrl(url);
        })
        .catch(() => {
          photoCache[cacheKey] = null;
          onUrl(null);
        });
    };

    fetch(`https://vi.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const url = data && data.thumbnail && data.thumbnail.source ? data.thumbnail.source : null;
        if (url) {
          photoCache[cacheKey] = url;
          onUrl(url);
        } else {
          fallbackSearch();
        }
      })
      .catch(fallbackSearch);
  }

  window.GameVietnam = {
    VIETNAM_PROVINCES,
    FLAT_SEGMENTS,
    TOTAL_VIETNAM_DIST,
    getSegmentAtDistance,
    getNextProvinceStartDist,
    drawVietnamLandmark,
    drawVietnamCropProp,
    fetchLandmarkPhoto,
  };
})();
