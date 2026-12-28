const root = "https://github.com/ThangPham1301/";
const projects = [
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
  },
  {
    title: "Smart Office",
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
  },
];
const $ = (s) => document.querySelector(s);
const icon = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
const markup = [
  "",
  '<path d="M13 7h23l10 10v22H13zM36 7v11h10M20 24h14M20 31h9M8 14H5v33h30v-3"/><circle cx="41" cy="36" r="8"/><path d="m47 42 6 6"/>',
  '<path d="M9 25v7m6-13v19m6-26v32m6-37v42m6-35v28m6-24v21m6-17v13m6-9v4"/>',
  '<path d="M4 21 28 9l24 12-24 12zM14 27v12q13 12 28 0V27m9-5v17"/>',
  '<path d="M10 47V16l18-9 18 9v31M5 47h46M22 47V34h12v13M17 22q11-10 22 0m-17 5q6-6 12 0"/>',
];
let lang = 0;
try {
  lang = Number(localStorage.getItem("thang-language") === "vi");
} catch {}
const t = (en, vi) => (lang ? vi : en);
const dialog = $("#detail");
const tags = (p) =>
  '<div class="tags">' + p.stack.map((x) => "<span>" + x + "</span>").join("") + "</div>";
const repo = (path) => (path.startsWith("https:") ? path : root + path);
const translatable = [...document.querySelectorAll("[data-vi]")];
translatable.forEach((el) => (el.dataset.en = el.textContent));
function render() {
  document.documentElement.lang = t("en", "vi");
  translatable.forEach((el) => (el.textContent = el.dataset[t("en", "vi")]));
  $("#lang").innerHTML = t("EN <i>/</i> <span>VI</span>", "<span>EN</span> <i>/</i> VI");
  $("#lang").setAttribute("aria-label", t("Chuyển sang tiếng Việt", "Switch to English"));
  $("#close").setAttribute("aria-label", t("Close", "Đóng"));
  $("#projects").innerHTML = projects
    .map(
      (p, i) =>
        '<article class="project p' +
        i +
        '">' +
        (i
          ? '<div class="badge"><svg viewBox="0 0 56 56">' + markup[i] + "</svg></div>"
          : '<div class="photo"><img src="assets/goi-hue.jpg" alt="' +
            t("Gói Huế tea and sesame sweets", "Trà và mè xửng Gói Huế") +
            '"></div>') +
        '<div class="copy"><div class="meta">' +
        p.type[lang] +
        " <b>·</b> " +
        p.role +
        "</div><h3>" +
        p.title +
        "</h3><p>" +
        p.brief[lang] +
        "</p>" +
        tags(p) +
        '<button data-case="' +
        i +
        '" aria-haspopup="dialog" aria-label="' +
        t("View project", "Xem dự án") +
        " " +
        p.title +
        '">' +
        t("View project", "Xem dự án") +
        icon("arrow") +
        "</button></div></article>",
    )
    .join("");
}
function openCase(i) {
  const p = projects[i];
  $("#case").innerHTML =
    '<div class="meta">' +
    p.type[lang] +
    " · " +
    p.role +
    '</div><h2 id="case-title">' +
    p.title +
    "</h2>" +
    tags(p) +
    "<p>" +
    p.brief[lang] +
    "</p><h3>" +
    t("My contributions", "Phần mình thực hiện") +
    "</h3><ul>" +
    p.work.map((row) => "<li>" + row[lang] + "</li>").join("") +
    "</ul><h3>" +
    t("Selected commits", "Commit tiêu biểu") +
    '</h3><div class="commits">' +
    p.commits
      .map(
        (c) =>
          '<a class="textlink" href="' +
          repo(p.repos[c[2]][1]) +
          "/commit/" +
          c[3] +
          '">' +
          c[lang] +
          icon("arrow") +
          "</a>",
      )
      .join("") +
    '</div><div class="links">' +
    p.repos
      .map(
        ([name, path]) =>
          '<a class="button bright" href="' + repo(path) + '">' + icon("github") + name + "</a>",
      )
      .join("") +
    "</div>";
  dialog.showModal();
  dialog.scrollTop = 0;
}
$("#projects").onclick = (e) => {
  const btn = e.target.closest("[data-case]");
  if (btn) openCase(+btn.dataset.case);
};
$("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
$("#lang").onclick = () => {
  lang = 1 - lang;
  render();
  try {
    localStorage.setItem("thang-language", t("en", "vi"));
  } catch {}
};
function menu(open) {
  $("#menu").setAttribute("aria-expanded", open);
  $("#nav").classList.toggle("open", open);
}
$("#menu").onclick = () => menu(!$("#nav").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
render();
