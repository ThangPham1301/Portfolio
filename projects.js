const root = "https://github.com/ThangPham1301/";
const projects = [
  {
    title: "INNOIR Streetwear",
    type: ["PBL6 · Fashion retail", "PBL6 · Bán lẻ thời trang"],
    role: "Full-stack",
    stack: ["Flutter", "React", "FastAPI", "Supabase"],
    brief: [
      "I worked on INNOIR’s Flutter app for shoppers and staff. I also updated the API to refund the amount paid for each returned item, even when shoppers used several vouchers.",
      "Mình phát triển ứng dụng Flutter cho khách hàng và nhân viên INNOIR. Mình cũng điều chỉnh API để khách được hoàn đúng số tiền đã trả cho từng món, kể cả khi dùng nhiều mã giảm giá.",
    ],
    work: [
      [
        "I connected the Flutter app to the authentication API and built screens for browsing products, placing orders and tracking returns.",
        "Mình kết nối ứng dụng Flutter với API xác thực, xây dựng màn hình xem sản phẩm, đặt hàng và theo dõi đổi trả.",
      ],
      [
        "I updated how the backend combines discounts. A voucher applies to the remaining eligible amount, so a partial refund reflects what the customer actually paid for that item.",
        "Mình sửa cách backend áp dụng nhiều mã ưu đãi. Mỗi mã chỉ giảm trên phần giá trị còn lại đủ điều kiện, nên khi trả một món, khách được hoàn theo số tiền thực trả cho món đó.",
      ],
      [
        "I worked on role-based navigation for staff and made it easier for store owners to review suggested prices.",
        "Mình xây dựng luồng điều hướng theo vai trò cho nhân viên và đơn giản hóa màn hình duyệt giá đề xuất cho chủ cửa hàng.",
      ],
    ],
    repos: [],
    commits: [],
    id: "innoir",
    period: "09 – 12 / 2026",
    flow: [
      ["Flutter · React", "Cart & checkout", "Giỏ hàng và thanh toán"],
      ["FastAPI", "Pricing & returns", "Tính giá và hoàn tiền"],
      ["Supabase", "Orders in PostgreSQL", "Đơn hàng trên PostgreSQL"],
    ],
    decision: [
      "A discount can cover one item, the cart or shipping. Separating those amounts lets the order summary explain each saving and keeps the refund calculation tied to the right item.",
      "Có mã giảm cho từng sản phẩm, có mã giảm cả giỏ hoặc phí vận chuyển. Tách riêng các khoản này giúp khách thấy mình tiết kiệm được bao nhiêu và giúp hệ thống tính đúng tiền hoàn cho từng món.",
    ],
  },
  {
    title: "Gói Huế",
    type: ["E-commerce", "Thương mại điện tử"],
    role: "Full-stack",
    stack: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL"],
    brief: [
      "A storefront for specialties from Huế. Shoppers can order, track a delivery and ask for help without creating an account.",
      "Cửa hàng đặc sản Huế. Khách có thể đặt hàng, tra cứu tình trạng giao hàng và gửi yêu cầu hỗ trợ mà không cần tạo tài khoản.",
    ],
    work: [
      [
        "I connected the Next.js checkout to Spring Boot endpoints and added PostgreSQL migrations for guest orders. Customers use an order number and a separate lookup code to reopen an order.",
        "Mình kết nối trang thanh toán Next.js với API Spring Boot và viết migration PostgreSQL cho đơn khách vãng lai. Khách mở lại đơn bằng mã đơn hàng và một mã tra cứu riêng.",
      ],
      [
        "I implemented cash on delivery and a VietQR demo, then added pricing rules based on schedules, stock and demand.",
        "Mình triển khai thanh toán khi nhận hàng và bản demo VietQR, sau đó bổ sung quy tắc định giá theo thời gian, tồn kho và nhu cầu.",
      ],
      [
        "I added a support thread to verified orders and an admin inbox for replies. I also worked on versioning store policies.",
        "Mình thêm luồng hỗ trợ trong đơn đã xác minh và hộp thư phản hồi cho quản trị viên. Mình cũng tham gia xây dựng chức năng quản lý phiên bản chính sách cửa hàng.",
      ],
    ],
    repos: [["TM-T", "TM-T"]],
    commits: [
      ["Guest checkout", "Đặt hàng", 0, "9c14bf13e88aec9b73a2a5ec3469a328411d1e0f"],
      ["Pricing", "Định giá", 0, "ca49872fa8b5b7ed56d9f77dd36453b44de29573"],
      ["Support", "Hỗ trợ", 0, "6e7a4f589248f0c4e9308407682cd83d972c3c3c"],
    ],
    id: "goi-hue",
    period: "11 / 2026",
    flow: [
      ["Next.js", "Guest cart", "Giỏ khách vãng lai"],
      ["Spring Boot", "Checkout & lookup", "Đặt và tra cứu đơn"],
      ["PostgreSQL", "Orders & support", "Đơn hàng và hỗ trợ"],
    ],
    decision: [
      "A shopper can return to an order with its number and a separate lookup code. Once verified, they can ask for help without creating an account.",
      "Khách nhập mã đơn và mã tra cứu riêng để xem lại đơn hàng. Sau khi xác minh, khách có thể gửi yêu cầu hỗ trợ mà không cần đăng ký tài khoản.",
    ],
  },
  {
    id: "welfare-erp",
    title: "Social Welfare ERP",
    titleVi: "ERP An sinh xã hội",
    type: ["Public services", "Dịch vụ công"],
    role: "Full-stack",
    stack: ["ERPNext", "Frappe", "Python", "JavaScript", "MariaDB"],
    brief: [
      "I built a workflow for ward staff to verify applications, submit batches for approval and record which benefits have been paid.",
      "Mình xây dựng quy trình để cán bộ phường xác minh hồ sơ, trình duyệt theo đợt và ghi nhận các khoản trợ cấp đã chi.",
    ],
    work: [
      [
        "I built the screening and verification workflow in Frappe. I also adapted the interface for Vietnamese-speaking staff and added a shared verification form for groups of applications.",
        "Mình xây dựng luồng rà soát và xác minh hồ sơ trên Frappe, Việt hóa giao diện và bổ sung biểu mẫu xác minh chung cho nhóm hồ sơ.",
      ],
      [
        "I added a batch action for finance staff. It counts pending payments, asks for confirmation and reports how many records were updated.",
        "Mình thêm chức năng xác nhận chi theo đợt cho cán bộ tài chính. Màn hình hiển thị số khoản đang chờ, yêu cầu xác nhận và báo số bản ghi đã cập nhật.",
      ],
    ],
    repos: [["CSHTTT · thang", "https://github.com/tuanhung-1/CSHTTT", "thang"]],
    commits: [
      ["Verification workflow", "Luồng xác minh", 0, "af773b2a681ccb824c72352088d1d6019dc25d96"],
      ["Batch confirmation", "Xác nhận chi theo đợt", 0, "3e91fd314a08d36879bb16c423fcebb87ca57226"],
    ],
    period: "11–12 / 2026",
    flow: [
      ["ERPNext", "Review the batch", "Rà soát đợt chi"],
      ["Frappe", "Check permissions", "Kiểm tra quyền"],
      ["MariaDB", "Update records", "Cập nhật hồ sơ"],
    ],
    decision: [
      "A single batch can contain both pending and confirmed payments. I reused the individual confirmation logic for each pending record, so repeating the action leaves previously confirmed records untouched.",
      "Một đợt có thể gồm cả khoản chờ xác nhận và khoản đã xác nhận. Mình dùng lại logic xác nhận từng khoản và chỉ xử lý các bản ghi đang chờ. Khi thao tác lặp lại, các khoản đã xác nhận vẫn giữ nguyên.",
    ],
  },
  {
    title: "Document Q&A",
    type: ["Document search", "Tra cứu văn bản"],
    role: "Full-stack",
    stack: ["React", "Django", "ChromaDB", "OCR"],
    brief: [
      "A chat workspace where teams can upload, share and ask questions about Vietnamese administrative documents.",
      "Không gian làm việc để các nhóm tải lên, chia sẻ và đặt câu hỏi về văn bản hành chính tiếng Việt.",
    ],
    work: [
      [
        "I built the React chat flow for uploading files, selecting shared documents and evaluating conversations.",
        "Mình xây dựng luồng trò chuyện bằng React để tải tệp, chọn tài liệu được chia sẻ và đánh giá hội thoại.",
      ],
      [
        "I worked on the Django chat and retrieval services. To make scanned documents searchable, I added OCR layout extraction, VietOCR integration and text splitting for Vietnamese administrative documents.",
        "Mình phát triển dịch vụ trò chuyện và truy xuất trên Django, tích hợp OCR để đọc bố cục, kết nối VietOCR và chia đoạn văn bản hành chính tiếng Việt.",
      ],
      [
        "I wrote tests for permissions, extracted fields, document indexing and the chat interface.",
        "Mình viết kiểm thử cho phân quyền, trường dữ liệu trích xuất, lập chỉ mục tài liệu và giao diện trò chuyện.",
      ],
    ],
    repos: [
      ["Frontend", "RAG_FE_QLDA01"],
      ["Backend", "RAG_BE_QLDA01"],
    ],
    commits: [
      ["Chat UI", "Giao diện chat", 0, "258ef6fbb33e758e759d6cacd2c884a259de91e5"],
      ["OCR", "OCR", 1, "40e3aba62a39e3ed86eaa04b36bcdb34db5ed411"],
      ["Tests", "Kiểm thử", 1, "ed52195eedba6fdbd063107cb88cccdae8bb670f"],
    ],
    id: "document-qa",
    period: "04 – 05 / 2026",
    flow: [
      ["React", "Select a document", "Chọn tài liệu"],
      ["Django · OCR", "Extract text & layout", "Đọc chữ và bố cục"],
      ["ChromaDB", "Retrieve passages", "Truy xuất đoạn văn"],
    ],
    decision: [
      "Page layout matters for scanned forms. Keeping the position of each line during OCR helps associate a field with the correct value before indexing the document.",
      "Với biểu mẫu quét, vị trí của từng dòng giúp ghép tên trường với giá trị tương ứng. Mình giữ thông tin vị trí khi nhận dạng ký tự trước khi lập chỉ mục.",
    ],
  },
  {
    title: "Spotify Mini",
    type: ["Music app", "Ứng dụng nghe nhạc"],
    role: "Mobile & API",
    stack: ["React Native", "Expo", "Express", "MongoDB"],
    brief: [
      "A mobile music library with editable playlists, custom covers and tools for artists.",
      "Thư viện nhạc di động hỗ trợ chỉnh sửa playlist, tải ảnh bìa và quản lý nội dung nghệ sĩ.",
    ],
    work: [
      [
        "I built screens for the home feed and library, added artist following and connected the player to artist and playlist pages.",
        "Mình làm màn hình trang chủ và thư viện, thêm tính năng theo dõi nghệ sĩ và điều hướng từ trình phát đến trang nghệ sĩ, playlist.",
      ],
      [
        "I connected playlist and album screens to Express controllers, added custom cover uploads and worked on the artist dashboard.",
        "Mình kết nối màn hình playlist và album với các controller Express, thêm tính năng tải ảnh bìa và phát triển bảng điều khiển nghệ sĩ.",
      ],
    ],
    repos: [["Spotify-Mini", "https://github.com/leminhkhai345/Spotify-Mini"]],
    commits: [
      ["Playlists", "Playlist", 0, "329f17624ed1c320d8ac52e4294af3fd293fdd29"],
      ["Artist dashboard", "Trang nghệ sĩ", 0, "8673b798bb4b5d5efd2a4f8c4c7150b82d5f458e"],
    ],
    id: "spotify-mini",
    period: "04 – 05 / 2026",
    flow: [
      ["React Native", "Library & playlists", "Thư viện và playlist"],
      ["Express", "Playlist API", "API playlist"],
      ["MongoDB", "Collection data", "Dữ liệu thư viện"],
    ],
    decision: [
      "The library and the playlist editor share playlist state. An edit can appear in the library without asking the listener to reload it.",
      "Thư viện và màn hình chỉnh sửa dùng chung trạng thái playlist. Nhờ đó, thay đổi có thể hiển thị ngay trong thư viện mà người nghe không cần tự tải lại.",
    ],
  },
  {
    title: "GrabTutor",
    type: ["Education", "Giáo dục"],
    role: "Frontend",
    stack: ["React", "Tailwind CSS", "WebSocket"],
    brief: [
      "A tutoring marketplace where students review tutor offers, chat and follow course lessons.",
      "Nền tảng kết nối gia sư để học viên xem đề nghị dạy học, trao đổi và theo dõi bài học.",
    ],
    work: [
      [
        "I built React screens for reviewing tutor bids, accepting an offer and managing course lessons.",
        "Mình xây dựng giao diện React để xem đề nghị từ gia sư, chấp nhận đề nghị và quản lý bài học.",
      ],
      [
        "I connected chat and notification components to real-time updates and worked on the admin reporting interface.",
        "Mình kết nối cửa sổ chat và thông báo với dữ liệu thời gian thực, đồng thời phát triển giao diện quản lý báo cáo.",
      ],
    ],
    repos: [["FE_GrabTutor", "FE_GrabTutor"]],
    commits: [["React screens", "Giao diện React", 0, "657cce07b7c1e187a148f6d4f140ef23aec9ec9f"]],
    id: "grabtutor",
    period: "10 – 12 / 2025",
    flow: [
      ["React", "Review bids", "Xem đề nghị"],
      ["REST API", "Accept a tutor", "Chọn gia sư"],
      ["WebSocket", "Chat & updates", "Chat và thông báo"],
    ],
    decision: [
      "Accepting one offer deactivates the others. I added a confirmation step so a student can review that consequence before choosing a tutor.",
      "Khi học viên nhận một đề nghị, các đề nghị còn lại sẽ hết hiệu lực. Mình thêm bước xác nhận để học viên có thể xem lại trước khi chọn gia sư.",
    ],
  },
  {
    title: "Smart Attendance",
    type: ["Attendance & IoT", "Chấm công và IoT"],
    role: "Mobile",
    stack: ["React Native", "Expo", "MQTT"],
    brief: [
      "An office control panel inside a mobile attendance app. Staff can check the connection and control a fan and a door.",
      "Bảng điều khiển văn phòng trong ứng dụng chấm công, cho phép kiểm tra kết nối và điều khiển quạt, cửa.",
    ],
    work: [
      [
        "My part of the team’s attendance project was the Smart Office screen. I added it to the React Native navigation and built separate controls for a fan and door.",
        "Trong dự án chấm công của nhóm, mình phụ trách màn hình Smart Office. Mình thêm màn hình vào luồng điều hướng React Native và làm bộ điều khiển riêng cho quạt và cửa.",
      ],
      [
        "I integrated MQTT to send commands and display incoming device state, connection changes and errors.",
        "Mình tích hợp MQTT để gửi lệnh, hiển thị trạng thái thiết bị, thay đổi kết nối và thông báo lỗi.",
      ],
    ],
    repos: [["Mobile app", "FE_PBL5_Original"]],
    commits: [["MQTT integration", "Tích hợp MQTT", 0, "ea3fa7ff54f79a6830a235c337b96f22ae47a14a"]],
    id: "smart-office",
    period: "06 / 2026",
    flow: [
      ["React Native", "Staff controls", "Bảng điều khiển"],
      ["MQTT", "Device commands", "Lệnh điều khiển"],
      ["Smart Office", "Device state", "Trạng thái thiết bị"],
    ],
    decision: [
      "A button press sends a command. A separate status message tells the app what the device is doing, so the interface can distinguish a lost connection from a device that is off.",
      "Nhấn nút sẽ gửi lệnh. Ứng dụng nhận trạng thái thiết bị qua một thông điệp riêng, nhờ đó có thể phân biệt thiết bị đang tắt với thiết bị bị mất kết nối.",
    ],
  },
];
