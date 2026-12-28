// Local illustrations of the product flows. No API calls or real transactions.
const state = {
  size: "M",
  product: true,
  shipping: false,
  qty: 1,
  method: "COD",
  ordered: false,
  q: 0,
  tab: 0,
  saved: [true, false, true],
  pick: 0,
  accepted: false,
  fan: true,
  door: false,
  online: true,
  confirmation: 0,
};
// Only discrete demo choices are carried between the gallery and its detail pages.
const choices = {
  size: ["S", "M", "L", "XL"],
  method: ["COD", "VietQR"],
  qty: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  q: [0, 1],
  confirmation: [0, 1, 2],
  tab: [0, 1, 2],
  pick: [0, 1],
};
function restoreChoices() {
  try {
    const saved = JSON.parse(sessionStorage.getItem("preview-choices"));
    if (!saved) return;
    for (const key of Object.keys(state)) {
      const value = saved[key];
      if (key === "saved") {
        if (Array.isArray(value) && value.length === 3 && value.every((x) => typeof x === "boolean"))
          state.saved = value;
      } else if ((choices[key] || [true, false]).includes(value)) state[key] = value;
    }
  } catch {}
}
restoreChoices();
addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  restoreChoices();
  try {
    lang = Number(localStorage.getItem("thang-language") === "vi");
  } catch {}
  render();
});
const money = (n) => new Intl.NumberFormat("vi-VN").format(n) + " ₫";
function control(action, label, pressed = null, attrs = "") {
  return `<button type="button" data-act="${action}" ${pressed !== null ? 'aria-pressed="' + pressed + '"' : ""} ${attrs}>${label}</button>`;
}
function teePrice() {
  const base = 450000,
    discount = state.product ? 45000 : 0;
  return { base, discount, net: base - discount };
}
function refundExample() {
  return `<details class="refund" open><summary>${t("What if I return the T-shirt?", "Nếu mình trả lại áo thì sao?")}</summary>
 <dl><div><dt>${t("Original price", "Giá gốc")}</dt><dd>${money(teePrice().base)}</dd></div><div><dt>${t("Item discount", "Giảm giá áo")}</dt><dd id="discount"></dd></div><div><dt>${t("Sample item refund", "Tiền hoàn cho áo (mẫu)")}</dt><dd id="due"></dd></div></dl>
 <small>${t("Shipping is separate from the item refund. Try switching the voucher on and off.", "Phí vận chuyển được tính riêng với tiền hoàn cho áo. Thử bật và tắt mã giảm giá.")}</small>
 <button class="voucher" type="button" aria-pressed="${state.product}">${t("10% voucher", "Mã giảm 10%")}</button></details>`;
}
const previews = {
  innoir() {
    const s = state,
      { base, net } = teePrice(),
      total = net + (s.shipping ? 0 : 30000);
    return `<div class="drop"><div class="rack"><div>INNOIR</div><img src="assets/tee.svg" alt="${t("Black graphic T-shirt", "Áo thun đen in họa tiết")}"><small>STUDIO 06 &nbsp; / &nbsp; OVERSIZED</small></div>
 <div class="cart"><div class="micro">${t("Your bag", "Giỏ hàng")} <strong>01</strong></div><b>Studio Tee</b>
 <div class="price">${money(base)} · ${t("Black", "Đen")}</div>
 <div class="sizes" role="group" aria-label="${t("Size", "Kích cỡ")}">${["S", "M", "L", "XL"].map((size) => control("size:" + size, size, s.size === size)).join("")}</div>
 <small>${t("Combine offers", "Kết hợp ưu đãi")}</small>
 ${control("product", "<i></i>" + t("10% off item", "Giảm 10% giá áo"), s.product)}
 ${control("shipping", "<i></i>" + t("Free shipping", "Miễn phí vận chuyển"), s.shipping)}
 <div class="shipping">${t("Delivery", "Phí giao hàng")}<span>${money(s.shipping ? 0 : 30000)}</span></div>
 <div class="sum">${t("Total", "Tổng")} · ${s.size} <output>${money(total)}</output></div></div></div>`;
  },
  "goi-hue"() {
    const s = state;
    return `<div class="tea"><div class="tea-img"><strong>Gói Huế</strong></div><div class="basket">
 <small>${s.ordered ? t("Sample order", "Đơn mẫu") : t("Guest checkout", "Đặt hàng không cần tài khoản")}</small>
 <b>${s.ordered ? "#GH-0626" : t("Sesame sweets & lotus tea", "Mè xửng và trà sen")}</b>
 ${
   s.ordered
     ? `<p>${t("Order received", "Đã nhận đơn")} · ${s.method}</p><div class="steps">● ━━━━━ ○ ━━━━━ ○</div>`
     : `<div class="quantity">${control("less", "−", null, 'aria-label="' + t("Decrease", "Giảm") + '" ' + (s.qty === 1 ? "disabled" : ""))}<output>${s.qty}</output>${control("more", "+", null, 'aria-label="' + t("Increase", "Tăng") + '" ' + (s.qty === 9 ? "disabled" : ""))}</div>
 <div class="choices">${["COD", "VietQR"].map((v) => control("method:" + v, v, s.method === v)).join("")}</div>`
 }
 <div class="sum">${t("Total", "Tổng")}<output>${money(s.qty * 195000)}</output></div>
 ${control("order", s.ordered ? t("Back to cart", "Về giỏ hàng") : t("Try placing an order", "Thử đặt hàng"))}</div></div>`;
  },
  "welfare-erp"() {
    const step = state.confirmation,
      done = step === 2;
    const items = [750000, 500000, 600000];
    const title = t("Payment batch", "Đợt chi");
    return `<div class="welfare">
      <div class="erp-top"><strong><i></i> ERPNext</strong><span>${t("Sample data", "Dữ liệu mẫu")}</span></div>
      <div class="erp-heading"><b>${title} #07</b><span>✓ ${t("Approved", "Đã duyệt")}</span></div>
      <div class="erp-progress"><i style="width:${done ? 100 : 33.33}%"></i></div>
      <div class="erp-items">${items
        .map((amount, i) => {
          const recorded = done || i === 0;
          return `<div><span>AS-0${i + 1}</span><strong>${money(amount)}</strong><span class="${recorded ? "recorded" : "pending"}">${recorded ? t("Confirmed", "Đã xác nhận") : t("Pending", "Đang chờ")}</span></div>`;
        })
        .join("")}</div>
      <div class="erp-note" role="status">${[t("2 payments awaiting confirmation", "2 khoản chờ xác nhận"), t("Have both payments been made?", "Cả hai khoản đã được chi?"), t("All 3 payments confirmed", "Đã xác nhận đủ 3 khoản")][step]}</div>
      <div class="erp-actions">${step === 1 ? control("cancel-batch", t("Cancel", "Hủy")) : ""}${control("batch", [t("Review 2 payments", "Kiểm tra 2 khoản"), t("Confirm both", "Xác nhận đã chi"), t("Reset demo", "Thử lại")][step])}</div>
    </div>`;
  },
  "document-qa"() {
    const qs = [
      [
        t("When is the deadline?", "Hạn nộp là khi nào?"),
        t("Applications close on 15 May.", "Hạn cuối nộp hồ sơ là ngày 15 tháng 5."),
        "02",
      ],
      [
        t("Where do I apply?", "Nộp hồ sơ ở đâu?"),
        t(
          "Submit your application at the student office, room B204.",
          "Nộp hồ sơ tại phòng công tác sinh viên, phòng B204.",
        ),
        "03",
      ],
    ];
    const [q, a, page] = qs[state.q];
    return `<div class="docdemo"><div class="file"><b>PDF</b> ${t("Scholarship notice.pdf", "Thông báo học bổng.pdf")}</div>
 <div class="chat"><div class="question">${q}</div><div class="answer">${a}<small>↳ ${t("Source · page", "Nguồn · trang")} ${page}</small></div></div>
 <div class="choices">${qs.map((v, i) => control("q:" + i, v[0], i === state.q)).join("")}</div></div>`;
  },
  "spotify-mini"() {
    const s = state;
    const items = [
      ["River Lights", "Evening Drive", "Golden Hour"],
      ["River Lights", "Evening Drive"],
      ["Golden Hour"],
    ][s.tab];
    return `<div class="library"><b>${t("Your library", "Thư viện")}</b><div class="choices">${[t("All", "Tất cả"), "Playlists", "Albums"].map((name, i) => control("tab:" + i, name, s.tab === i)).join("")}</div>
 <div class="collection">${items
   .map((name) => {
     let i = ["River Lights", "Evening Drive", "Golden Hour"].indexOf(name);
     return `<div><span class="cover c${i}"></span><span>${name}<small>${i === 2 ? "Album" : "Playlist"} · ${[12, 8, 6][i]} ${t("tracks", "bài")}</small></span>${control("save:" + i, s.saved[i] ? "♥" : "♡", s.saved[i], 'aria-label="' + t("Save ", "Lưu ") + name + '"')}</div>`;
   })
   .join("")}</div></div>`;
  },
  grabtutor() {
    let s = state;
    return `<div class="tutor"><div class="micro">GrabTutor <span>${t("Math · Online", "Toán · Trực tuyến")}</span></div><b>${s.accepted ? t("Tutor confirmed", "Đã chọn gia sư") : t("Choose a tutor", "Chọn gia sư")}</b>
 ${["Minh Anh", "Gia Bảo"].map((name, i) => control("pick:" + i, `<span>${i ? "GB" : "MA"}</span><div>${name}<small>★ ${i ? "4.8" : "4.9"} · ${i ? "19:00" : "18:00"}</small></div><strong>${money(i ? 180000 : 200000)}</strong>`, i === s.pick, s.accepted ? "disabled" : "")).join("")}
 ${control("accept", s.accepted ? t("Choose again", "Chọn lại") : t("Accept offer", "Nhận đề nghị") + " · " + (s.pick ? "Gia Bảo" : "Minh Anh"))}</div>`;
  },
  "smart-office"() {
    let s = state;
    return `<div class="office"><div class="room"><b>Smart Office</b>${control("online", s.online ? t("Connected", "Đã kết nối") : t("Offline", "Mất kết nối"), s.online)}</div>
 <div class="devices">${["fan", "door"].map((key, i) => control(key, `<span class="${key}"></span><strong>${i ? t("Door", "Cửa") : t("Fan", "Quạt")}</strong><span>${!s.online ? "—" : i ? (s.door ? t("Open", "Mở") : t("Closed", "Đóng")) : s.fan ? t("On", "Bật") : t("Off", "Tắt")}</span><i></i>`, s.online && s[key], s.online ? "" : "disabled")).join("")}</div>
 <small>MQTT · ${s.online ? t("Tap a device to change its state", "Chạm vào thiết bị để đổi trạng thái") : t("Tap Offline to reconnect", "Nhấn Mất kết nối để kết nối lại")}</small></div>`;
  },
};
function demo(p) {
  return `<div class="demo ${p.id}" data-demo="${p.id}"><div class="demo-label"><i></i>${t("Interactive mockup", "Mô phỏng tương tác")}</div><div class="stage">${previews[p.id]()}</div></div>`;
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-act]");
  if (!button) return;
  const pane = button.closest("[data-demo]");
  const [key, value] = button.dataset.act.split(":");
  switch (key) {
    case "batch":
      state.confirmation = (state.confirmation + 1) % 3;
      break;
    case "cancel-batch":
      state.confirmation = 0;
      break;
    case "size":
    case "method":
      state[key] = value;
      break;
    case "pick":
    case "q":
    case "tab":
      state[key] = Number(value);
      break;
    case "save":
      state.saved[value] = !state.saved[value];
      break;
    case "less":
      state.qty = Math.max(1, state.qty - 1);
      break;
    case "more":
      state.qty = Math.min(9, state.qty + 1);
      break;
    case "order":
      state.ordered = !state.ordered;
      break;
    case "accept":
      state.accepted = !state.accepted;
      break;
    case "product":
    case "shipping":
    case "fan":
    case "door":
    case "online":
      state[key] = !state[key];
      break;
    default:
      return;
  }
  try {
    sessionStorage.setItem("preview-choices", JSON.stringify(state));
  } catch {}
  const next = previews[pane.dataset.demo]();
  pane.querySelector(".stage").innerHTML = next;
  pane.dispatchEvent(new Event("demochange", { bubbles: true }));
  if (!document.activeElement?.matches(".voucher"))
    pane
      .querySelector('[data-act="' + (key === "cancel-batch" ? "batch" : button.dataset.act) + '"]')
      ?.focus({ preventScroll: true });
});
