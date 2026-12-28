// Each diagram follows one product interaction across three stages.
const facets = {
  "welfare-erp": {
    work: [
      ["Application review", "Rà soát hồ sơ"],
      ["Batch confirmation", "Xác nhận chi theo đợt"],
    ],
    steps: [
      [
        "Finance staff open an approved batch. The form counts the payments that still need confirmation.",
        "Cán bộ tài chính mở đợt đã được phê duyệt. Biểu mẫu đếm các khoản còn chờ xác nhận chi.",
      ],
      [
        "The server checks the user's role and the batch status again before accepting the request.",
        "Máy chủ kiểm tra lại vai trò của người dùng và trạng thái phê duyệt của đợt trước khi xử lý.",
      ],
      [
        "Only pending records are updated. The interface reports the count and disables the action once the pending list is empty.",
        "Hệ thống chỉ cập nhật các khoản đang chờ. Giao diện báo số khoản đã xác nhận và khóa thao tác khi danh sách chờ trống.",
      ],
    ],
  },
  innoir: {
    work: [
      ["Mobile storefront", "Mua sắm trên di động"],
      ["Vouchers & refunds", "Ưu đãi và hoàn tiền"],
      ["Staff tools", "Công cụ cho nhân viên"],
    ],
    steps: [
      [
        "A shopper selects a size and combines a product voucher with a shipping offer. Try switching either offer in the cart above.",
        "Khách chọn kích cỡ, áp mã giảm giá áo và mã miễn phí vận chuyển. Bạn có thể thử bật từng ưu đãi trong giỏ hàng phía trên.",
      ],
      [
        "The API checks which items each voucher covers, then applies it to the remaining eligible amount. Shipping is calculated separately.",
        "API xác định sản phẩm đủ điều kiện và áp dụng từng mã trên phần giá trị còn lại. Phí vận chuyển được tính riêng.",
      ],
      [
        "The order records how much was paid for each item. A partial return uses that amount instead of the original list price.",
        "Đơn hàng lưu số tiền thực trả cho từng món. Khi khách trả một phần đơn, hệ thống dùng con số đó để tính tiền hoàn.",
      ],
    ],
  },
  "goi-hue": {
    work: [
      ["Guest checkout", "Đặt hàng nhanh"],
      ["Payment & pricing", "Thanh toán và định giá"],
      ["After-sales support", "Hỗ trợ sau bán hàng"],
    ],
    steps: [
      [
        "A guest picks a quantity, enters delivery details and chooses cash on delivery or the VietQR demo.",
        "Khách chọn số lượng, nhập thông tin giao hàng và chọn trả tiền khi nhận hàng hoặc thử VietQR.",
      ],
      [
        "The API creates the order. A returning shopper presents both the order number and a separate lookup code.",
        "API tạo đơn hàng. Khi quay lại, khách cung cấp cả mã đơn hàng và mã tra cứu riêng.",
      ],
      [
        "The order and its support thread stay linked. Staff can review the purchase while answering a question.",
        "Đơn hàng được liên kết với hội thoại hỗ trợ để nhân viên có thể xem lại giao dịch khi trả lời khách.",
      ],
    ],
  },
  "document-qa": {
    work: [
      ["Shared workspace", "Không gian chung"],
      ["Vietnamese OCR", "Nhận dạng tiếng Việt"],
      ["Verification", "Kiểm thử"],
    ],
    steps: [
      [
        "The user uploads a scan or selects a shared document, then asks a question within that document.",
        "Người dùng tải bản quét lên hoặc chọn tài liệu được chia sẻ rồi đặt câu hỏi trong phạm vi tài liệu đó.",
      ],
      [
        "For scans, the backend extracts the page layout and uses VietOCR to read text before splitting it into passages.",
        "Với bản quét, backend phân tích bố cục trang, dùng VietOCR để đọc chữ rồi chia văn bản thành các đoạn.",
      ],
      [
        "ChromaDB retrieves relevant passages for the question. The preview above illustrates how a reader can check a source page.",
        "ChromaDB tìm các đoạn liên quan đến câu hỏi. Bản mô phỏng phía trên minh họa cách người đọc kiểm tra trang nguồn.",
      ],
    ],
  },
  "spotify-mini": {
    work: [
      ["Music library", "Thư viện nhạc"],
      ["Artist tools", "Công cụ nghệ sĩ"],
    ],
    steps: [
      [
        "A listener opens a playlist in the library and edits its details or chooses a custom cover.",
        "Người nghe mở playlist trong thư viện để sửa thông tin hoặc chọn ảnh bìa riêng.",
      ],
      [
        "The Express controller handles the playlist update and processes a cover upload when supplied.",
        "Controller của Express xử lý thay đổi playlist và tiếp nhận ảnh bìa nếu có.",
      ],
      [
        "MongoDB stores the playlist details. The app reflects the updated playlist in the library view.",
        "MongoDB lưu thông tin playlist. Ứng dụng hiển thị thay đổi trong thư viện.",
      ],
    ],
  },
  grabtutor: {
    work: [
      ["Tutor selection", "Chọn gia sư"],
      ["Real-time updates", "Cập nhật trực tiếp"],
    ],
    steps: [
      [
        "The student compares the offered fee, time and tutor profile before choosing a bid.",
        "Học viên so sánh học phí, giờ học và hồ sơ gia sư trước khi chọn đề nghị.",
      ],
      [
        "After confirmation the app submits the selected offer. The other bids for that request become inactive.",
        "Sau khi xác nhận, ứng dụng gửi đề nghị được chọn. Các đề nghị khác của yêu cầu đó hết hiệu lực.",
      ],
      [
        "The chat and notification components receive updates over WebSocket without reloading the page.",
        "Cửa sổ trò chuyện và mục thông báo nhận cập nhật qua WebSocket mà không cần tải lại trang.",
      ],
    ],
  },
  "smart-office": {
    work: [
      ["Office controls", "Điều khiển văn phòng"],
      ["MQTT integration", "Kết nối MQTT"],
    ],
    steps: [
      [
        "Staff open Smart Office and choose a fan or a door. The preview disables commands when disconnected.",
        "Nhân viên mở Smart Office rồi chọn quạt hoặc cửa. Khi mất kết nối, bản mô phỏng sẽ khóa các nút điều khiển.",
      ],
      [
        "The app publishes a command through MQTT. Sending the command and receiving the device state are separate events.",
        "Ứng dụng gửi lệnh qua MQTT. Gửi lệnh và nhận trạng thái từ thiết bị là hai sự kiện riêng biệt.",
      ],
      [
        "An incoming status message updates the control. Connection loss is displayed separately from an off state.",
        "Thông điệp trạng thái cập nhật nút điều khiển. Giao diện phân biệt thiết bị đang tắt và thiết bị mất kết nối.",
      ],
    ],
  },
};
const symbols = [
  '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h.1M9 6.5h.1M10 13l-2 2 2 2m4-4 2 2-2 2"/>',
  '<path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
  '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0018 0V5M3 12a9 3 0 0018 0"/>',
  '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 18h4M10 5h4"/>',
  '<circle cx="12" cy="12" r="3"/><path d="M6 6a8.5 8.5 0 000 12M18 6a8.5 8.5 0 010 12M4 3a12 12 0 000 18M20 3a12 12 0 010 18"/>',
];
const symbol = (i) => `<svg viewBox="0 0 24 24" aria-hidden="true">${symbols[i]}</svg>`;
let step = 0;
function architecture(p) {
  const visual = { "smart-office": [3, 4, 0], grabtutor: [0, 1, 4], "spotify-mini": [3, 1, 2] }[
    p.id
  ] || [0, 1, 2];
  return `<section class="study-block system" id="system"><div class="eyebrow"><i></i>01 · ${t("System flow", "Luồng xử lý")}</div>
 <h2>${t("How it works", "Kiến trúc hệ thống")}</h2>
 <div class="blueprint">
 <ol class="flow">${p.flow.map((v, n) => `<li><button data-step="${n}" aria-controls="explain" aria-pressed="${step === n}">${symbol(visual[n])}<strong>${v[0]}</strong><span>${v[lang + 1]}</span></button></li>`).join("")}</ol>
 <div class="insight"><span class="counter">0${step + 1} / 03</span><p id="explain" aria-live="polite">${facets[p.id].steps[step][lang]}</p>
 <button class="advance" aria-label="${t("Next step", "Bước tiếp theo")}">${icon("arrow")}</button></div></div></section>`;
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".flow button,.advance");
  if (!btn) return;
  step = btn.matches(".advance") ? (step + 1) % 3 : Number(btn.dataset.step);
  const id = $(".study-top .demo").dataset.demo;
  document
    .querySelectorAll(".flow button")
    .forEach((el, i) => el.setAttribute("aria-pressed", i === step));
  $(".counter").textContent = `0${step + 1} / 03`;
  $("#explain").textContent = facets[id].steps[step][lang];
  if (!document.documentElement.classList.contains("still"))
    $("#explain").animate(
      [
        { opacity: 0.25, transform: "translateY(5px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 240 },
    );
});
function renderSkills() {
  const groups = [
    [
      0,
      t("Web & mobile", "Web và di động"),
      "React · Next.js · TypeScript · Flutter · Dart · React Native · Expo",
      0,
    ],
    [1, "Backend", "FastAPI · Spring Boot · Django REST Framework · Frappe · Express · Node.js", 1],
    [
      2,
      t("Data & tools", "Dữ liệu và công cụ"),
      "PostgreSQL · MariaDB · Supabase · MongoDB · ChromaDB · Git · Docker",
      2,
    ],
  ];
  $("#capabilities").innerHTML = groups
    .map(
      ([ic, title, items, index]) =>
        `<a href="${href(projects[index])}" class="capability">${symbol(ic)}<h3>${title}</h3><p>${items}</p><span>${projectName(projects[index])} ${icon("arrow")}</span></a>`,
    )
    .join("");
}
