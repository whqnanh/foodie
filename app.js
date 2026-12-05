const FAVORITES_KEY = "foodie_favorites";

const DISHES = [
  {
    "id": 1,
    "name": "Phở Bò Hà Nội",
    "category": "Việt Nam",
    "time": 60,
    "rating": 4.9,
    "image": "images/pho-bo.jpg",
    "description": "Nước dùng trong thanh ngọt từ xương bò, quế hồi và thịt bò thái mỏng.",
    "ingredients": [
      "500g xương ống bò",
      "300g thịt bò nạm hoặc gầu",
      "200g thịt thăn bò tươi (làm bò tái)",
      "300g bánh phở tươi",
      "1 củ hành tây lớn",
      "1 nhánh gừng già (50g)",
      "2 cái hoa hồi",
      "1 thanh quế khô (khoảng 5g)",
      "3 quả thảo quả",
      "1 muỗng cà phê hạt ngò",
      "2 muỗng canh nước mắm ngon",
      "1 muỗng canh đường phèn",
      "1 muỗng cà phê muối hạt",
      "50g hành lá và ngò gai",
      "100g giá đỗ, húng quế, chanh và ớt tươi ăn kèm"
    ],
    "steps": [
      "Rửa sạch xương ống bò với muối hạt, chần qua nước sôi 5 phút rồi xả lại nước lạnh để loại bỏ tạp chất và mùi hôi.",
      "Nướng thơm hành tây nguyên củ và gừng già trên lửa trực tiếp đến khi vỏ hơi cháy xém, sau đó cạo sạch phần vỏ đen của gừng.",
      "Rang sơ hoa hồi, quế, thảo quả (đập dập) và hạt ngò trên chảo khô cho dậy mùi thơm rồi bọc vào túi vải lọc.",
      "Hầm xương bò cùng 2.5 lít nước, túi gia vị và hành gừng nướng trong 45–60 phút ở lửa nhỏ, thường xuyên hớt bọt để nước dùng trong.",
      "Cho thịt nạm vào luộc chung khoảng 25 phút đến khi chín mềm, vớt ra ngâm nước nguội cho khỏi thâm rồi thái lát mỏng.",
      "Nêm nước dùng với nước mắm, đường phèn và muối cho vừa vị thanh ngọt tự nhiên.",
      "Chần nhanh bánh phở qua nước sôi cho nóng mềm, xếp vào tô cùng thịt bò nạm, thịt bò tái thái mỏng, hành lá chẻ và ngò gai.",
      "Chan ngập nước dùng đang sôi sùng sục lên trên để làm chín tái lát bò tươi, dùng nóng kèm giá đỗ, húng quế, chanh và ớt."
    ]
  },
  {
    "id": 2,
    "name": "Cơm Tấm Sườn Bì Chả",
    "category": "Việt Nam",
    "time": 40,
    "rating": 4.8,
    "image": "images/com-tam.jpg",
    "description": "Sườn cốt lết nướng mật ong thơm lừng ăn cùng cơm tấm và nước mắm chua ngọt.",
    "ingredients": [
      "300g gạo tấm thơm",
      "2 miếng sườn cốt lết heo (350g)",
      "100g bì heo thái sợi trộn thính",
      "150g thịt nạc heo xay",
      "2 quả trứng gà",
      "20g bún tàu (miến) và 3 tai nấm mèo",
      "2 muỗng canh nước mắm ngon",
      "1.5 muỗng canh mật ong",
      "1 muỗng canh dầu hào",
      "1 muỗng canh tỏi băm và hành tím băm",
      "1/2 muỗng cà phê tiêu xay",
      "3 nhánh hành lá và 2 muỗng canh dầu ăn (làm mỡ hành)",
      "Đồ chua cà rốt củ cải trắng, dưa leo và cà chua ăn kèm",
      "3 muỗng canh nước mắm pha tỏi ớt chua ngọt"
    ],
    "steps": [
      "Vo nhẹ gạo tấm rồi nấu chín với lượng nước vừa phải (tỉ lệ 1:1.1) để hạt cơm tơi ráo, không bị nhão.",
      "Dùng búa đập nhẹ miếng sườn cốt lết, khứa vài đường ở viền mỡ để khi nướng không bị cong.",
      "Ướp sườn với 1 muỗng nước mắm, mật ong, dầu hào, tỏi hành băm và tiêu ít nhất 20 phút cho thấm đều.",
      "Trộn thịt xay với bún tàu cắt nhỏ, nấm mèo băm, 1 quả trứng và 1 lòng trắng trứng (giữ lại 1 lòng đỏ), nêm nước mắm và tiêu.",
      "Cho hỗn hợp chả vào khuôn hấp cách thủy 20 phút; đánh tan lòng đỏ còn lại quét lên mặt chả rồi hấp mở nắp thêm 3 phút cho vàng bóng.",
      "Nướng sườn trên than hoa hoặc nồi chiên không dầu ở 190°C trong 15 phút, trở mặt và phết thêm nước ướp để sườn mềm mọng.",
      "Đun sôi 2 muỗng dầu ăn rồi rưới vào chén hành lá thái nhỏ có xíu muối để làm mỡ hành.",
      "Xới cơm tấm ra đĩa, xếp sườn nướng, bì thính, chả trứng cắt miếng, đồ chua, dưa leo, cà chua; rưới mỡ hành và dùng kèm nước mắm chua ngọt."
    ]
  },
  {
    "id": 3,
    "name": "Bánh Mì Thịt Nướng",
    "category": "Việt Nam",
    "time": 25,
    "rating": 4.7,
    "image": "images/banh-mi.jpg",
    "description": "Vỏ bánh mì giòn rụm kẹp thịt nướng xiên, pate béo ngậy và đồ chua.",
    "ingredients": [
      "2 ổ bánh mì Việt Nam vỏ giòn",
      "250g thịt nạc vai hoặc ba rọi heo thái lát mỏng",
      "50g pate gan béo",
      "2 muỗng canh sốt bơ trứng (mayonnaise)",
      "1 muỗng canh sả băm",
      "1 muỗng canh tỏi băm",
      "1 muỗng canh mật ong",
      "1 muỗng canh nước tương",
      "1 muỗng cà phê dầu hào",
      "1/2 muỗng cà phê ngũ vị hương",
      "50g đồ chua cà rốt củ cải",
      "1/2 quả dưa leo thái lát dài, ngò rí và ớt tươi"
    ],
    "steps": [
      "Ướp thịt heo với sả băm, tỏi băm, mật ong, nước tương, dầu hào và ngũ vị hương trong 15 phút.",
      "Nướng thịt trên vỉ hoặc áp chảo lửa vừa đến khi hai mặt xém cạnh, dậy mùi thơm và chín đều.",
      "Làm nóng lại ổ bánh mì trong lò nướng hoặc chảo khô khoảng 2 phút để lớp vỏ đạt độ giòn rụm.",
      "Rạch dọc thân bánh mì, phết đều một lớp bơ trứng mayonnaise và pate gan vào hai mặt ruột bánh.",
      "Xếp thịt nướng nóng hổi vào giữa, thêm dưa leo, đồ chua vắt ráo nước, ngò rí và vài lát ớt.",
      "Rưới thêm chút nước tương hoặc xốt thịt nướng, kẹp nhẹ và thưởng thức ngay."
    ]
  },
  {
    "id": 4,
    "name": "Gỏi Cuốn Tôm Thịt",
    "category": "Việt Nam",
    "time": 20,
    "rating": 4.6,
    "image": "images/goi-cuon.jpg",
    "description": "Món cuốn thanh mát với tôm tươi, thịt ba chỉ, bún và rau sống.",
    "ingredients": [
      "12 lá bánh tráng mỏng dẻo",
      "200g tôm sú tươi",
      "200g thịt ba rọi heo",
      "150g bún tươi sợi nhỏ",
      "100g xà lách",
      "50g rau thơm (húng quế, diếp cá)",
      "1 bó nhỏ lá hẹ",
      "2 muỗng canh tương đen (hoặc bơ đậu phộng)",
      "1 muỗng canh tỏi băm",
      "2 muỗng canh đậu phộng rang giã dập và ớt băm"
    ],
    "steps": [
      "Luộc chín thịt ba rọi với chút muối và hành tím, vớt ra ngâm nước đá 5 phút rồi thái lát mỏng vừa ăn.",
      "Luộc tôm trong nước sôi 3 phút đến khi chuyển đỏ au, bóc vỏ, rút chỉ đen và chẻ đôi theo chiều dọc.",
      "Nhặt sạch xà lách, rau thơm, lá hẹ rồi rửa kỹ và để thật ráo nước.",
      "Làm nước chấm tương đậu: phi thơm tỏi băm, cho tương đen, chút bơ đậu phộng, nước lọc và đường vào khuấy sệt trên lửa nhỏ.",
      "Thấm ướt nhẹ bánh tráng, xếp xà lách, rau thơm, bún, thịt luộc lên trước, đặt tôm và nhánh hẹ ló ra ngoài để cuốn đẹp mắt.",
      "Cuốn chặt tay theo hình trụ tròn và chấm cùng tương đậu rắc đậu phộng rang, ớt băm."
    ]
  },
  {
    "id": 5,
    "name": "Bún Chả Hà Nội",
    "category": "Việt Nam",
    "time": 35,
    "rating": 4.9,
    "image": "images/bun-cha.jpg",
    "description": "Chả băm và ba chỉ nướng than hòa quyện trong bát nước chấm đu đủ giòn.",
    "ingredients": [
      "300g thịt ba rọi heo thái lát mỏng",
      "250g thịt nạc vai heo xay (làm chả viên)",
      "300g bún tươi",
      "100g đu đủ xanh thái lát mỏng",
      "50g cà rốt thái lát mỏng",
      "2 muỗng canh hành tím băm",
      "1 muỗng canh tỏi băm",
      "2 muỗng canh nước màu đường",
      "4 muỗng canh nước mắm ngon",
      "3 muỗng canh đường cát",
      "2 muỗng canh giấm gạo",
      "1 muỗng canh dầu hào và 1/2 muỗng cà phê tiêu xay",
      "Rau sống ăn kèm (xà lách, kinh giới, tía tô, húng lủi)"
    ],
    "steps": [
      "Ướp thịt ba rọi và thịt xay với hành tím, tỏi, 1 muỗng nước mắm, 1 muỗng đường, dầu hào, tiêu và nước màu trong 20 phút.",
      "Nặn phần thịt xay thành từng viên tròn dẹt vừa ăn.",
      "Ngâm đu đủ xanh và cà rốt thái lát mỏng với muối loãng 10 phút, rửa sạch rồi bóp cùng chút giấm, đường cho giòn ngọt.",
      "Nướng thịt ba rọi và chả viên trên than hoa (hoặc nồi chiên không dầu 195°C trong 12–15 phút) đến khi xém vàng thơm lừng.",
      "Pha nước chấm bún chả: hòa tan 3 muỗng nước mắm, 2 muỗng đường, 2 muỗng giấm và 120ml nước ấm, thêm tỏi ớt băm.",
      "Cho thịt và chả nướng nóng hổi vào bát nước chấm ấm cùng đồ chua đu đủ cà rốt.",
      "Bày bún tươi và đĩa rau sống ra riêng, gắp bún chấm ngập bát nước mắm thịt nướng để thưởng thức."
    ]
  },
  {
    "id": 6,
    "name": "Bánh Flan Caramen",
    "category": "Tráng miệng",
    "time": 45,
    "rating": 4.7,
    "image": "images/banh-flan.jpg",
    "description": "Bánh flan mềm mịn tan ngay trong miệng cùng lớp caramen đắng nhẹ.",
    "ingredients": [
      "4 quả trứng gà tươi",
      "2 lòng đỏ trứng gà (giúp bánh béo mịn)",
      "500ml sữa tươi không đường",
      "100ml kem tươi whipping cream",
      "100g đường cát trắng",
      "1 muỗng cà phê tinh chất vani",
      "30ml nước lọc",
      "Vài giọt nước cốt chanh"
    ],
    "steps": [
      "Cho 60g đường và 30ml nước lọc vào nồi nhỏ, đun lửa vừa không khuấy đến khi chuyển màu cánh gián thì nhỏ vài giọt cốt chanh, tắt bếp và rót nhanh vào đáy các khuôn.",
      "Đánh nhẹ 4 quả trứng gà, 2 lòng đỏ với 40g đường còn lại theo một chiều cho tan đều, tránh tạo nhiều bọt khí.",
      "Đun sữa tươi và whipping cream đến khoảng 60°C (bốc hơi nhẹ, không sôi), cho vani vào khuấy đều rồi rót từ từ vào tô trứng.",
      "Lọc hỗn hợp trứng sữa qua rây mịn 2 lần để loại bỏ lợn cợn, sau đó rót nhẹ tay vào từng khuôn caramen.",
      "Đậy kín mặt khuôn bằng giấy bạc hoặc nắp, xếp vào xửng hấp cách thủy ở lửa nhỏ liu riu trong 30–35 phút (hé nắp 5 phút/lần để tránh đọng nước).",
      "Lấy bánh ra để nguội hoàn toàn rồi làm lạnh trong ngăn mát ít nhất 2 giờ, úp ngược ra đĩa trước khi dùng."
    ]
  },
  {
    "id": 7,
    "name": "Trà Đào Cam Sả",
    "category": "Đồ uống",
    "time": 15,
    "rating": 4.8,
    "image": "images/tra-dao.jpg",
    "description": "Thức uống giải nhiệt thơm dịu mùi sả, chua ngọt hài hòa từ cam và đào.",
    "ingredients": [
      "2 gói trà đen túi lọc (hoặc 10g trà đen lá)",
      "250ml nước sôi",
      "4 miếng đào ngâm giòn",
      "40ml nước siro đào ngâm",
      "1/2 quả cam vàng tươi",
      "2 cây sả tươi đập dập cắt khúc",
      "20ml nước đường hoặc mật ong",
      "Đá viên sạch"
    ],
    "steps": [
      "Đun sôi 250ml nước với sả đập dập khoảng 3 phút cho tinh dầu sả tiết ra thơm ngát.",
      "Dùng nước sả nóng hãm 2 gói trà đen trong 5 phút rồi vớt bỏ xác trà, để nước trà nguội bớt.",
      "Vắt lấy nước cốt 1/2 quả cam vàng (khoảng 30ml), cắt thêm 2 lát cam mỏng để trang trí.",
      "Cho nước trà sả, nước cốt cam, 40ml siro đào và 20ml nước đường vào bình lắc cùng vài viên đá.",
      "Lắc đều tay khoảng 10 giây để hỗn hợp hòa quyện và tạo lớp bọt mịn nhẹ.",
      "Rót trà ra ly đầy đá, xếp đào ngâm thái lát, vài lát cam tươi và cọng sả lên trên."
    ]
  },
  {
    "id": 8,
    "name": "Salad Ức Gà Sốt Mè Rang",
    "category": "Ý & Âu",
    "time": 20,
    "rating": 4.5,
    "image": "images/salad-ga.jpg",
    "description": "Món salad ít calo giàu đạm với ức gà áp chảo mềm mọng.",
    "ingredients": [
      "200g ức gà phi lê tươi",
      "100g xà lách romaine hoặc xà lách mỡ",
      "50g cải mầm",
      "8 quả cà chua bi",
      "1/2 quả dưa leo",
      "1/2 củ hành tây tím",
      "3 muỗng canh sốt mè rang",
      "1 muỗng canh dầu ô liu",
      "1/2 muỗng cà phê muối",
      "1/2 muỗng cà phê tiêu đen xay",
      "1/2 muỗng cà phê bột tỏi"
    ],
    "steps": [
      "Rửa sạch ức gà, thấm khô rồi ướp đều với muối, tiêu, bột tỏi và 1 muỗng dầu ô liu trong 10 phút.",
      "Áp chảo ức gà trên lửa vừa khoảng 4–5 phút mỗi mặt đến khi vàng ruộm bên ngoài và chín mọng bên trong, để nghỉ 3 phút rồi thái lát xéo.",
      "Rửa sạch xà lách, cải mầm, cà chua bi, dưa leo và hành tây tím; ngâm nước đá 5 phút cho giòn rồi vẩy thật ráo.",
      "Cắt đôi cà chua bi, thái lát mỏng dưa leo và hành tây tím.",
      "Xếp rau xanh, cà chua, dưa leo vào đĩa sâu lòng, đặt các lát ức gà áp chảo lên trên.",
      "Rưới đều sốt mè rang lên mặt salad, rắc thêm chút mè rang và trộn đều ngay trước khi thưởng thức."
    ]
  },
  {
    "id": 9,
    "name": "Sushi Cá Hồi",
    "category": "Nhật Bản",
    "time": 30,
    "rating": 4.9,
    "image": "images/sushi.jpg",
    "description": "Cơm dẻo trộn giấm thanh nhẹ kết hợp lát cá hồi tươi béo ngậy.",
    "ingredients": [
      "200g cá hồi tươi chuẩn ăn sống (sashimi grade)",
      "250g gạo Nhật hạt tròn",
      "3 muỗng canh giấm gạo Nhật",
      "1.5 muỗng canh đường cát",
      "1/2 muỗng cà phê muối",
      "1 lá rong biển nori (tùy chọn)",
      "Nước tương Nhật (shoyu)",
      "Mù tạt xanh (wasabi)",
      "Gừng hồng ngâm chua (gari) ăn kèm"
    ],
    "steps": [
      "Vo nhẹ gạo Nhật cho sạch bụi cám, ngâm 15 phút rồi nấu chín với tỉ lệ nước 1:1.1 cho hạt cơm dẻo bóng.",
      "Đun nhẹ giấm gạo, đường và muối cho tan hết (không đun sôi), rưới đều vào cơm nóng và trộn nhẹ bằng muôi gỗ theo đường cắt.",
      "Quạt nhẹ cho cơm nguội về nhiệt độ cơ thể để hạt cơm bóng và kết dính tốt.",
      "Dùng dao sắc thái cá hồi thành từng lát mỏng dài khoảng 6–7cm theo thớ ngang.",
      "Thấm ướt tay bằng nước pha giấm, nắm từng viên cơm vừa ăn, phết một chút wasabi lên mặt cơm rồi đặt lát cá hồi phủ kín.",
      "Ấn nhẹ để cá dính chặt vào cơm, bày ra đĩa gỗ và thưởng thức cùng nước tương Nhật, wasabi và gừng hồng."
    ]
  },
  {
    "id": 10,
    "name": "Mì Ramen Tonkotsu",
    "category": "Nhật Bản",
    "time": 60,
    "rating": 4.8,
    "image": "images/ramen.jpg",
    "description": "Nước dùng xương hầm đậm đà ăn kèm thịt xá xíu mềm và trứng lòng đào.",
    "ingredients": [
      "500g xương ống heo",
      "200g thịt ba rọi heo (làm xá xíu)",
      "2 vắt mì ramen tươi",
      "2 quả trứng gà",
      "3 muỗng canh nước tương Nhật",
      "2 muỗng canh rượu mirin",
      "1 muỗng canh rượu sake (hoặc rượu nấu ăn)",
      "100ml sữa đậu nành không đường (giúp nước dùng nhanh béo trắng)",
      "1 củ hành tây",
      "3 tép tỏi và 1 nhánh gừng nhỏ",
      "1 muỗng canh đường",
      "Hành lá thái nhỏ, rong biển khô, măng chua menma và mè rang"
    ],
    "steps": [
      "Chần xương ống heo qua nước sôi 5 phút cho sạch bọt bẩn, rửa lại rồi hầm với hành tây, gừng, tỏi trong 45 phút (hoặc 25 phút bằng nồi áp suất).",
      "Cuộn tròn thịt ba rọi buộc chỉ, áp chảo vàng các mặt rồi om trong nước tương, mirin, sake và đường 25 phút đến khi mềm thấm; để nguội và thái khoanh.",
      "Luộc trứng đúng 6 phút 30 giây rồi ngâm ngay vào nước đá, bóc vỏ và ngâm trong nước xốt kho thịt ít nhất 30 phút.",
      "Lọc lấy nước hầm xương trắng đục, pha thêm sữa đậu nành và nêm nước tương, muối vừa ăn rồi đun nóng lại.",
      "Luộc mì ramen trong nước sôi 2–3 phút cho sợi mì chín dai, vớt ra rây cho ráo nước và đặt vào tô.",
      "Chan nước dùng nóng hổi lên mì, xếp thịt xá xíu, trứng lòng đào cắt đôi, hành lá, rong biển, măng chua và rắc mè rang lên trên."
    ]
  },
  {
    "id": 11,
    "name": "Pizza Margherita",
    "category": "Ý & Âu",
    "time": 35,
    "rating": 4.8,
    "image": "images/pizza.jpg",
    "description": "Đế bánh giòn xốp phủ sốt cà chua tươi, phô mai mozzarella và lá húng quế.",
    "ingredients": [
      "250g bột mì số 13 (bột làm bánh mì)",
      "150ml nước ấm",
      "5g men nở khô instant",
      "1 muỗng canh dầu ô liu nguyên chất",
      "1/2 muỗng cà phê muối",
      "150g sốt cà chua nghiền (passata)",
      "150g phô mai Mozzarella tươi",
      "10 lá húng quế Ý tươi (sweet basil)",
      "1 tép tỏi băm",
      "1/2 muỗng cà phê lá oregano khô"
    ],
    "steps": [
      "Hòa tan men nở với nước ấm, trộn cùng bột mì, muối và dầu ô liu, nhồi khoảng 8–10 phút thành khối bột dẻo mịn rồi ủ 20 phút cho nở.",
      "Phi thơm tỏi với dầu ô liu, cho cà chua nghiền, chút muối và lá oregano vào đun sệt 5 phút làm sốt nền.",
      "Làm nóng trước lò nướng ở nhiệt độ cao nhất (230–250°C) cùng khay nướng bên trong.",
      "Cán mỏng khối bột thành hình tròn đường kính khoảng 28cm, viền ngoài hơi dày hơn phần giữa.",
      "Phết đều sốt cà chua lên mặt đế bánh (chừa viền 1.5cm), rải đều phô mai Mozzarella xé miếng và vài giọt dầu ô liu.",
      "Nướng bánh 10–12 phút đến khi viền bánh phồng vàng giòn và phô mai chảy xém nhẹ, rắc lá húng quế tươi lên trước khi cắt miếng."
    ]
  },
  {
    "id": 12,
    "name": "Tiramisu Ý",
    "category": "Tráng miệng",
    "time": 30,
    "rating": 4.9,
    "image": "images/tiramisu.jpg",
    "description": "Lớp kem mascarpone béo mịn xen kẽ bánh quy thấm cà phê espresso.",
    "ingredients": [
      "250g phô mai Mascarpone",
      "3 lòng đỏ trứng gà tươi",
      "60g đường cát trắng",
      "200ml kem tươi whipping cream lạnh",
      "1 gói bánh quy sâm-panh (Ladyfingers)",
      "150ml cà phê Espresso đậm đặc (để nguội)",
      "2 muỗng canh rượu Rum (tùy chọn)",
      "2 muỗng canh bột cacao nguyên chất không đường"
    ],
    "steps": [
      "Đánh cách thủy 3 lòng đỏ trứng với 60g đường trên nồi nước sôi nhẹ khoảng 5 phút đến khi hỗn hợp bông mịn, chuyển màu vàng nhạt rồi để nguội.",
      "Đánh mềm phô mai Mascarpone ở nhiệt độ phòng, sau đó trộn nhẹ nhàng vào hỗn hợp lòng đỏ trứng cho hòa quyện.",
      "Ở một tô khác, đánh bông kem whipping cream đến khi tạo chóp mềm rồi trộn (fold) nhẹ tay vào hỗn hợp Mascarpone.",
      "Pha cà phê Espresso nguội với rượu Rum; nhúng nhanh từng chiếc bánh Ladyfingers (mỗi mặt 1 giây) để bánh thấm ẩm mà không bị nhũn.",
      "Xếp một lớp bánh quy xuống đáy khuôn, phủ lên một lớp kem Mascarpone dày rồi lặp lại thêm một lớp nữa.",
      "Đậy kín và làm lạnh tối thiểu 4 giờ (hoặc qua đêm), rây đều bột cacao nguyên chất lên bề mặt ngay trước khi thưởng thức."
    ]
  },
  {
    "id": 13,
    "name": "Matcha Latte Đá",
    "category": "Đồ uống",
    "time": 5,
    "rating": 4.7,
    "image": "images/matcha.jpg",
    "description": "Vị trà xanh Nhật Bản thanh mát hòa quyện cùng sữa tươi béo dịu.",
    "ingredients": [
      "5g bột trà xanh Matcha Nhật Bản",
      "40ml nước nóng (75–80°C)",
      "180ml sữa tươi thanh trùng không đường",
      "15ml siro đường hoặc sữa đặc",
      "Đá viên sạch"
    ],
    "steps": [
      "Rây 5g bột matcha vào chén để bột tơi mịn, không bị vón cục.",
      "Rót 40ml nước nóng (khoảng 80°C, không dùng nước sôi 100°C làm cháy trà) vào chén matcha.",
      "Dùng chổi tre Chasen hoặc máy đánh bọt khuấy nhanh theo hình chữ W đến khi trà tan hoàn toàn và nổi lớp bọt mịn.",
      "Cho đá viên vào 2/3 ly thủy tinh, rót siro đường hoặc sữa đặc xuống đáy ly trước.",
      "Rót từ từ 180ml sữa tươi lạnh rồi rót nhẹ lớp matcha lên trên cùng để tạo phân tầng xanh – trắng."
    ]
  },
  {
    "id": 14,
    "name": "Bún Bò Huế",
    "category": "Việt Nam",
    "time": 60,
    "rating": 4.9,
    "image": "images/bun-bo-hue.jpg",
    "description": "Nước dùng cay nồng sả ớt và mắm ruốc Huế ăn cùng giò heo, chả cua.",
    "ingredients": [
      "400g thịt bắp bò",
      "300g giò heo (hoặc móng heo chặt khoanh)",
      "300g bún sợi to chuẩn Huế",
      "100g chả Huế (hoặc huyết heo luộc)",
      "2 muỗng canh mắm ruốc Huế",
      "3 cây sả đập dập",
      "2 muỗng canh sả băm",
      "2 muỗng canh dầu màu điều",
      "1 củ hành tây và 1 nhánh gừng",
      "1 muỗng canh đường phèn",
      "1 muỗng canh nước mắm và muối",
      "Rau ghém ăn kèm (bắp chuối bào, giá đỗ, rau muống chẻ, rau răm, hành lá)"
    ],
    "steps": [
      "Rửa sạch giò heo và bắp bò với muối, chần sơ nước sôi rồi rửa lại cho sạch bọt bẩn.",
      "Hòa tan 2 muỗng mắm ruốc với 150ml nước lọc, để lắng cặn rồi chỉ chắt lấy phần nước trong phía trên.",
      "Hầm giò heo, bắp bò cùng sả đập dập, gừng và hành tây trong 45 phút đến khi thịt chín mềm; vớt bắp bò ra ngâm nước nguội rồi thái lát.",
      "Phi thơm sả băm và tỏi với dầu màu điều (có thể thêm chút ớt bột), trút vào nồi nước dùng cùng nước mắm ruốc đã lắng.",
      "Nêm lại nồi nước dùng với muối, đường phèn và nước mắm cho đậm đà vị cay nồng đặc trưng.",
      "Chần bún sợi to cho vào tô, xếp thịt bắp bò, giò heo, chả Huế, hành lá, rau răm rồi chan nước dùng sôi lên, ăn kèm đĩa rau ghém tươi."
    ]
  },
  {
    "id": 17,
    "name": "Takoyaki Bạch Tuộc",
    "category": "Nhật Bản",
    "time": 25,
    "rating": 4.7,
    "image": "images/takoyaki.jpg",
    "description": "Bánh nướng nhân bạch tuộc giòn sần sật phủ sốt takoyaki và cá bào.",
    "ingredients": [
      "150g bột mì đa dụng",
      "2 quả trứng gà",
      "350ml nước dùng Dashi (hoặc nước lọc)",
      "200g bạch tuộc luộc chín cắt hạt lựu to",
      "30g hành lá thái nhỏ",
      "20g gừng đỏ ngâm chua (beni shoga) băm nhỏ",
      "2 muỗng canh vụn bột chiên giòn (tenkasu)",
      "2 muỗng canh sốt Takoyaki",
      "2 muỗng canh sốt mayonnaise Nhật",
      "Cá bào khô (katsuobushi) và bột rong biển aonori"
    ],
    "steps": [
      "Đánh tan trứng với nước dùng Dashi, rây bột mì vào khuấy đều đến khi hỗn hợp lỏng mịn không vón cục.",
      "Làm nóng khuôn nướng Takoyaki chuyên dụng và quét đều một lớp dầu ăn vào từng ô tròn.",
      "Rót bột đầy các ô khuôn, nhanh tay thả bạch tuộc, hành lá, gừng đỏ và vụn tenkasu vào giữa mỗi viên.",
      "Khi bột bắt đầu se mặt dưới (khoảng 2 phút), dùng que nhọn khéo léo xoay nghiêng 90 độ và châm thêm chút bột nếu thiếu để tạo khối cầu.",
      "Tiếp tục xoay tròn các viên bánh trên khuôn thêm 4–5 phút đến khi vỏ ngoài vàng giòn đều.",
      "Gắp bánh ra đĩa, phết sốt Takoyaki, vẽ đường mayonnaise Nhật rồi rắc bột rong biển và cá bào lên trên."
    ]
  },
  {
    "id": 18,
    "name": "Cơm Cà Ri Katsu",
    "category": "Nhật Bản",
    "time": 35,
    "rating": 4.8,
    "image": "images/katsu-curry.jpg",
    "description": "Thịt heo chiên xù giòn tan ăn cùng sốt cà ri Nhật sánh mịn đậm vị.",
    "ingredients": [
      "2 miếng thịt thăn heo (250g)",
      "100g bột chiên xù panko",
      "50g bột mì đa dụng",
      "1 quả trứng gà đánh tan",
      "2 viên sốt cà ri Nhật Bản (60g)",
      "1 củ khoai tây",
      "1/2 củ cà rốt",
      "1/2 củ hành tây",
      "2 chén cơm trắng dẻo nóng",
      "Muối, tiêu xay và dầu ăn để chiên"
    ],
    "steps": [
      "Xào thơm hành tây thái múi cau với chút dầu ăn, cho khoai tây và cà rốt cắt miếng vào đảo 2 phút rồi đổ 450ml nước nấu mềm trong 15 phút.",
      "Tắt bếp tạm thời, thả viên cà ri Nhật vào khuấy tan hoàn toàn rồi bật lửa nhỏ đun thêm 5 phút cho sốt sánh mịn.",
      "Dùng búa đập nhẹ miếng thịt heo cho mềm, rắc đều muối tiêu hai mặt rồi áo lần lượt qua bột mì, trứng đánh và bột chiên xù panko.",
      "Chiên thịt trong dầu nóng ở 175°C khoảng 4–5 phút mỗi mặt đến khi lớp vỏ panko vàng rụm, vớt ra giấy thấm dầu và thái lát dày 1.5cm.",
      "Xới cơm nóng vào một bên đĩa sâu lòng, đặt miếng thịt chiên giòn Katsu lên trên.",
      "Chan sốt cà ri rau củ nóng hổi vào nửa đĩa còn lại và thưởng thức ngay."
    ]
  },
  {
    "id": 19,
    "name": "Mì Ý Carbonara",
    "category": "Ý & Âu",
    "time": 20,
    "rating": 4.8,
    "image": "images/carbonara.jpg",
    "description": "Sợi spaghetti áo đều sốt kem trứng béo ngậy cùng thịt xông khói.",
    "ingredients": [
      "200g mì Ý Spaghetti",
      "100g thịt xông khói (bacon hoặc pancetta) thái hạt lựu",
      "3 lòng đỏ trứng gà tươi",
      "1 quả trứng gà nguyên",
      "60g phô mai Parmesan (hoặc Pecorino) bào nhuyễn",
      "1 tép tỏi đập dập (tùy chọn)",
      "1 muỗng cà phê tiêu đen xay thô",
      "1 muỗng canh muối hạt để luộc mì"
    ],
    "steps": [
      "Đun sôi nồi nước lớn với 1 muỗng canh muối, thả mì Spaghetti vào luộc khoảng 8–9 phút cho chín tới (al dente), giữ lại 1 chén nước luộc mì.",
      "Trong tô lớn, đánh đều lòng đỏ trứng, trứng nguyên với phô mai Parmesan bào và nhiều tiêu đen xay thô thành hỗn hợp sệt.",
      "Áp chảo thịt xông khói trên lửa vừa đến khi mỡ tiết ra và thịt giòn vàng; tắt bếp.",
      "Vớt mì vừa luộc còn nóng cho thẳng vào chảo thịt xông khói (chảo đang ấm, không bật lửa) và đảo đều.",
      "Rót hỗn hợp trứng phô mai vào chảo mì, thêm 2–3 muỗng canh nước luộc mì nóng và trộn liên tục thật nhanh tay để tạo thành lớp sốt kem bóng mượt.",
      "Gắp mì ra đĩa sâu lòng, rắc thêm phô mai Parmesan và tiêu đen xay lên trên rồi dùng ngay."
    ]
  },
  {
    "id": 20,
    "name": "Bít Tết Bò Sốt Tiêu",
    "category": "Ý & Âu",
    "time": 20,
    "rating": 4.9,
    "image": "images/beefsteak.jpg",
    "description": "Thịt thăn bò áp chảo chín vừa mềm mọng quyện sốt tiêu đen thơm nồng.",
    "ingredients": [
      "250g thịt bò thăn nội hoặc thăn ngoại dày 2.5cm",
      "20g bơ lạt",
      "1 muỗng canh dầu ăn chịu nhiệt cao",
      "2 tép tỏi nguyên vỏ đập dập",
      "2 nhánh hương thảo tươi (rosemary)",
      "1 muỗng canh tiêu đen đập dập",
      "100ml kem tươi whipping cream (hoặc nước dùng bò cô đặc)",
      "1 muỗng canh nước tương",
      "Muối biển hạt, khoai tây chiên hoặc măng tây ăn kèm"
    ],
    "steps": [
      "Để thịt bò về nhiệt độ phòng, thấm thật khô hai mặt rồi xoa đều muối biển và chút dầu ăn.",
      "Làm nóng chảo gang đến khi bốc khói nhẹ, đặt thịt bò vào áp chảo 2–3 phút mỗi mặt (cho độ chín Medium Rare).",
      "Hạ nhỏ lửa, cho bơ lạt, tỏi đập dập và nhánh hương thảo vào chảo, nghiêng chảo rưới bơ nóng liên tục lên mặt thịt trong 1 phút.",
      "Gắp thịt bò ra thớt gỗ, đậy hờ giấy bạc cho thịt nghỉ 5 phút để giữ trọn nước ngọt bên trong.",
      "Dùng chính chảo đó, cho tiêu đen đập dập vào đảo thơm 30 giây, thêm kem tươi/nước dùng bò và chút nước tương khuấy sệt làm sốt tiêu.",
      "Thái lát thịt bò vừa ăn hoặc để nguyên miếng, rưới sốt tiêu đen nóng lên trên và dùng kèm măng tây hoặc khoai tây."
    ]
  },
  {
    "id": 21,
    "name": "Panna Cotta Dâu Tây",
    "category": "Tráng miệng",
    "time": 20,
    "rating": 4.7,
    "image": "images/panna-cotta.jpg",
    "description": "Kem sữa Ý mềm núng nính tan ngay đầu lưỡi cùng sốt dâu chua ngọt.",
    "ingredients": [
      "250ml kem tươi whipping cream",
      "150ml sữa tươi không đường",
      "50g đường cát trắng (làm kem)",
      "1 muỗng cà phê tinh chất vani",
      "6g bột gelatin (hoặc 3 lá gelatin)",
      "150g dâu tây tươi cắt hạt lựu",
      "30g đường cát (làm sốt dâu)",
      "1 muỗng cà phê nước cốt chanh"
    ],
    "steps": [
      "Ngâm gelatin vào 30ml nước lạnh khoảng 10 phút cho nở mềm hoàn toàn.",
      "Đun hỗn hợp kem tươi, sữa tươi và 50g đường trên lửa nhỏ đến khi nóng già (khoảng 70°C, không để sôi) rồi tắt bếp.",
      "Cho gelatin đã nở và vani vào nồi kem nóng, khuấy đều tay cho gelatin tan hoàn toàn.",
      "Lọc hỗn hợp qua rây mịn rồi rót vào các ly thủy tinh hoặc khuôn nhỏ, để nguội bớt và làm lạnh ít nhất 3 giờ cho đông mịn.",
      "Làm sốt dâu: nấu dâu tây cắt nhỏ với 30g đường và cốt chanh ở lửa nhỏ 5–7 phút đến khi dâu mềm sệt lại rồi để nguội.",
      "Rưới lớp sốt dâu tây đỏ mọng lên mặt Panna Cotta đã đông và trang trí thêm nửa quả dâu tươi trước khi dùng."
    ]
  },
  {
    "id": 22,
    "name": "Mochi Trà Xanh",
    "category": "Tráng miệng",
    "time": 30,
    "rating": 4.6,
    "image": "images/mochi.jpg",
    "description": "Vỏ bánh nếp Nhật dẻo mịn thơm matcha bọc nhân kem đậu đỏ ngọt dịu.",
    "ingredients": [
      "120g bột nếp Nhật (Shiratamako hoặc bột nếp mịn)",
      "35g đường cát trắng",
      "10g bột trà xanh Matcha",
      "160ml nước lọc",
      "100g nhân đậu đỏ sên nhuyễn (Anko)",
      "30g bột bắp rang chín (làm bột áo)"
    ],
    "steps": [
      "Trộn đều bột nếp, đường và 5g bột trà xanh trong tô chịu nhiệt, rót từ từ 160ml nước lọc vào khuấy đến khi mịn mượt không vón cục.",
      "Bọc kín miệng tô bằng màng bọc thực phẩm, chọc vài lỗ nhỏ và hấp cách thủy 15 phút (hoặc quay lò vi sóng 2 phút, đảo đều rồi quay tiếp 1 phút) đến khi bột chín dẻo trong.",
      "Trong lúc chờ bột, vo tròn nhân đậu đỏ thành 6 viên nhỏ khoảng 15–18g mỗi viên.",
      "Rắc đều bột bắp rang chín lên mặt phẳng, cho khối bột mochi còn ấm ra nhồi nhẹ vài lượt rồi chia làm 6 phần đều nhau.",
      "Ấn dẹt từng viên bột, đặt nhân đậu đỏ vào giữa rồi khéo léo túm mép bột bọc kín nhân và vo tròn lại.",
      "Rây nhẹ lớp bột matcha còn lại lên bề mặt những chiếc bánh mochi để tạo lớp phủ xanh thơm dịu."
    ]
  },
  {
    "id": 23,
    "name": "Cà Phê Sữa Đá Sài Gòn",
    "category": "Đồ uống",
    "time": 10,
    "rating": 4.9,
    "image": "images/ca-phe-sua-da.jpg",
    "description": "Cà phê phin đậm đà sánh quyện cùng sữa đặc ngọt béo và đá viên mát lạnh.",
    "ingredients": [
      "25g bột cà phê rang xay đậm vị",
      "80ml nước sôi (92–95°C)",
      "30ml sữa đặc có đường",
      "Đá viên sạch"
    ],
    "steps": [
      "Tráng phin cà phê qua nước sôi cho ấm, cho 25g bột cà phê vào phin và lắc nhẹ cho mặt bột phẳng.",
      "Đặt nắp gài lên bột cà phê, rót trước 20ml nước sôi ủ trong 45 giây để bột cà phê nở đều.",
      "Rót tiếp 60ml nước sôi còn lại vào phin, đậy nắp và chờ cà phê nhỏ giọt chậm rãi trong khoảng 5–6 phút.",
      "Cho 30ml sữa đặc vào đáy ly thủy tinh, rót nước cốt cà phê vừa pha vào và khuấy thật đều tay (hoặc đánh nhẹ tạo bọt).",
      "Thêm đá viên đầy ly, khuấy nhẹ lại một lần nữa để cà phê sữa đạt độ lạnh sâu mà vẫn giữ được vị đậm đà."
    ]
  },
  {
    "id": 24,
    "name": "Sinh Tố Bơ Sữa Dừa",
    "category": "Đồ uống",
    "time": 10,
    "rating": 4.8,
    "image": "images/sinh-to-bo.jpg",
    "description": "Sinh tố bơ sáp béo mịn kết hợp sữa đặc và nước cốt dừa thơm ngậy.",
    "ingredients": [
      "1 quả bơ sáp chín mềm (200g thịt bơ)",
      "50ml nước cốt dừa béo",
      "40ml sữa đặc có đường",
      "80ml sữa tươi không đường",
      "1 chén đá bào hoặc đá viên nhỏ",
      "1 muỗng canh dừa khô giòn hoặc đậu phộng rang trang trí"
    ],
    "steps": [
      "Bổ đôi quả bơ, bỏ hạt, dùng muỗng nạo lấy phần thịt bơ sáp vàng mịn (tránh nạo sát vỏ dễ bị đắng).",
      "Cho thịt bơ, nước cốt dừa, sữa đặc, sữa tươi và đá viên nhỏ vào cối máy xay sinh tố.",
      "Xay ở tốc độ cao trong khoảng 45–60 giây đến khi hỗn hợp nhuyễn mịn, màu xanh ngọc bích đồng nhất.",
      "Rót sinh tố ra ly cao, rắc thêm chút dừa khô giòn hoặc đậu phộng rang lên trên và thưởng thức ngay."
    ]
  },
  {
    "id": 25,
    "name": "Cơm Trộn Bibimbap",
    "category": "Hàn Quốc",
    "time": 30,
    "rating": 4.8,
    "image": "images/bibimbap.jpg",
    "description": "Cơm nóng trộn cùng rau củ xào, thịt bò, trứng ốp la và tương ớt gochujang.",
    "ingredients": [
      "2 chén cơm trắng nóng",
      "150g thịt bò thái lát mỏng",
      "100g cải bó xôi",
      "100g giá đỗ",
      "1/2 củ cà rốt thái sợi",
      "50g nấm đông cô thái lát",
      "1 quả trứng gà",
      "2 muỗng canh tương ớt Hàn Quốc (Gochujang)",
      "2 muỗng canh dầu mè",
      "1 muỗng canh nước tương",
      "1 muỗng cà phê đường và 1 muỗng cà phê giấm",
      "1 muỗng cà phê tỏi băm, mè trắng rang và rong biển khô cắt sợi"
    ],
    "steps": [
      "Ướp thịt bò với 1 muỗng nước tương, 1/2 muỗng dầu mè, tỏi băm và chút đường trong 10 phút rồi xào nhanh trên lửa lớn.",
      "Chần nhanh cải bó xôi và giá đỗ qua nước sôi có xíu muối, vớt ra vắt ráo rồi trộn riêng từng loại với chút dầu mè, tỏi băm và muối.",
      "Xào riêng cà rốt thái sợi và nấm đông cô với ít dầu ăn cho chín tới.",
      "Chiên 1 quả trứng gà ốp la giữ nguyên lòng đỏ còn chảy (lòng đào).",
      "Pha sốt trộn cơm: khuấy đều 2 muỗng Gochujang với 1 muỗng dầu mè, đường, giấm và 1 muỗng nước lọc cho sánh.",
      "Cho cơm nóng vào thố đá (hoặc tô lớn), xếp lần lượt cải bó xôi, giá đỗ, cà rốt, nấm và thịt bò thành hình nan quạt quanh mặt cơm.",
      "Đặt trứng ốp la vào chính giữa, rưới sốt Gochujang, rắc mè rang và rong biển rồi trộn đều trước khi ăn."
    ]
  },
  {
    "id": 26,
    "name": "Bánh Gạo Cay Tteokbokki",
    "category": "Hàn Quốc",
    "time": 20,
    "rating": 4.7,
    "image": "images/tteokbokki.jpg",
    "description": "Bánh gạo dẻo dai quyện sốt cay ngọt đậm đà ăn kèm chả cá Hàn Quốc.",
    "ingredients": [
      "300g bánh gạo Hàn Quốc (Garaetteok) cắt khúc",
      "100g chả cá Hàn Quốc (Eomuk) thái miếng tam giác",
      "400ml nước dùng cá cơm tảo bẹ (hoặc nước lọc)",
      "2 muỗng canh tương ớt Gochujang",
      "1 muỗng canh ớt bột Hàn Quốc",
      "1.5 muỗng canh đường hoặc mật ong",
      "1 muỗng canh nước tương",
      "2 quả trứng gà luộc chín bóc vỏ",
      "1 nhánh hành boa-rô thái xéo và mè trắng rang"
    ],
    "steps": [
      "Ngâm bánh gạo vào nước ấm 10 phút cho mềm (nếu dùng bánh gạo đông lạnh hoặc để tủ lạnh).",
      "Đun sôi 400ml nước dùng cá cơm tảo bẹ, sau đó hòa tan tương ớt Gochujang, ớt bột, đường và nước tương vào nồi.",
      "Thả bánh gạo vào nấu trên lửa vừa khoảng 6–8 phút, đảo nhẹ thường xuyên để bánh không dính đáy nồi.",
      "Khi nước sốt bắt đầu sánh lại và bánh gạo mềm dẻo, cho chả cá Hàn Quốc và trứng luộc vào đun thêm 3 phút.",
      "Cho hành boa-rô thái lát vào đảo đều thêm 30 giây cho dậy mùi thơm.",
      "Múc Tteokbokki ra đĩa sâu lòng, rắc mè trắng rang lên trên và thưởng thức khi còn nóng hổi."
    ]
  },
  {
    "id": 27,
    "name": "Thịt Bò Nướng Bulgogi",
    "category": "Hàn Quốc",
    "time": 30,
    "rating": 4.9,
    "image": "images/bulgogi.jpg",
    "description": "Thịt bò thái mỏng ướp lê, nước tương và dầu mè nướng thơm mềm ngọt.",
    "ingredients": [
      "350g thịt ba rọi bò hoặc thăn bò thái lát mỏng",
      "1/2 quả lê Hàn Quốc (hoặc táo) bào nhuyễn",
      "3 muỗng canh nước tương Hàn Quốc",
      "1.5 muỗng canh đường nâu",
      "1 muỗng canh dầu mè",
      "1 muỗng canh tỏi băm",
      "1 muỗng cà phê gừng băm",
      "1/2 củ hành tây thái múi cau",
      "2 nhánh hành lá cắt khúc",
      "Mè trắng rang và xà lách ăn kèm"
    ],
    "steps": [
      "Pha sốt ướp Bulgogi gồm: lê bào nhuyễn, nước tương, đường nâu, dầu mè, tỏi băm, gừng băm và tiêu đen.",
      "Trộn đều thịt bò thái mỏng với phần sốt trên, bọc kín và ướp ít nhất 20 phút cho thịt ngấm gia vị.",
      "Làm nóng chảo rộng hoặc vỉ nướng với 1 muỗng dầu ăn, cho thịt bò vào xào/nướng nhanh trên lửa lớn để thịt không ra nước.",
      "Khi thịt gần chín tái, cho hành tây thái múi cau và hành lá cắt khúc vào đảo cùng trong 2 phút cho hành chín giòn ngọt.",
      "Tắt bếp, gắp thịt bò Bulgogi ra đĩa và rắc đều mè trắng rang lên trên.",
      "Dùng nóng cùng cơm trắng hoặc cuốn với lá xà lách tươi và kim chi."
    ]
  },
  {
    "id": 28,
    "name": "Cơm Cuộn Kimbap",
    "category": "Hàn Quốc",
    "time": 25,
    "rating": 4.7,
    "image": "images/kimbap.jpg",
    "description": "Cơm dẻo trộn dầu mè cuộn rong biển cùng trứng, cà rốt, dưa leo và thanh cua.",
    "ingredients": [
      "3 lá rong biển khô bản lớn (Gim)",
      "2 chén cơm dẻo nóng",
      "100g cà rốt thái sợi dài",
      "100g cải bó xôi",
      "2 quả trứng gà",
      "100g thanh cua hoặc xúc xích cắt thanh dài",
      "3 thanh củ cải vàng muối (Danmuji)",
      "1.5 muỗng canh dầu mè",
      "1/2 muỗng cà phê muối và mè trắng rang"
    ],
    "steps": [
      "Trộn cơm nóng với 1 muỗng dầu mè và chút muối hạt, để nguội bớt để dễ dàn lên rong biển.",
      "Sơ chế nhân: cà rốt thái que dài xào sơ với chút muối, cải bó xôi chần vắt ráo trộn 1/2 muỗng dầu mè, trứng tráng mỏng cắt thanh dài.",
      "Đặt lá rong biển lên mành tre (mặt nhám hướng lên trên), dàn một lớp cơm mỏng đều phủ khoảng 3/4 mặt rong biển.",
      "Xếp lần lượt củ cải vàng, cà rốt, cải bó xôi, trứng chiên và xúc xích/thanh cua lên phần đầu cơm.",
      "Dùng mành tre cuộn tròn thật chắc tay từ dưới lên trên, miết nhẹ mép cuối rong biển bằng vài hạt cơm cho dính.",
      "Thoa một lớp dầu mè mỏng lên vỏ ngoài cuộn kimbap, dùng dao sắc cắt thành khoanh tròn dày 1.5cm và rắc mè rang."
    ]
  },
  {
    "id": 29,
    "name": "Canh Kim Chi Đậu Hũ",
    "category": "Hàn Quốc",
    "time": 25,
    "rating": 4.8,
    "image": "images/kimchi-jjigae.jpg",
    "description": "Canh kim chi chua cay ấm bụng nấu cùng thịt ba chỉ và đậu hũ non.",
    "ingredients": [
      "250g kim chi cải thảo chua",
      "100ml nước muối kim chi",
      "150g thịt ba rọi heo thái miếng vừa ăn",
      "1 bìa đậu hũ non (200g) cắt khối vuông",
      "1/2 củ hành tây thái lát",
      "1 nhánh hành boa-rô cắt khoanh",
      "1 muỗng canh ớt bột Hàn Quốc",
      "1 muỗng canh dầu mè",
      "1 muỗng cà phê tỏi băm",
      "450ml nước dùng cá cơm (hoặc nước vo gạo)"
    ],
    "steps": [
      "Đun nóng dầu mè trong nồi, cho thịt ba rọi và tỏi băm vào đảo đều đến khi thịt săn lại và hơi xém cạnh.",
      "Cho kim chi cắt khúc và 1 muỗng canh ớt bột Hàn Quốc vào xào chung với thịt trong 3–4 phút cho kim chi dậy mùi.",
      "Đổ nước dùng và 100ml nước kim chi vào nồi, đậy nắp đun sôi rồi hạ lửa vừa nấu thêm 10 phút cho ra chất ngọt.",
      "Nhẹ nhàng thả các khối đậu hũ non và hành tây thái lát vào nồi canh, đun thêm 5 phút (tránh khuấy mạnh làm nát đậu).",
      "Nêm lại vị vừa ăn, rắc hành boa-rô lên mặt nồi canh đang sôi lăn tăn và ăn nóng kèm cơm trắng."
    ]
  },
  {
    "id": 30,
    "name": "Gà Rán Sốt Cay Hàn Quốc",
    "category": "Hàn Quốc",
    "time": 35,
    "rating": 4.9,
    "image": "images/yangnyeom-chicken.jpg",
    "description": "Gà chiên giòn rụm áo đều lớp sốt cay ngọt bóng bẩy và mè rang.",
    "ingredients": [
      "500g cánh gà hoặc đùi gà tỏi chặt miếng",
      "100g bột chiên giòn",
      "1 quả trứng gà",
      "100ml sữa tươi không đường",
      "1 muỗng cà phê gừng băm, muối và tiêu xay",
      "3 muỗng canh tương ớt Gochujang",
      "2 muỗng canh tương cà (ketchup)",
      "2 muỗng canh mật ong hoặc siro ngô",
      "1 muỗng canh tỏi băm",
      "1 muỗng canh giấm táo và 1 muỗng canh nước tương",
      "Mè trắng rang và đậu phộng giã dập trang trí"
    ],
    "steps": [
      "Rửa sạch thịt gà, ngâm với sữa tươi, gừng băm, muối và tiêu trong 15 phút rồi vớt ra để ráo.",
      "Nhúng gà qua trứng đánh tan rồi áo đều qua lớp bột chiên giòn khô, giũ bỏ phần bột thừa.",
      "Chiên gà 2 lần trong dầu nóng: lần 1 ở 165°C trong 6 phút cho gà chín bên trong, vớt ra nghỉ 3 phút; lần 2 ở 185°C trong 2 phút cho vỏ giòn rụm.",
      "Làm sốt cay ngọt: phi thơm tỏi băm với chút dầu, cho tương ớt Gochujang, tương cà, mật ong, nước tương và giấm táo vào đun sôi lăn tăn đến khi sánh bóng.",
      "Tắt bếp, cho gà vừa chiên giòn vào chảo sốt và xóc đều tay thật nhanh để lớp sốt phủ mỏng bóng mượt quanh từng miếng gà.",
      "Xếp gà ra đĩa, rắc mè trắng rang và đậu phộng giã dập lên trên rồi thưởng thức ngay."
    ]
  },
  {
    "id": 31,
    "name": "Mì Udon Nước Dashi",
    "category": "Nhật Bản",
    "time": 20,
    "rating": 4.7,
    "image": "images/udon.jpg",
    "description": "Sợi mì udon to dai mềm trong nước dùng dashi thanh ngọt dịu nhẹ.",
    "ingredients": [
      "2 vắt mì Udon tươi sợi to",
      "500ml nước dùng Dashi (từ cá bào và tảo bẹ kombu)",
      "2 muỗng canh nước tương Nhật (shoyu)",
      "2 muỗng canh rượu mirin",
      "1/2 muỗng cà phê muối",
      "2 miếng đậu hũ chiên ngọt (Aburaage) hoặc chả cá Kamaboko",
      "2 nhánh hành lá thái nhỏ",
      "Ớt bột bảy vị Shichimi Togarashi (tùy chọn)"
    ],
    "steps": [
      "Ngâm tảo bẹ kombu vào 500ml nước lạnh 10 phút, đun vừa sủi tăm thì vớt tảo bẹ ra, thả cá bào katsuobushi vào tắt bếp chờ 3 phút rồi lọc lấy nước dùng Dashi trong vắt.",
      "Đun nóng nước dùng Dashi, nêm nước tương Nhật, rượu mirin và muối cho vị thanh tao vừa miệng.",
      "Luộc mì Udon tươi trong nồi nước sôi riêng khoảng 2 phút cho sợi mì chín mềm dai, vớt ra xả nhanh nước ấm rồi để ráo.",
      "Cho mì Udon vào tô sứ sâu lòng, chan ngập nước dùng Dashi nóng hổi lên trên.",
      "Xếp chả cá Kamaboko, đậu hũ chiên ngọt, hành lá thái nhỏ và rắc chút ớt bột Shichimi Togarashi trước khi thưởng thức."
    ]
  },
  {
    "id": 32,
    "name": "Tôm Chiên Tempura",
    "category": "Nhật Bản",
    "time": 25,
    "rating": 4.8,
    "image": "images/tempura.jpg",
    "description": "Tôm sú bọc lớp bột mỏng giòn xốp vàng nhẹ ăn kèm nước chấm tentsuyu.",
    "ingredients": [
      "10 con tôm sú tươi size lớn",
      "100g bột mì đa dụng (rây mịn)",
      "30g bột bắp",
      "1 lòng đỏ trứng gà",
      "180ml nước đá thật lạnh",
      "100g rau củ cắt lát (bí đỏ, khoai lang, đậu bắp)",
      "3 muỗng canh nước chấm Tentsuyu (Dashi pha nước tương và mirin)",
      "30g củ cải trắng bào nhuyễn và dầu ăn để chiên"
    ],
    "steps": [
      "Bóc vỏ tôm chừa lại phần đuôi, rút chỉ đen, khứa nhẹ 3–4 đường nhỏ ở bụng tôm và bẻ nhẹ cho thân tôm thẳng khi chiên.",
      "Chuẩn bị bột chiên Tempura: đánh nhẹ lòng đỏ trứng với nước đá thật lạnh, cho bột mì và bột bắp vào khuấy thật nhẹ tay (để lại chút lợn cợn nhỏ, không khuấy quá kỹ).",
      "Đun nóng dầu ăn ở nhiệt độ 175–180°C.",
      "Áo tôm và các lát rau củ qua một lớp bột mì khô mỏng, sau đó nhúng vào tô bột ướt lạnh.",
      "Thả tôm vào chiên trong 2–3 phút (rau củ khoảng 2 phút) đến khi lớp áo bột xốp giòn, màu vàng sáng nhẹ.",
      "Vớt ra giấy thấm dầu, bày ra đĩa và chấm cùng nước sốt Tentsuyu pha củ cải trắng bào nhuyễn."
    ]
  },
  {
    "id": 33,
    "name": "Mì Đút Lò Lasagna",
    "category": "Ý & Âu",
    "time": 50,
    "rating": 4.8,
    "image": "images/lasagna.jpg",
    "description": "Nhiều tầng mì lá xen kẽ sốt bò bằm, sốt kem béchamel và phô mai nướng vàng.",
    "ingredients": [
      "10 lá mì Lasagna",
      "350g thịt bò băm",
      "300g sốt cà chua nghiền",
      "1 củ hành tây băm nhỏ",
      "2 tép tỏi băm",
      "40g bơ lạt",
      "40g bột mì đa dụng",
      "450ml sữa tươi không đường",
      "150g phô mai Mozzarella bào",
      "50g phô mai Parmesan bào",
      "1 muỗng cà phê lá oregano khô",
      "1/4 muỗng cà phê hạt nhục đậu khấu (nutmeg)",
      "Dầu ô liu, muối và tiêu xay"
    ],
    "steps": [
      "Làm sốt thịt Bolognese: phi thơm hành tây và tỏi với dầu ô liu, cho thịt bò băm vào xào tơi rồi đổ sốt cà chua, lá oregano, muối tiêu vào om lửa nhỏ 15 phút cho sánh.",
      "Làm sốt kem Béchamel: đun chảy bơ lạt, cho bột mì vào khuấy 1 phút rồi rót từ từ sữa tươi vào khuấy liên tục đến khi sốt mịn mượt, nêm muối, tiêu và nhục đậu khấu.",
      "Làm nóng trước lò nướng ở 190°C; nếu dùng lá mì cần luộc thì chần sơ 3 phút cho mềm.",
      "Quét lớp sốt cà chua xuống đáy khay nướng, lần lượt xếp xen kẽ: lá mì Lasagna – sốt thịt bò – sốt kem Béchamel – phô mai Mozzarella (lặp lại 3 tầng).",
      "Phủ kín lớp trên cùng bằng sốt kem trắng, nhiều phô mai Mozzarella và Parmesan bào.",
      "Bọc giấy bạc nướng 20 phút, sau đó tháo giấy bạc nướng thêm 10 phút cho mặt phô mai vàng xém thơm lừng; để nghỉ 10 phút trước khi cắt."
    ]
  },
  {
    "id": 34,
    "name": "Súp Bí Đỏ Kem Tươi",
    "category": "Ý & Âu",
    "time": 25,
    "rating": 4.6,
    "image": "images/pumpkin-soup.jpg",
    "description": "Súp bí đỏ sánh mịn béo ngậy vị kem tươi ăn kèm bánh mì nướng giòn.",
    "ingredients": [
      "400g bí đỏ gọt vỏ bỏ hạt thái miếng nhỏ",
      "1/2 củ hành tây thái lát",
      "2 tép tỏi đập dập",
      "20g bơ lạt (hoặc dầu ô liu)",
      "400ml nước dùng gà hoặc nước dùng rau củ",
      "80ml kem tươi whipping cream",
      "Muối, tiêu trắng xay",
      "Hạt bí rang và bánh mì nướng giòn ăn kèm"
    ],
    "steps": [
      "Đun chảy bơ lạt trong nồi, cho hành tây và tỏi vào xào trên lửa nhỏ 3 phút đến khi hành trong và thơm.",
      "Cho bí đỏ thái miếng vào đảo đều thêm 3 phút cùng chút muối.",
      "Đổ nước dùng gà ngập mặt bí đỏ, đậy nắp đun sôi rồi hạ lửa vừa nấu 12–15 phút đến khi bí chín nhừ.",
      "Tắt bếp, dùng máy xay cầm tay (hoặc máy xay sinh tố) xay thật nhuyễn hỗn hợp thành dạng kem mịn.",
      "Bật bếp lửa nhỏ trở lại, rót kem tươi whipping cream vào khuấy đều và nêm lại muối, tiêu trắng cho vừa vị.",
      "Múc súp ra tô, rưới vài vòng kem tươi lên mặt tạo vân, rắc hạt bí rang và dùng nóng kèm bánh mì nướng bơ tỏi."
    ]
  },
  {
    "id": 35,
    "name": "Bánh Kem Đường Cháy Crème Brûlée",
    "category": "Tráng miệng",
    "time": 40,
    "rating": 4.9,
    "image": "images/creme-brulee.jpg",
    "description": "Lớp custard vani béo mịn dưới mặt đường caramel khò giòn tan.",
    "ingredients": [
      "4 lòng đỏ trứng gà tươi",
      "300ml kem tươi whipping cream",
      "50ml sữa tươi không đường",
      "50g đường cát trắng (làm kem custard)",
      "4 muỗng cà phê đường cát (để khò mặt bánh)",
      "1 muỗng cà phê tinh chất vani",
      "1 nhúm muối nhỏ"
    ],
    "steps": [
      "Đun nóng kem tươi, sữa tươi và tinh chất vani trên lửa nhỏ đến khi sủi tăm quanh mép nồi rồi tắt bếp.",
      "Đánh nhẹ 4 lòng đỏ trứng với 50g đường và nhúm muối đến khi đường tan hết (tránh đánh bông tạo nhiều bọt).",
      "Rót từ từ hỗn hợp kem nóng vào tô trứng, vừa rót vừa khuấy nhẹ tay để trứng không bị chín vón.",
      "Lọc hỗn hợp qua rây mịn, rót vào các chén sứ ramekin đặt trong khay nướng sâu lòng và đổ nước nóng vào khay ngập 1/2 chiều cao chén.",
      "Nướng cách thủy ở 150°C trong 30–35 phút đến khi mặt kem đông lại nhưng phần tâm vẫn hơi rung nhẹ; để nguội và làm lạnh ít nhất 2 giờ.",
      "Rắc đều 1 lớp đường mỏng lên mặt bánh lạnh, dùng đèn khò gas (hoặc thanh nướng) khò cho đường chảy thành lớp caramen giòn tan trước khi thưởng thức."
    ]
  },
  {
    "id": 36,
    "name": "Bánh Sừng Bò Croissant",
    "category": "Tráng miệng",
    "time": 45,
    "rating": 4.8,
    "image": "images/croissant.jpg",
    "description": "Bánh ngàn lớp vỏ giòn rụm thơm lừng hương bơ Pháp.",
    "ingredients": [
      "250g bột mì đa dụng",
      "125g bơ lạt lạnh (tạo lớp ngàn lớp)",
      "20g bơ lạt mềm (trộn bột)",
      "110ml sữa tươi ấm",
      "5g men nở khô",
      "25g đường cát",
      "4g muối",
      "1 quả trứng gà đánh tan với 1 muỗng sữa tươi (quét mặt bánh)"
    ],
    "steps": [
      "Trộn bột mì, đường, muối, men nở, sữa ấm và 20g bơ mềm thành khối bột mịn, ủ nghỉ 15 phút (hoặc dùng khối bột cán ngàn lớp đã rã đông mát).",
      "Cán phẳng khối bơ lạt lạnh thành hình vuông mỏng; cán bột ra bọc kín bơ, sau đó cán dài và gấp làm ba theo kiểu gập thư (thực hiện 2–3 lần, làm lạnh 15 phút giữa các lần nếu bơ mềm).",
      "Cán mỏng tấm bột lần cuối dày khoảng 4mm và cắt thành các hình tam giác cân đều nhau.",
      "Rạch một đường nhỏ ở cạnh đáy mỗi tam giác rồi cuộn tròn từ đáy lên đỉnh nhọn để tạo dáng sừng bò.",
      "Xếp bánh lên khay, ủ ở nơi ấm áp thêm 20 phút cho bánh nở phồng nhẹ rồi phết đều hỗn hợp trứng sữa lên bề mặt.",
      "Nướng bánh ở nhiệt độ 200°C trong 15–18 phút đến khi vỏ ngoài nở ngàn lớp vàng ruộm giòn tan và thơm nức mùi bơ."
    ]
  },
  {
    "id": 37,
    "name": "Trà Sữa Trân Châu Đường Đen",
    "category": "Đồ uống",
    "time": 25,
    "rating": 4.9,
    "image": "images/bubble-tea.jpg",
    "description": "Trân châu dẻo thơm đường đen hòa cùng hồng trà sữa béo ngậy.",
    "ingredients": [
      "100g trân châu đen",
      "80g đường đen Hàn Quốc hoặc Đài Loan",
      "10g trà đen (hồng trà) hoặc 2 gói trà đen túi lọc",
      "150ml nước sôi (để ủ trà)",
      "200ml sữa tươi thanh trùng không đường (lạnh)",
      "Đá viên sạch"
    ],
    "steps": [
      "Đun sôi 1 lít nước, thả trân châu đen vào luộc lửa vừa 15 phút rồi tắt bếp đậy nắp ủ thêm 10 phút cho hạt trân châu dẻo mềm tận lõi.",
      "Vớt trân châu ra xả qua nước lạnh cho săn, sau đó cho vào chảo cùng 80g đường đen và 50ml nước.",
      "Sên trân châu đường đen trên lửa nhỏ 5–7 phút đến khi nước đường sánh kẹo lại và bám bóng quanh từng hạt trân châu.",
      "Hãm hồng trà với 150ml nước sôi trong 5 phút rồi lọc bỏ bã.",
      "Múc trân châu đường đen còn ấm vào ly thủy tinh, xoay nghiêng ly để lớp sốt đường đen chảy tạo vân đẹp quanh thành ly.",
      "Cho đá viên vào đầy ly, rót sữa tươi lạnh và nước cốt hồng trà lên trên, khuấy đều trước khi thưởng thức."
    ]
  },
  {
    "id": 38,
    "name": "Nước Ép Dưa Hấu Bạc Hà",
    "category": "Đồ uống",
    "time": 10,
    "rating": 4.7,
    "image": "images/watermelon-juice.jpg",
    "description": "Thức uống giải nhiệt tươi mát ngọt tự nhiên với hương bạc hà dịu nhẹ.",
    "ingredients": [
      "400g thịt dưa hấu đỏ ngọt (đã bỏ hạt)",
      "10 lá bạc hà tươi",
      "1/2 quả chanh tươi vắt lấy nước cốt",
      "10ml siro đường",
      "Đá viên sạch"
    ],
    "steps": [
      "Chọn dưa hấu đỏ chín mọng, gọt bỏ vỏ, lọc bỏ hạt và cắt thành từng miếng nhỏ.",
      "Cho dưa hấu vào máy ép chậm hoặc máy xay sinh tố (nếu dùng máy xay thì lọc qua rây để lấy nước cốt trong mượt).",
      "Vò nhẹ 6–7 lá bạc hà vào ly thủy tinh để tinh dầu bạc hà tiết ra thơm mát, thêm nước cốt chanh và siro đường.",
      "Thêm đá viên đầy ly, sau đó rót nước ép dưa hấu đỏ tươi vào, khuấy đều và trang trí thêm lá bạc hà tươi."
    ]
  }
];

function loadFavorites(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites, storage = globalThis.localStorage) {
  try {
    storage?.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {}
}

if (typeof document !== "undefined") {
  const state = {
    currentLeaf: 0,
    favorites: loadFavorites()
  };

  const el = {
    book: document.getElementById("book"),
    prevPageBtn: document.getElementById("prevPageBtn"),
    nextPageBtn: document.getElementById("nextPageBtn"),
    favJumpBtn: document.getElementById("favJumpBtn"),
    favDialog: document.getElementById("favDialog"),
    closeFavDialogBtn: document.getElementById("closeFavDialogBtn"),
    favList: document.getElementById("favList"),
    endNote: document.getElementById("endNote"),
    restartBookBtn: document.getElementById("restartBookBtn"),
    randomDishBtn: document.getElementById("randomDishBtn"),
    searchInput: document.getElementById("searchInput"),
    sortSelect: document.getElementById("sortSelect"),
    categoryFilters: document.getElementById("categoryFilters"),
    ingredientFilters: document.getElementById("ingredientFilters"),
    toggleIngBtn: document.getElementById("toggleIngBtn"),
    clearIngBtn: document.getElementById("clearIngBtn"),
    dishGrid: document.getElementById("dishGrid"),
    heroTrack: document.getElementById("heroTrack")
  };

  function createMenuItem(dish) {
    const isFav = state.favorites.includes(dish.id);
    const item = document.createElement("article");
    item.className = "menu-item";

        const thumb = document.createElement("div");
        thumb.className = "menu-thumb";
        const img = document.createElement("img");
        img.src = dish.image;
        img.alt = dish.name;
        img.loading = "lazy";
        img.decoding = "async";
        thumb.appendChild(img);

        const info = document.createElement("div");
        info.className = "menu-info";

        const title = document.createElement("h3");
        title.textContent = dish.name;

        const meta = document.createElement("p");
        meta.className = "menu-meta";
        meta.textContent = `${dish.time} phút`;

        const desc = document.createElement("p");
        desc.className = "menu-desc";
        desc.textContent = dish.description;

        const actions = document.createElement("div");
        actions.className = "menu-actions";

        const recipeBtn = document.createElement("button");
        recipeBtn.type = "button";
        recipeBtn.className = "mini-btn";
        recipeBtn.textContent = "Xem công thức";
        recipeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openDish(dish);
        });

        const favBtn = document.createElement("button");
        favBtn.type = "button";
        favBtn.dataset.favId = String(dish.id);
        favBtn.className = `mini-btn${isFav ? " fav-active" : ""}`;
        favBtn.setAttribute("aria-label", isFav ? "Bỏ yêu thích" : "Thêm vào yêu thích");
        favBtn.innerHTML = isFav ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>';
        favBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleFavorite(dish.id, favBtn);
        });

        actions.append(recipeBtn, favBtn);
        info.append(title, meta, desc, actions);
        item.append(thumb, info);
        return item;
      }

  function buildDishPage(title, pageNum, dishes) {
          const page = document.createElement("div");
          const header = document.createElement("div");
          header.className = "page-header";
          const h2 = document.createElement("h2");
          h2.className = "page-chapter";
          h2.innerHTML = title.replace("&", '<span class="amp">&amp;</span>');
          const num = document.createElement("span");
          num.className = "page-num";
          num.textContent = `Trang ${pageNum}`;
          header.append(h2, num);

          const list = document.createElement("div");
          list.className = "menu-list";
          if (dishes.length === 0) {
            const empty = document.createElement("p");
            empty.className = "menu-meta";
            empty.textContent = "Chưa có món yêu thích nào. Hãy bấm ♡ Thích ở các trang trước nhé!";
            list.appendChild(empty);
          } else {
            dishes.forEach((d) => list.appendChild(createMenuItem(d)));
          }

          page.append(header, list);
          return page;
        }

  const dishById = (id) => DISHES.find((d) => d.id === id);
  const CHAPTERS = [
    { num: "1.", title: "Ẩm thực Việt Nam", tab: "Việt Nam", color: "#ffadad", dishes: [1, 5, 4, 14, 2, 3].map(dishById) },
    { num: "2.", title: "Ẩm thực Hàn Quốc", tab: "Hàn Quốc", color: "#ffd6a5", dishes: [25, 26, 27, 28, 29, 30].map(dishById) },
    { num: "3.", title: "Ẩm thực Nhật Bản", tab: "Nhật Bản", color: "#fdffb6", dishes: [9, 10, 17, 18, 31, 32].map(dishById) },
    { num: "4.", title: "Ẩm thực Ý & Âu", tab: "Ý & Âu", color: "#caffbf", dishes: [11, 8, 19, 20, 33, 34].map(dishById) },
    { num: "5.", title: "Tráng miệng", tab: "Tráng miệng", color: "#a0c4ff", dishes: [6, 12, 21, 22, 35, 36].map(dishById) },
    { num: "6.", title: "Đồ uống", tab: "Đồ uống", color: "#bdb2ff", dishes: [7, 13, 23, 24, 37, 38].map(dishById) }
  ];

  const ITEMS_PER_PAGE = 3;
  const contentFaces = [];
  const tocEntries = [];

  CHAPTERS.forEach((ch, chIdx) => {
    const startPage = chIdx * 2 + 1;
    tocEntries.push({
      num: ch.num,
      label: ch.title,
      tab: ch.tab,
      color: ch.color,
      page: String(startPage).padStart(2, "0"),
      leaf: chIdx + 2
    });
    for (let i = 0; i < ch.dishes.length; i += ITEMS_PER_PAGE) {
      contentFaces.push({
        type: "dish",
        title: ch.title,
        pageNum: contentFaces.length + 1,
        dishes: ch.dishes.slice(i, i + ITEMS_PER_PAGE)
      });
    }
  });

  const TOTAL_LEAVES = CHAPTERS.length + 2;

  function buildIntroPage() {
    const page = document.createElement("div");
    page.className = "intro-page";
    page.innerHTML = `
      <div class="page-header">
        <h2 class="page-chapter">Lời ngỏ</h2>
        <span class="page-num">Foodie</span>
      </div>
      <blockquote class="intro-quote">
        “Mỗi món ăn là một câu chuyện nhỏ từ căn bếp, giản dị, ấm áp và đầy hương vị.”
      </blockquote>
      <p class="intro-text">
        Chúc bạn tìm thấy thật nhiều cảm hứng nấu nướng và những bữa cơm trọn vẹn bên gia đình, bạn bè.
      </p>
    `;
    return page;
  }

  function buildTocPage() {
    const page = document.createElement("div");
    const header = document.createElement("div");
    header.className = "page-header";
    header.innerHTML = `<h2 class="page-chapter">Thực đơn</h2><span class="page-num">Nội dung</span>`;

    const list = document.createElement("ul");
    list.className = "toc-list";
    tocEntries.forEach((c) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toc-btn";
      btn.innerHTML = `<span>${c.num} ${c.label.replace("&", '<span class="amp">&amp;</span>')}</span><span class="toc-dots"></span><span class="toc-page">Tr. ${c.page}</span>`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        goToLeaf(c.leaf);
      });
      li.appendChild(btn);
      list.appendChild(li);
    });

    page.append(header, list);
    return page;
  }

  function renderBook() {
    el.book.innerHTML = "";

    const leavesData = [
      {
        front: () => {
          const box = document.createElement("div");
          box.className = "page-face page-cover";
          box.innerHTML = `
            <span class="cover-badge">Bếp Nhà</span>
            <h1 class="cover-title">Foodie</h1>
            <p class="cover-sub">Hương vị tinh tế từ mọi gian bếp.</p>
          `;
          return box;
        },
        back: () => buildTocPage()
      }
    ];

    const allFaces = [
      () => buildIntroPage(),
      ...contentFaces.map((p) => () => buildDishPage(p.title, p.pageNum, p.dishes)),
      () => {
        const box = document.createElement("div");
        box.className = "page-face page-cover";
        box.innerHTML = `
          <h2 class="cover-title" style="font-size:2.3rem">Chúc ngon miệng!</h2>
          <p class="cover-sub">Hẹn gặp lại bạn ở bữa ăn tiếp theo.</p>
        `;
        return box;
      }
    ];

    for (let i = 0; i < allFaces.length; i += 2) {
      leavesData.push({
        front: allFaces[i],
        back: allFaces[i + 1]
      });
    }

            leavesData.forEach((data, idx) => {
              const leaf = document.createElement("div");
              leaf.className = `leaf${idx < state.currentLeaf ? " flipped" : ""}`;
              leaf.style.zIndex = idx < state.currentLeaf ? idx + 1 : TOTAL_LEAVES - idx;

              const frontEl = data.front();
              if (!frontEl.classList.contains("page-face")) frontEl.classList.add("page-face");

              const backEl = data.back();
              if (!backEl.classList.contains("page-face")) backEl.classList.add("page-face");
              backEl.classList.add("page-back");

              leaf.append(frontEl, backEl);
              leaf.addEventListener("click", () => {
                if (idx === state.currentLeaf) goToLeaf(state.currentLeaf + 1);
                else if (idx === state.currentLeaf - 1) goToLeaf(state.currentLeaf - 1);
              });
              el.book.appendChild(leaf);
            });

            const tabsBox = document.createElement("div");
            tabsBox.className = "book-tabs";
            tabsBox.setAttribute("aria-label", "Thẻ đánh dấu trang");
            tocEntries.forEach((c, idx) => {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "book-tab";
              btn.style.setProperty("--tab-bg", c.color);
              btn.style.setProperty("--tab-idx", String(idx));
              btn.style.zIndex = String(tocEntries.length - idx);
              btn.dataset.leaf = String(c.leaf);
              btn.textContent = c.tab;
              btn.addEventListener("click", (e) => {
                e.stopPropagation();
                goToLeaf(c.leaf);
              });
              tabsBox.appendChild(btn);
            });
            el.book.appendChild(tabsBox);

            updateBookState();
          }

          function updateBookState(movingIdx = -1) {
            const isEnd = state.currentLeaf === TOTAL_LEAVES;
            el.book.classList.toggle("is-opened", state.currentLeaf > 0 && !isEnd);
            el.book.classList.toggle("is-end", isEnd);
            el.book.classList.toggle("is-last-spread", state.currentLeaf >= TOTAL_LEAVES - 1);
            el.endNote?.classList.toggle("visible", isEnd);
            el.endNote?.setAttribute("aria-hidden", String(!isEnd));
            const leaves = el.book.querySelectorAll(".leaf");
            leaves.forEach((leaf, idx) => {
              const flipped = idx < state.currentLeaf;
              const isNear = isEnd
                ? idx === TOTAL_LEAVES - 1 || idx === movingIdx
                : Math.abs(idx - state.currentLeaf) <= 2 || idx === movingIdx;
              leaf.classList.toggle("flipped", flipped);
              leaf.classList.toggle("is-active-right", idx === state.currentLeaf);
              leaf.classList.toggle("is-hidden", !isNear);
              leaf.style.zIndex = idx === movingIdx
                ? TOTAL_LEAVES + 2
                : (flipped ? idx + 1 : TOTAL_LEAVES - idx);
            });

            el.prevPageBtn.disabled = state.currentLeaf === 0;
            el.nextPageBtn.disabled = state.currentLeaf === TOTAL_LEAVES;

            let activeTabLeaf = -1;
            tocEntries.forEach((c) => {
              if (state.currentLeaf >= c.leaf) activeTabLeaf = c.leaf;
            });
            el.book.querySelectorAll(".book-tab").forEach((btn) => {
              const tabLeaf = Number(btn.dataset.leaf);
              btn.classList.toggle("active", tabLeaf === activeTabLeaf && !isEnd);
              btn.classList.toggle("is-left", tabLeaf < state.currentLeaf);
            });
          }

          let flipTabsTimer = null;

          function goToLeaf(target) {
            const next = Math.max(0, Math.min(TOTAL_LEAVES, target));
            if (next === state.currentLeaf) return;
            const isSingleStep = Math.abs(next - state.currentLeaf) === 1;
            const movingIdx = isSingleStep
              ? (next > state.currentLeaf ? state.currentLeaf : next)
              : -1;

            clearTimeout(flipTabsTimer);
            el.book.classList.add("is-flipping");
            state.currentLeaf = next;
            updateBookState(movingIdx);

            flipTabsTimer = setTimeout(() => {
              el.book.classList.remove("is-flipping");
              updateBookState(-1);
            }, 680);
          }

          function flyHeartToFav(startRect, endRect) {
            if (!startRect || !endRect) return;
            const heart = document.createElement("span");
            heart.className = "flying-heart";
            heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
            heart.style.left = `${startRect.left + startRect.width / 2}px`;
            heart.style.top = `${startRect.top + startRect.height / 2}px`;
            document.body.appendChild(heart);

            const dx = endRect.left + endRect.width / 2 - (startRect.left + startRect.width / 2);
            const dy = endRect.top + endRect.height / 2 - (startRect.top + startRect.height / 2);

            const anim = heart.animate(
              [
                { transform: "translate(-50%, -50%) scale(1.15)", opacity: 1 },
                { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.7)`, opacity: 0.35 }
              ],
              { duration: 680, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
            );
            anim.onfinish = () => {
              heart.remove();
              el.favJumpBtn.classList.add("fav-bump");
              setTimeout(() => el.favJumpBtn.classList.remove("fav-bump"), 220);
            };
          }

          function toggleFavorite(dishId, sourceBtn = null) {
            const idx = state.favorites.indexOf(dishId);
            const added = idx < 0;
            const startRect = added && sourceBtn ? sourceBtn.getBoundingClientRect() : null;
            const endRect = added && el.favJumpBtn ? el.favJumpBtn.getBoundingClientRect() : null;

            if (added) state.favorites.push(dishId);
            else state.favorites.splice(idx, 1);
            saveFavorites(state.favorites);
            updateFavoriteUI();

            if (added && startRect && endRect) flyHeartToFav(startRect, endRect);

            const isFav = state.favorites.includes(dishId);
            document.querySelectorAll(`[data-fav-id="${dishId}"]`).forEach((btn) => {
              btn.classList.toggle("fav-active", isFav);
              btn.innerHTML = isFav ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>';
              btn.setAttribute("aria-label", isFav ? "Bỏ yêu thích" : "Thêm vào yêu thích");
            });
            if (el.favDialog?.open) renderFavDialog();
          }

          function updateFavoriteUI() {
            const hasFav = state.favorites.length > 0;
            el.favJumpBtn.classList.toggle("has-fav", hasFav);
            const icon = el.favJumpBtn.querySelector(".heart-char");
            if (icon) {
              icon.classList.toggle("fa-solid", hasFav);
              icon.classList.toggle("fa-regular", !hasFav);
            }
          }

          function openDish(dish) {
            window.location.href = `recipe.html?id=${dish.id}`;
          }

            const TRASH_ICON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`;

            function ensureFavHeadRow() {
              if (!el.favDialog) return null;
              let btn = el.favDialog.querySelector("#clearAllFavBtn");
              if (btn) return btn;
              const title = el.favDialog.querySelector("#favDialogTitle");
              if (!title) return null;
              const row = document.createElement("div");
              row.className = "fav-head-row";
              title.parentNode.insertBefore(row, title);
              row.appendChild(title);
              btn = document.createElement("button");
              btn.type = "button";
              btn.id = "clearAllFavBtn";
              btn.className = "clear-fav-btn";
              btn.textContent = "Xóa tất cả";
              btn.addEventListener("click", () => {
                state.favorites = [];
                saveFavorites();
                updateFavoriteUI();
                renderFavDialog();
              });
              row.appendChild(btn);
              return btn;
            }

            function renderFavDialog() {
              const clearBtn = ensureFavHeadRow();
              const favDishes = DISHES.filter((d) => state.favorites.includes(d.id));
              if (clearBtn) clearBtn.hidden = favDishes.length === 0;
              el.favList.innerHTML = "";
              if (favDishes.length === 0) {
                const empty = document.createElement("p");
                empty.className = "menu-meta";
                empty.textContent = "Bạn chưa lưu món yêu thích nào.";
                el.favList.appendChild(empty);
                return;
              }
              favDishes.forEach((d) => {
                const item = createMenuItem(d);
                const removeBtn = item.querySelector("[data-fav-id]");
                if (removeBtn) {
                  removeBtn.innerHTML = TRASH_ICON_SVG;
                  removeBtn.setAttribute("aria-label", `Xóa ${d.name} khỏi yêu thích`);
                  removeBtn.title = "Xóa khỏi yêu thích";
                }
                el.favList.appendChild(item);
              });
            }

            if (el.book) {
              el.prevPageBtn.addEventListener("click", () => goToLeaf(state.currentLeaf - 1));
              el.nextPageBtn.addEventListener("click", () => goToLeaf(state.currentLeaf + 1));
              el.restartBookBtn?.addEventListener("click", () => goToLeaf(1));

              document.addEventListener("keydown", (e) => {
                if (el.favDialog?.open) return;
                if (e.key === "ArrowRight") goToLeaf(state.currentLeaf + 1);
                else if (e.key === "ArrowLeft") goToLeaf(state.currentLeaf - 1);
              });

              let touchStartX = 0;
              el.book.addEventListener("touchstart", (e) => {
                touchStartX = e.changedTouches[0].clientX;
              }, { passive: true });
              el.book.addEventListener("touchend", (e) => {
                const dx = e.changedTouches[0].clientX - touchStartX;
                if (dx < -40) goToLeaf(state.currentLeaf + 1);
                else if (dx > 40) goToLeaf(state.currentLeaf - 1);
              }, { passive: true });
              renderBook();
            }

            function initExplore() {
              const ex = { search: "", category: "Tất cả", sort: "default", ingredients: new Set() };
              const cats = ["Tất cả", ...new Set(DISHES.map((d) => d.category))];
              const ING_GROUPS = [
                { label: "Thịt bò", keys: ["thịt bò", "xương ống bò", "bắp bò", "ba rọi bò", "thăn bò"] },
                { label: "Thịt heo", keys: ["thịt heo", "ba rọi heo", "sườn cốt lết", "giò heo", "bì heo", "nạc vai heo", "xương ống heo", "thịt ba rọi thái", "thịt nạc heo", "thịt thăn heo", "thịt xông khói"] },
                { label: "Thịt gà", keys: ["ức gà", "cánh gà", "đùi gà", "thịt gà"] },
                { label: "Tôm / Bạch tuộc", keys: ["tôm", "bạch tuộc"] },
                { label: "Cá hồi", keys: ["cá hồi"] },
                { label: "Trứng", keys: ["trứng"] },
                { label: "Phô mai", keys: ["phô mai", "mozzarella", "parmesan", "mascarpone"] },
                { label: "Bún / Phở / Mì", keys: ["bún tươi", "bún sợi", "bánh phở", "mì ramen", "mì ý", "spaghetti", "mì udon", "lá mì lasagna"] },
                { label: "Cơm / Gạo", keys: ["cơm trắng", "cơm dẻo", "gạo tấm", "gạo nhật", "bánh gạo"] },
                { label: "Bánh mì / Bánh tráng", keys: ["ổ bánh mì", "bánh mì nướng", "bánh tráng", "bánh quy"] },
                { label: "Bột làm bánh / chiên", keys: ["bột mì", "bột nếp", "bột bắp", "bột chiên"] },
                { label: "Rau xanh & Củ quả", keys: ["xà lách", "cải", "cà rốt", "cà chua", "khoai", "bí đỏ", "dưa leo", "giá đỗ", "hành tây", "kim chi", "đu đủ"] },
                { label: "Nấm & Đậu hũ", keys: ["nấm", "đậu hũ", "đậu đỏ"] },
                { label: "Rong biển & Mè", keys: ["rong biển", "mè trắng", "sốt mè"] },
                { label: "Hành / Tỏi / Gừng / Sả", keys: ["hành lá", "hành tím", "hành tây", "hành boa-rô", "tỏi", "gừng", "sả"] },
                { label: "Sữa / Kem / Bơ", keys: ["sữa", "kem tươi", "whipping", "bơ lạt", "nước cốt dừa"] },
                { label: "Trái cây tươi / ngâm", keys: ["đào ngâm", "cam vàng", "dâu tây", "quả bơ", "dưa hấu", "lê hàn quốc"] },
                { label: "Trà / Cà phê / Cacao", keys: ["trà đen", "hồng trà", "trà xanh", "matcha", "bột cà phê", "cà phê espresso", "bột cacao"] },
                { label: "Trân châu & Đường đen", keys: ["trân châu", "đường đen"] }
              ];
              const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
              const wordMatch = (text, key) => {
                const esc = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                return new RegExp(`(^|[^\\p{L}\\p{N}])${esc}(?=$|[^\\p{L}\\p{N}])`, "iu").test(text);
              };

              function renderIngredients() {
                if (!el.ingredientFilters) return;
                el.ingredientFilters.innerHTML = "";
                ING_GROUPS.forEach((grp) => {
                  const label = document.createElement("label");
                  label.className = "ing-chip";
                  const cb = document.createElement("input");
                  cb.type = "checkbox";
                  cb.checked = ex.ingredients.has(grp.label);
                  cb.addEventListener("change", () => {
                    if (cb.checked) ex.ingredients.add(grp.label);
                    else ex.ingredients.delete(grp.label);
                    if (el.clearIngBtn) el.clearIngBtn.hidden = ex.ingredients.size === 0;
                    renderGrid();
                  });
                  const span = document.createElement("span");
                  span.textContent = grp.label;
                  label.append(cb, span);
                  el.ingredientFilters.appendChild(label);
                });
              }

              el.toggleIngBtn?.addEventListener("click", () => {
                const open = el.ingredientFilters.hidden;
                el.ingredientFilters.hidden = !open;
                el.toggleIngBtn.setAttribute("aria-expanded", String(open));
              });

              el.clearIngBtn?.addEventListener("click", () => {
                ex.ingredients.clear();
                el.clearIngBtn.hidden = true;
                renderIngredients();
                renderGrid();
              });

              function renderCats() {
                el.categoryFilters.innerHTML = "";
                cats.forEach((c) => {
                  const btn = document.createElement("button");
                  btn.type = "button";
                  btn.className = `cat-btn${ex.category === c ? " active" : ""}`;
                  btn.textContent = c;
                  btn.addEventListener("click", () => {
                    ex.category = c;
                    renderCats();
                    renderGrid();
                  });
                  el.categoryFilters.appendChild(btn);
                });
              }

              function renderGrid() {
                const terms = ex.search
                  .split(",")
                  .map((t) => norm(t.trim()))
                  .filter(Boolean);

                let list = DISHES.filter((d) => {
                  const rawIngText = d.ingredients.join(" | ");
                  const hay = norm(d.name);
                  const okSearch = terms.length === 0 || terms.every((t) => hay.includes(t));
                  const okCat = ex.category === "Tất cả" || d.category === ex.category;
                  const okIng = [...ex.ingredients].every((lbl) => {
                    const grp = ING_GROUPS.find((g) => g.label === lbl);
                    return grp && grp.keys.some((k) => wordMatch(rawIngText, k));
                  });
                  return okSearch && okCat && okIng;
                });
                if (ex.sort === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "vi"));
                else if (ex.sort === "time-asc") list = [...list].sort((a, b) => a.time - b.time);

                el.dishGrid.innerHTML = "";
                if (list.length === 0) {
                  const empty = document.createElement("p");
                  empty.className = "menu-meta dish-empty";
                  empty.textContent = "Không tìm thấy món ăn phù hợp với từ khóa hoặc nguyên liệu vừa nhập.";
                  el.dishGrid.appendChild(empty);
                  return;
                }
                list.forEach((dish) => {
                  const isFav = state.favorites.includes(dish.id);
                  const card = document.createElement("article");
                  card.className = "dish-card";
                  card.innerHTML = `<img class="dish-card-img" src="${dish.image}" alt="${dish.name}" loading="lazy" decoding="async" />`;

                  const body = document.createElement("div");
                  body.className = "dish-card-body";
                  body.innerHTML = `
                    <h3>${dish.name}</h3>
                    <p class="menu-meta">${dish.category} • ${dish.time} phút</p>
                    <p class="menu-desc">${dish.description}</p>
                  `;

                  const actions = document.createElement("div");
                  actions.className = "menu-actions";
                  const rBtn = document.createElement("button");
                  rBtn.type = "button";
                  rBtn.className = "mini-btn";
                  rBtn.textContent = "Xem công thức";
                  rBtn.addEventListener("click", () => openDish(dish));

                  const fBtn = document.createElement("button");
                  fBtn.type = "button";
                  fBtn.dataset.favId = String(dish.id);
                  fBtn.className = `mini-btn${isFav ? " fav-active" : ""}`;
                  fBtn.setAttribute("aria-label", isFav ? "Bỏ yêu thích" : "Thêm vào yêu thích");
                  fBtn.innerHTML = isFav ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>';
                  fBtn.addEventListener("click", () => {
                    toggleFavorite(dish.id, fBtn);
                  });

                  actions.append(rBtn, fBtn);
                  body.appendChild(actions);
                  card.appendChild(body);
                  el.dishGrid.appendChild(card);
                });
              }

              el.searchInput?.addEventListener("input", (e) => {
                ex.search = e.target.value;
                renderGrid();
              });
              const sortTrigger = document.getElementById("sortTrigger");
              const sortMenu = document.getElementById("sortMenu");
              const sortLabel = document.getElementById("sortLabel");
              const closeSortMenu = () => {
                if (!sortMenu || !sortTrigger) return;
                sortMenu.hidden = true;
                sortTrigger.setAttribute("aria-expanded", "false");
              };
              sortTrigger?.addEventListener("click", (e) => {
                e.stopPropagation();
                const open = sortMenu.hidden;
                sortMenu.hidden = !open;
                sortTrigger.setAttribute("aria-expanded", String(open));
              });
              sortMenu?.querySelectorAll(".sort-option").forEach((opt) => {
                opt.addEventListener("click", () => {
                  ex.sort = opt.dataset.value;
                  if (sortLabel) sortLabel.textContent = opt.textContent;
                  sortMenu.querySelectorAll(".sort-option").forEach((o) => {
                    const active = o === opt;
                    o.classList.toggle("active", active);
                    o.setAttribute("aria-selected", String(active));
                  });
                  closeSortMenu();
                  renderGrid();
                });
              });
              document.addEventListener("click", (e) => {
                if (el.sortSelect && !el.sortSelect.contains(e.target)) closeSortMenu();
              });
              document.addEventListener("keydown", (e) => {
                if (e.key === "Escape") closeSortMenu();
              });
              renderCats();
              renderIngredients();
              renderGrid();
            }

            if (el.dishGrid) initExplore();

            function initHeroCarousel() {
              const featured = [1, 30, 9, 11, 12, 7].map((id) => DISHES.find((d) => d.id === id)).filter(Boolean);
              const cards = featured.map((dish) => {
                const card = document.createElement("div");
                card.className = "mobius-card";
                card.innerHTML = `<img src="${dish.image}" alt="${dish.name}" />`;
                el.heroTrack.appendChild(card);
                return card;
              });

              let phase = 0;
              let rafId = null;
              let isVisible = true;
              const ampY = window.innerWidth < 768 ? 34 : 56;

              function tick() {
                if (!isVisible) {
                  rafId = null;
                  return;
                }
                const maxX = Math.max(240, window.innerWidth * 0.54);
                phase = (phase + 0.0012) % 1;
                cards.forEach((card, i) => {
                  const u = (phase + i / cards.length) % 1;
                  const p = u * 2 - 1;
                  const x = p * maxX;
                  const y = Math.sin(p * Math.PI * 1.4) * ampY;
                  const rotZ = Math.cos(p * Math.PI * 1.4) * 7;
                  const center = 1 - Math.abs(p);
                  const scale = 0.62 + Math.pow(center, 2.2) * 0.68;

                  card.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)}) rotate(${rotZ.toFixed(1)}deg)`;
                  card.style.opacity = Math.min(1, center * 2.1).toFixed(2);
                  card.style.zIndex = String(Math.round(center * 100));
                });
                rafId = requestAnimationFrame(tick);
              }

              const heroEl = el.heroTrack.closest(".hero");
              if (heroEl && "IntersectionObserver" in window) {
                const obs = new IntersectionObserver(([entry]) => {
                  isVisible = entry.isIntersecting;
                  heroEl.classList.toggle("is-offscreen", !isVisible);
                  if (isVisible && rafId === null) rafId = requestAnimationFrame(tick);
                }, { threshold: 0.05 });
                obs.observe(heroEl);
              }

              rafId = requestAnimationFrame(tick);
            }

            if (el.heroTrack) initHeroCarousel();

            function initRecipePage() {
              const titleEl = document.getElementById("recipeTitle");
              if (!titleEl) return;

              const params = new URLSearchParams(window.location.search);
              const id = Number(params.get("id"));
              const dish = DISHES.find((d) => d.id === id) || DISHES[0];
              document.title = `${dish.name} — Foodie`;

              const CALORIES_BY_ID = {
                1: 450, 2: 620, 3: 420, 4: 180, 5: 520, 6: 240, 7: 140, 8: 310, 9: 380, 10: 580,
                11: 640, 12: 360, 13: 190, 14: 510, 17: 340, 18: 690, 19: 560, 20: 540,
                21: 260, 22: 210, 23: 160, 24: 290, 25: 490, 26: 410, 27: 470, 28: 350, 29: 330, 30: 590,
                31: 370, 32: 430, 33: 610, 34: 250, 35: 310, 36: 280, 37: 340, 38: 110
              };

              const imgEl = document.getElementById("recipeImg");
              imgEl.src = dish.image;
              imgEl.alt = dish.name;
              document.getElementById("recipeCategory").textContent = dish.category;
              document.getElementById("recipeTime").innerHTML = `<i class="fa-regular fa-clock" aria-hidden="true"></i> ${dish.time} phút`;
              document.getElementById("recipeCalories").innerHTML = `<i class="fa-solid fa-fire-flame-curved" aria-hidden="true"></i> ~${CALORIES_BY_ID[dish.id] || 350} kcal`;
              titleEl.textContent = dish.name;
              document.getElementById("recipeDesc").textContent = dish.description;

              const ingEl = document.getElementById("recipeIngredients");
              dish.ingredients.forEach((item) => {
                const li = document.createElement("li");
                const label = document.createElement("label");
                label.className = "ing-check";
                const cb = document.createElement("input");
                cb.type = "checkbox";
                const span = document.createElement("span");
                span.textContent = item;
                label.append(cb, span);
                li.appendChild(label);
                ingEl.appendChild(li);
              });

              const stepsEl = document.getElementById("recipeSteps");
              dish.steps.forEach((step) => {
                const li = document.createElement("li");
                li.textContent = step;
                stepsEl.appendChild(li);
              });

              const favBtn = document.getElementById("recipeFavBtn");
              favBtn.dataset.favId = String(dish.id);
              const syncRecipeFav = () => {
                const isFav = state.favorites.includes(dish.id);
                favBtn.classList.toggle("fav-active", isFav);
                favBtn.innerHTML = isFav ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>';
                favBtn.setAttribute("aria-label", isFav ? "Bỏ yêu thích" : "Thêm vào yêu thích");
              };
              syncRecipeFav();
              favBtn.addEventListener("click", () => {
                toggleFavorite(dish.id, favBtn);
                syncRecipeFav();
              });

              document.getElementById("printRecipeBtn")?.addEventListener("click", () => window.print());

              const backBtn = document.getElementById("backBtn");
              backBtn?.addEventListener("click", (e) => {
                if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
                  e.preventDefault();
                  history.back();
                }
              });

              const relatedGrid = document.getElementById("relatedGrid");
              const related = DISHES.filter((d) => d.category === dish.category && d.id !== dish.id).slice(0, 3);
              related.forEach((item) => {
                const card = document.createElement("article");
                card.className = "dish-card";
                card.innerHTML = `
                  <img class="dish-card-img" src="${item.image}" alt="${item.name}" loading="lazy" decoding="async" />
                  <div class="dish-card-body">
                    <h3>${item.name}</h3>
                    <p class="menu-meta">${item.time} phút</p>
                    <p class="menu-desc">${item.description}</p>
                    <div class="menu-actions">
                      <a href="recipe.html?id=${item.id}" class="mini-btn" style="text-decoration:none">Xem công thức</a>
                    </div>
                  </div>
                `;
                relatedGrid.appendChild(card);
              });
            }

            initRecipePage();

            let randomDialog = null;
            let currentRandomId = null;

            function pickRandomDish() {
              const pool = DISHES.length > 1 && currentRandomId !== null
                ? DISHES.filter((d) => d.id !== currentRandomId)
                : DISHES;
              return pool[Math.floor(Math.random() * pool.length)];
            }

            function renderRandomDialog(dish) {
              if (!randomDialog) {
                randomDialog = document.createElement("dialog");
                randomDialog.className = "recipe-dialog random-dish-dialog";
                randomDialog.setAttribute("aria-label", "Gợi ý món ăn hôm nay");
                randomDialog.innerHTML = `
                  <div class="dialog-card">
                    <button type="button" class="close-btn" id="closeRandomDialogBtn" aria-label="Đóng">✕</button>
                    <div class="dialog-hero random-hero">
                      <img id="randomDishImg" src="" alt="" />
                    </div>
                    <div class="dialog-body">
                      <div class="dialog-meta">
                        <span class="badge" id="randomDishCat"></span>
                        <span class="stats" id="randomDishTime"></span>
                      </div>
                      <h2 id="randomDishTitle"></h2>
                      <p class="dialog-desc" id="randomDishDesc"></p>
                      <div class="random-actions">
                        <button type="button" class="random-reroll-btn" id="rerollDishBtn">Đổi món khác</button>
                        <a href="#" class="random-view-btn" id="viewRandomDishBtn">Xem công thức</a>
                      </div>
                    </div>
                  </div>
                `;
                document.body.appendChild(randomDialog);
                randomDialog.querySelector("#closeRandomDialogBtn").addEventListener("click", () => randomDialog.close());
                randomDialog.querySelector("#rerollDishBtn").addEventListener("click", () => {
                  renderRandomDialog(pickRandomDish());
                });
                randomDialog.addEventListener("click", (e) => {
                  if (e.target === randomDialog) randomDialog.close();
                });
              }

              currentRandomId = dish.id;
              const img = randomDialog.querySelector("#randomDishImg");
              img.src = dish.image;
              img.alt = dish.name;
              randomDialog.querySelector("#randomDishCat").textContent = dish.category;
              randomDialog.querySelector("#randomDishTime").textContent = `${dish.time} phút`;
              randomDialog.querySelector("#randomDishTitle").textContent = dish.name;
              randomDialog.querySelector("#randomDishDesc").textContent = dish.description;
              randomDialog.querySelector("#viewRandomDishBtn").href = `recipe.html?id=${dish.id}`;
            }

            el.randomDishBtn?.addEventListener("click", () => {
              renderRandomDialog(pickRandomDish());
              randomDialog.showModal();
            });
            el.favJumpBtn.addEventListener("click", () => {
              renderFavDialog();
              el.favDialog.showModal();
            });
            el.closeFavDialogBtn.addEventListener("click", () => el.favDialog.close());
            el.favDialog.addEventListener("click", (e) => {
              if (e.target === el.favDialog) el.favDialog.close();
            });

            const headerEl = document.querySelector(".header");
            const mainNav = document.querySelector(".main-nav");
            const aboutEl = document.getElementById("about");
            const aboutNav = document.querySelector('.main-nav a[href$="#about"]');
            const bookEl = document.getElementById("bookSection");
            const bookNav = document.querySelector('.main-nav a[href$="#bookSection"]');
            const pageNav = document.querySelector(".main-nav .nav-link.active");

            let navPill = null;
            if (mainNav) {
              navPill = document.createElement("span");
              navPill.className = "nav-pill";
              navPill.setAttribute("aria-hidden", "true");
              mainNav.prepend(navPill);
            }

            function moveNavPill() {
              if (!navPill || !mainNav) return;
              const active = mainNav.querySelector(".nav-link.active");
              if (!active) {
                navPill.style.opacity = "0";
                return;
              }
              navPill.style.opacity = "1";
              navPill.style.width = `${active.offsetWidth}px`;
              navPill.style.height = `${active.offsetHeight}px`;
              navPill.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
            }

            if (headerEl) {
              let ticking = false;
              let lastScrolled = false;
              let lastNavTarget = pageNav;
              let pillTimer = null;
              const updateHeader = () => {
                ticking = false;
                const y = window.scrollY;
                const next = lastScrolled ? y > 12 : y > 40;
                if (next !== lastScrolled) {
                  lastScrolled = next;
                  headerEl.classList.toggle("is-scrolled", next);
                  clearTimeout(pillTimer);
                  pillTimer = setTimeout(moveNavPill, 340);
                }
                let target = pageNav;
                if (aboutEl && aboutNav && aboutNav !== pageNav && aboutEl.getBoundingClientRect().top < window.innerHeight * 0.75) {
                  target = aboutNav;
                } else if (bookEl && bookNav && bookNav !== pageNav && bookEl.getBoundingClientRect().top < window.innerHeight * 0.45) {
                  target = bookNav;
                }
                if (target !== lastNavTarget) {
                  lastNavTarget?.classList.remove("active");
                  target?.classList.add("active");
                  lastNavTarget = target;
                  moveNavPill();
                }
              };
              window.addEventListener("scroll", () => {
                if (!ticking) {
                  ticking = true;
                  requestAnimationFrame(updateHeader);
                }
              }, { passive: true });
              window.addEventListener("resize", moveNavPill);
              if (document.fonts?.ready) document.fonts.ready.then(moveNavPill);
              requestAnimationFrame(moveNavPill);
              updateHeader();
            }

            updateFavoriteUI();
          }

          if (typeof module !== "undefined") {
            module.exports = { DISHES, loadFavorites, saveFavorites };
          }
