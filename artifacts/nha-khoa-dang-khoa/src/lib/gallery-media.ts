export type GalleryImage = { id: string; src: string; alt: string };
export type GalleryVideo = { id: string; src: string; title: string; poster?: string };

const img = (name: string) => `/images/gallery/${name}`;
const vid = (name: string) => `/videos/${name}`;

export const GALLERY_WATERMARK_LOGO = "/images/watermark-logo.png";

/**
 * Gallery công khai — ảnh case và nụ cười với thương hiệu Nha Khoa DR. Khoa.
 */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "img-case-lat",
    src: img("case-dam-thi-lat.jpg"),
    alt: "Đàm Thị Lát sau điều trị tại Nha Khoa DR. Khoa",
  },
  {
    id: "img-case-tam",
    src: img("case-huynh-thi-thu-tam.jpg"),
    alt: "Huỳnh Thị Thu Tâm sau điều trị tại Nha Khoa DR. Khoa",
  },
  {
    id: "img-case-zirconia",
    src: img("case-rang-su-zirconia.jpg"),
    alt: "Nụ cười mới với răng sứ zirconia tại Nha Khoa DR. Khoa",
  },
  {
    id: "img-case-nam",
    src: img("case-nam-after.jpg"),
    alt: "Khách hàng sau phục hình tại Nha Khoa DR. Khoa",
  },
  {
    id: "img-case-truoc-sau",
    src: img("case-truoc-sau.jpg"),
    alt: "Kết quả trước và sau điều trị tại Nha Khoa DR. Khoa",
  },
  {
    id: "img-case-nu",
    src: img("case-nu-after.jpg"),
    alt: "Khách hàng sau tẩy trắng và phục hình tại Nha Khoa DR. Khoa",
  },
  {
    id: "img-smile-01",
    src: img("smile-01.jpg"),
    alt: "Nụ cười sau điều trị tại Nha Khoa DR. Khoa",
  },
  {
    id: "img-smile-02",
    src: img("smile-02.jpg"),
    alt: "Nụ cười thẩm mỹ tại Nha Khoa DR. Khoa",
  },
];

export const GALLERY_VIDEOS: GalleryVideo[] = [
  { id: "vid-1", src: vid("video-hoat-dong.mp4"), title: "Hoạt động Nha Khoa DR. Khoa" },
  { id: "vid-2", src: vid("video-dang-khoa-wtmm.mp4"), title: "DR. Khoa WTMM" },
  { id: "vid-3", src: vid("video-nk-dang-khoa-2.mp4"), title: "Nha Khoa DR. Khoa" },
];

export const GALLERY_PAGE_PATH = "/hinh-anh-video";
export const HOME_GALLERY_IMAGE_PREVIEW_COUNT = 6;
