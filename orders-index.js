/* فهرس أوردرات جروب المحاسبين — فهرس تجريبي مؤقت.
   بيتجدد كل شهر: بدّل المصفوفة اللي تحت وخلاص، مفيش أي كود بيتغير.
   كل أوردر: code, date (YYYY-MM-DD), customer, phone, seller, total, discount, notes, status, lines[{qty,name}]
   status: "" عادي · "cancelled" ملغي · "returned" مرتجع */
window.ORDER_INDEX_META = {
  from: "2026-12-01",
  to: "2026-12-20",
  updated: "2026-12-20",
  placeholder: true
};

window.ORDER_INDEX = [
  {
    code: "6001", date: "2026-12-20", customer: "حسن عبد العال", phone: "01001234567",
    seller: "Aya bahaa", total: "1,480", discount: "", notes: "", status: "",
    lines: [{ qty: "4", name: "كرسي سكر - بيج" }, { qty: "1", name: "ترابيزة مربعة - بيج" }]
  },
  {
    code: "6002", date: "2026-12-19", customer: "نادية السيد", phone: "01234567890",
    seller: "هند علي", total: "3,495", discount: "100", notes: "خصم توصيل", status: "",
    lines: [{ qty: "50", name: "شلت - أورنج" }]
  },
  {
    code: "6003", date: "2026-12-18", customer: "مصطفى الشريف", phone: "01098765432",
    seller: "محمود سيد", total: "1,150", discount: "", notes: "", status: "",
    lines: [{ qty: "1", name: "طقم سكر - بيج" }]
  },
  {
    code: "6004", date: "2026-12-15", customer: "سلمى فتحي", phone: "01112223334",
    seller: "هند علي", total: "2,300", discount: "150", notes: "عميلة قديمة", status: "",
    lines: [{ qty: "2", name: "طقم سكر - بيج" }]
  },
  {
    code: "6005", date: "2026-12-12", customer: "كريم فؤاد", phone: "01005556667",
    seller: "Aya bahaa", total: "1,080", discount: "", notes: "", status: "",
    lines: [{ qty: "4", name: "كرسي دوبار - بيج" }]
  },
  {
    code: "6006", date: "2026-12-09", customer: "هالة سمير", phone: "01009998877",
    seller: "محمود سيد", total: "1,080", discount: "", notes: "", status: "cancelled",
    lines: [{ qty: "4", name: "كرسي روتانا - بيج" }]
  }
];
