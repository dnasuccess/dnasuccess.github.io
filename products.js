/* Dữ liệu 9 set quà tiêu biểu — bóc từ catalog gốc, ý nghĩa do DNA SUCCESS biên soạn */
const TIERS = [
  {id:'all',  label:'TẤT CẢ'},
  {id:'tri',  label:'QUÀ TRI ÂN'},
  {id:'dn',   label:'DOANH NGHIỆP'},
  {id:'vip',  label:'ĐẶC BIỆT'}
];

const PRODUCTS = [
  {
    slug:'sac-do', name:'SẮC ĐỎ CHIỀU ĐẦU XUÂN', tier:'tri', page:5,
    tag:'Mở năm mới bằng sắc đỏ hanh thông',
    p1:'480.000', p2:'680.000',
    y:'Sắc đỏ là sắc của sinh khí và may mắn trong văn hoá Việt. Mở đầu một năm bằng màu đỏ là lời chúc mọi việc hanh thông ngay từ ngày đầu tháng Giêng — món quà hợp để gửi tới nhân viên, khách hàng thân thiết và người thân trong nhà.',
    menu:['Mận sấy dẻo muối ớt Golden Grove 160g',
          'Bánh quy hạt điều Petite Delights 208g',
          'Kẹo hương socola Medley vị cam 150g',
          'Hạt điều tẩm vị Tứ Xuyên Orchard Nuts 120g',
          'Hồng trà đen Florish Tea 100g'],
    plus:['Rượu vang Chile San Clemente Cabernet Sauvignon 750ml']
  },
  {
    slug:'mai', name:'MAI', tier:'tri', page:31,
    tag:'Cốt cách thanh cao, tài lộc đầu xuân',
    p1:'580.000', p2:'750.000',
    y:'Hoa mai nở đúng độ giao thừa, là biểu tượng của cốt cách thanh cao và tài lộc phương Nam. Tặng "Mai" là chúc người nhận giữ được phẩm giá và sự bền bỉ giữa mọi đổi thay của một năm mới.',
    menu:['Bánh quy hạt điều Petite Delights 208g',
          'Trà xanh nhài Florish Tea 100g',
          'Hạt điều tẩm vị Tom Yum Orchard Nuts 120g',
          'Hạt điều tẩm vị Phô Mai Trứng Muối Orchard Nuts 120g',
          'Hạnh nhân mật ong Orchard Nuts 150g'],
    plus:['Rượu vang Chile Cantagua Cabernet Sauvignon Valle Central 2023 750ml']
  },
  {
    slug:'khai-hong-duong', name:'KHAI HỒNG DƯƠNG', tier:'dn', page:9,
    tag:'Khai mở vận đỏ năm Đinh Mùi',
    p1:'780.000', p2:'880.000',
    y:'“Khai” là mở, “Hồng” là hồng vận, “Dương” là con giáp Đinh Mùi 2027. Ba chữ ghép lại thành lời chúc khai mở vận đỏ cho cả năm — set quà cân đối, hợp làm quà tặng tập thể cho doanh nghiệp.',
    menu:['Nấm sấy tỏi ớt Golden Grove 80g',
          'Kẹo socola gạo lứt Delicia Sweets 144g',
          'Bánh quy hạt điều Petite Delights 208g',
          'Hạt điều tẩm vị Tứ Xuyên Orchard Nuts 120g',
          'Trà sen Leafory 20 túi lọc',
          'Thanh ngũ cốc gạo lứt Petite Delights 90g'],
    plus:['Rượu vang Chile San Clemente Cabernet Sauvignon 750ml']
  },
  {
    slug:'nhat-hong', name:'NHẬT HỒNG', tier:'dn', page:13,
    tag:'Sự nghiệp lên như vầng dương',
    p1:'850.000', p2:'1.100.000',
    y:'“Nhật Hồng” là vầng mặt trời đỏ buổi bình minh. Món quà mang lời chúc sự nghiệp của người nhận lên cao đều đặn như mặt trời mọc — trang trọng, phù hợp gửi tới cấp quản lý và đối tác.',
    menu:['Rượu vang Pháp Roc La Gravière Bordeaux 2022 750ml',
          'Kẹo socola gạo lứt Delicia Sweets 144g',
          'Trà sen Leafory 20 túi lọc',
          'Hạt điều tẩm vị Tứ Xuyên Orchard Nuts 120g',
          'Mận sấy dẻo muối ớt Golden Grove 160g',
          'Bánh quy socola chips Petite Delights 195g'],
    plus:['Nấm sấy tỏi ớt Golden Grove 80g','Kẹo socola hạnh nhân Delicia Sweets 150g']
  },
  {
    slug:'cam-hong', name:'CẨM HỒNG', tier:'dn', page:36,
    tag:'Gấm thêu hoa, thêm phần vinh hoa',
    p1:'880.000', p2:'1.050.000',
    y:'“Cẩm” là gấm vóc. Người xưa nói “gấm thêu thêm hoa” để chỉ cái đẹp chồng lên cái đẹp. Set quà dành cho mối quan hệ đã tốt và muốn tốt hơn nữa trong năm mới.',
    menu:['Cà phê hoà tan 3in1 The Grand Coffee 160g',
          'Nấm sấy tỏi ớt Golden Grove 80g',
          'Hạt điều tẩm vị Tứ Xuyên Orchard Nuts 120g',
          'Hạnh nhân ngũ cốc phô mai trứng muối Orchard Nuts 150g',
          'Bánh quy socola chips Petite Delights 195g',
          'Trà Ô Long Essiora Tea 20 túi lọc'],
    plus:['Rượu vang Chile Cantagua Cabernet Sauvignon Valle Central 2023 750ml']
  },
  {
    slug:'chu-sa-khanh', name:'CHU SA KHÁNH', tier:'vip', page:17,
    tag:'Sắc đỏ cung đình, trọn điều đại cát',
    p1:'1.180.000', p2:'1.250.000',
    y:'Chu sa là sắc đỏ quý trong hội hoạ cung đình, “Khánh” là điều mừng. Hộp quà mang nguyên vẹn một lời chúc đại cát — lựa chọn an toàn và sang cho tri ân đối tác lớn.',
    menu:['Rượu vang Chile San Clemente Cabernet Sauvignon 750ml',
          'Nấm sấy tỏi ớt Golden Grove 80g',
          'Kẹo socola gạo lứt Delicia Sweets 144g',
          'Bánh quy hạt điều Petite Delights 208g',
          'Hạt điều tẩm vị Tỏi Ớt Orchard Nuts 120g',
          'Trà sen Leafory 20 túi lọc',
          'Thanh ngũ cốc gạo lứt Petite Delights 90g'],
    plus:[]
  },
  {
    slug:'hong-muc', name:'HỒNG MỤC', tier:'vip', page:21,
    tag:'Trên dưới hoà thuận, gia đạo ấm êm',
    p1:'1.350.000', p2:'1.450.000',
    y:'“Mục” trong “hoà mục” là sự thuận hoà trên dưới. Sắc hồng ấm của hộp quà gửi đi mong ước một năm gia đạo êm ấm, nội bộ đồng lòng — rất hợp làm quà Tết cho ban lãnh đạo.',
    menu:['Rượu vang Pháp Roc La Gravière Bordeaux 2022 750ml',
          'Hạt điều tẩm vị Tom Yum Orchard Nuts 120g',
          'Mận sấy dẻo muối ớt Golden Grove 160g',
          'Bánh quy hạt điều Petite Delights 208g',
          'Kẹo hương socola Medley vị chanh leo 150g',
          'Thanh ngũ cốc gạo lứt Petite Delights 90g',
          'Hồng trà đen Florish Tea 100g'],
    plus:[]
  },
  {
    slug:'thap-rua', name:'THÁP RÙA', tier:'vip', page:41,
    tag:'Gửi hồn cốt kinh kỳ tới đối tác',
    p1:'1.500.000', p2:'1.650.000',
    y:'Tháp Rùa là biểu tượng ngàn năm của Hà Nội. Thuộc dòng “Quốc Sắc Giao Duyên”, mỗi hộp mang theo một vùng văn hoá Việt kèm chai vang riêng của vùng đó — món quà kể được một câu chuyện khi trao tay đối tác phương xa.',
    menu:['Rượu vang Côté Mas Syrah Grenache 2025 – Pézenas, Hanoi 750ml',
          'Hạnh nhân ngũ cốc phô mai trứng muối Orchard Nuts 150g',
          'Bánh quy hạt điều Petite Delights 208g',
          'Kẹo hương socola Medley vị chanh leo 150g',
          'Mận sấy dẻo muối ớt Golden Grove 160g',
          'Hồng trà đen Florish Tea 100g',
          'Thanh ngũ cốc gạo lứt Petite Delights 90g',
          'Hạt điều tẩm vị Tom Yum Orchard Nuts 120g'],
    plus:[]
  },
  {
    slug:'hong-long-kim-phung', name:'HỒNG LONG KIM PHỤNG', tier:'vip', page:45,
    tag:'Rồng đỏ phượng vàng, song hỷ lâm môn',
    p1:'1.450.000', p2:'1.800.000',
    y:'Rồng và phượng là cặp biểu tượng cao quý nhất trong văn hoá Á Đông — rồng cho sự nghiệp, phượng cho gia đạo. Phiên bản cao nhất của bộ sưu tập, dành cho những mối quan hệ quan trọng nhất của năm.',
    menu:['Rượu vang Ý Progetti Agricoli Paisanu Rosso 750ml',
          'Cà phê hoà tan 3in1 The Grand Coffee 160g',
          'Nấm sấy tỏi ớt Golden Grove 80g',
          'Hạt điều tẩm vị Tứ Xuyên Orchard Nuts 120g',
          'Hạnh nhân ngũ cốc phô mai trứng muối Orchard Nuts 150g',
          'Bánh quy socola chips Petite Delights 195g',
          'Trà Ô Long Essiora Tea 20 túi lọc'],
    plus:[]
  }
];

/* Ý nghĩa từng món quà bên trong hộp */
const YNGHIA = [
  {ic:'seed',  t:'HẠT ĐIỀU &amp; HẠNH NHÂN', d:'Hạt là thành quả gom góp cả một năm. Đặt hạt vào hộp quà là chúc người nhận một năm đủ đầy, gặt hái xứng công.'},
  {ic:'tea',   t:'TRÀ SHAN TUYẾT CỔ THỤ',   d:'Chén trà đầu năm là lễ nghi tri ân của người Việt. Trà từ cây cổ thụ hàng trăm tuổi ngụ ý mối quan hệ bền lâu, càng để càng quý.'},
  {ic:'wine',  t:'RƯỢU VANG NHẬP KHẨU',      d:'Nâng ly là khoảnh khắc chúc mừng. Vang đỏ mang đúng sắc may mắn của ngày Tết, dành cho bữa sum họp và tiệc tất niên.'},
  {ic:'cookie',t:'BÁNH QUY &amp; SOCOLA',     d:'Vị ngọt mở đầu năm — lời chúc một năm ngọt ngào, và cũng là phần quà cho trẻ nhỏ trong nhà người nhận.'},
  {ic:'sun',   t:'NẤM SẤY &amp; TRÁI CÂY SẤY',d:'Nấm trong văn hoá Á Đông gắn với sức khoẻ và trường thọ. Trái cây sấy giữ lại hương vị quê nhà qua cả mùa đông.'},
  {ic:'wheat', t:'THANH NGŨ CỐC GẠO LỨT',    d:'Hạt gạo là gốc của no ấm. Món này thay lời chúc một năm mùa màng bội thu, cơ nghiệp vững chân.'}
];
