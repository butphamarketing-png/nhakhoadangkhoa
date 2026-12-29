import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const SITE = "https://www.hethongnhakhoadrkhoa.com";
const urls = [];

function add(route, changefreq, priority) {
  urls.push({ loc: SITE + route, changefreq, priority });
}

add("/", "weekly", "1.0");
add("/gioi-thieu", "monthly", "0.8");
for (const slug of [
  "doi-ngu-nhan-vien",
  "phong-kham",
  "he-thong-vo-trung",
  "he-thong-labo",
  "trang-thiet-bi",
]) {
  add(`/gioi-thieu/${slug}`, "monthly", "0.7");
}
add("/dich-vu", "weekly", "0.9");

const catalog = [
  [
    "nha-khoa-tong-quat",
    [
      "Khám răng định kỳ",
      "Tư vấn sức khỏe răng miệng",
      "Cạo vôi răng",
      "Đánh bóng răng",
      "Điều trị viêm nướu",
      "Điều trị nha chu",
      "Trám răng thẩm mỹ",
      "Điều trị ê buốt răng",
    ],
  ],
  ["dieu-tri-noi-nha", ["Điều trị tủy răng", "Chữa tủy răng sữa", "Điều trị tủy lại", "Điều trị áp xe răng"]],
  ["nho-rang", ["Nhổ răng sữa", "Nhổ răng sâu", "Nhổ răng khôn", "Tiểu phẫu răng khôn mọc lệch", "Nhổ chân răng"]],
  [
    "tham-my-nha-khoa",
    ["Tẩy trắng răng", "Dán sứ Veneer", "Bọc răng sứ thẩm mỹ", "Thiết kế nụ cười", "Chỉnh hình răng thẩm mỹ"],
  ],
  ["phuc-hinh-rang", ["Làm cầu răng sứ", "Hàm tháo lắp", "Hàm khung liên kết", "Răng giả bán phần", "Răng giả toàn hàm"]],
  [
    "implant",
    [
      "Trồng răng Implant đơn lẻ",
      "Trồng răng Implant toàn hàm",
      "Cấy ghép Implant tức thì",
      "Ghép xương Implant",
      "Nâng xoang Implant",
    ],
  ],
  [
    "nieng-rang",
    [
      "Niềng răng mắc cài kim loại",
      "Niềng răng mắc cài sứ",
      "Niềng răng tự buộc",
      "Niềng răng trong suốt",
      "Chỉnh khớp cắn",
    ],
  ],
  [
    "nha-khoa-tre-em",
    [
      "Khám răng trẻ em",
      "Trám răng sữa",
      "Nhổ răng sữa",
      "Điều trị sâu răng trẻ em",
      "Bôi Fluor chống sâu răng",
      "Hướng dẫn chăm sóc răng miệng cho trẻ",
    ],
  ],
  [
    "dich-vu-chuyen-sau",
    [
      "Điều trị cười hở lợi",
      "Điều trị khớp thái dương hàm",
      "Điều trị hôi miệng",
      "Điều trị tiêu xương hàm",
      "Phẫu thuật nha chu",
    ],
  ],
];

for (const [cat, titles] of catalog) {
  add(`/dich-vu/${cat}`, "weekly", "0.85");
  for (const title of titles) {
    add(`/dich-vu/${cat}/${slugify(title)}`, "monthly", "0.8");
  }
}

for (const route of [
  "/bang-gia",
  "/kien-thuc",
  "/khach-hang",
  "/hinh-anh-video",
  "/lien-he",
  "/faq",
  "/uu-dai",
  "/truoc-sau",
  "/tuyen-dung",
  "/dat-lich",
  "/chinh-sach-bao-hanh",
  "/chinh-sach-thanh-toan",
  "/dieu-khoan",
  "/bao-mat",
]) {
  add(route, "monthly", route === "/kien-thuc" || route === "/bang-gia" ? "0.8" : "0.7");
}

add("/bac-si/pham-tran-tuyet-suong", "monthly", "0.7");

for (const slug of [
  "implant-tai-tay-ninh-uy-tin",
  "trong-implant-tai-tay-ninh",
  "tram-rang-tai-tay-ninh",
  "cay-ghep-rang-implant",
  "phuc-hinh-rang-mat-tai-tay-ninh",
  "nieng-rang-tai-tay-ninh",
  "boc-rang-su-tai-tay-ninh",
  "boc-su-tai-tay-ninh",
  "cau-rang-su",
  "tay-trang-rang-tai-tay-ninh",
  "nho-rang-khon-tai-tay-ninh",
  "dieu-tri-rang-khon-tai-tay-ninh",
  "dieu-tri-viem-nuou-tai-tay-ninh",
  "dieu-tri-tuy-rang",
  "benh-nha-chu-tai-tay-ninh",
  "cao-voi-rang-tai-tay-ninh",
  "cuoi-ho-loi",
  "phong-kham-nha-khoa-uy-tin-tai-tay-ninh",
]) {
  add(`/kien-thuc/${slug}`, "monthly", "0.7");
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

const root = path.join(fileURLToPath(new URL(".", import.meta.url)), "..");
const dest = path.join(root, "artifacts", "nha-khoa-dang-khoa", "public", "sitemap.xml");
writeFileSync(dest, xml);
console.log(`Wrote ${urls.length} URLs to ${dest}`);
