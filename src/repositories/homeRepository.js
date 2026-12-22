import colors from "../assets/colors/colors.json";
import logo from "../assets/images/logo-stella-maris.png";
import logoWhite from "../assets/images/logo-stella-maris-white.png";
import iconInstagram from "../assets/images/icon-instagram.png";
import iconYoutube from "../assets/images/icon-youtube.png";
import iconFacebook from "../assets/images/icon-facebook.png";
import iconArrowDown from "../assets/images/icon-arrow-down.png";
import homeBanner from "../assets/images/home-banner.png";
import iconJadwalHarian from "../assets/images/icon-jadwal-harian.png";
import iconJadwalMinggu from "../assets/images/icon-jadwal-minggu.png";
import iconJadwalBahasa from "../assets/images/icon-jadwal-bahasa.png";
import homeTentangKami from "../assets/images/home-tentang-kami.png";
import iconLeft from "../assets/images/icon-left-type1.png";
import iconRight from "../assets/images/icon-right-type1.png";
import pelayananPastoral from "../assets/images/pelayanan-pastoral.png";
import pelayananSakramen from "../assets/images/pelayanan-sakramen.png";
import pelayananLiturgi from "../assets/images/pelayanan-liturgi.png";
import homePengumuman1 from "../assets/images/home-pengumuman-1.png";
import homePengumuman2 from "../assets/images/home-pengumuman-2.png";
import homePengumuman3 from "../assets/images/home-pengumuman-3.png";
import homePengumuman4 from "../assets/images/home-pengumuman-4.png";
import homePengumuman5 from "../assets/images/home-pengumuman-5.png";
import homePengumuman6 from "../assets/images/home-pengumuman-6.png";
import homePengumuman7 from "../assets/images/home-pengumuman-7.png";
import homePengumuman8 from "../assets/images/home-pengumuman-8.png";
import homePengumuman9 from "../assets/images/home-pengumuman-9.png";
import homePengumuman10 from "../assets/images/home-pengumuman-10.png";
import homeCerita1 from "../assets/images/home-cerita-1.png";
import homeCerita2 from "../assets/images/home-cerita-2.png";
import homeCerita3 from "../assets/images/home-cerita-3.png";
import homeCerita4 from "../assets/images/home-cerita-4.png";
import homeCerita5 from "../assets/images/home-cerita-5.png";
import homeCerita6 from "../assets/images/home-cerita-6.png";
import homeCerita7 from "../assets/images/home-cerita-7.png";
import homeCerita8 from "../assets/images/home-cerita-8.png";
import homeCerita9 from "../assets/images/home-cerita-9.png";
import homeCerita10 from "../assets/images/home-cerita-10.png";

/**
 * Reserved image filenames. Replace the files in src/assets/images to swap artwork
 * without changing page components. A later backend can return the same keys.
 */
export const reservedAssetFilenames = {
  logo: "logo-stella-maris.png",
  logoWhite: "logo-stella-maris-white.png",
  iconInstagram: "icon-instagram.png",
  iconYoutube: "icon-youtube.png",
  iconFacebook: "icon-facebook.png",
  iconArrowDown: "icon-arrow-down.png",
  homeBanner: "home-banner.png",
  iconJadwalHarian: "icon-jadwal-harian.png",
  iconJadwalMinggu: "icon-jadwal-minggu.png",
  iconJadwalBahasa: "icon-jadwal-bahasa.png",
  homeTentangKami: "home-tentang-kami.png",
  iconLeft: "icon-left-type1.png",
  iconRight: "icon-right-type1.png",
  pelayananPastoral: "pelayanan-pastoral.png",
  pelayananSakramen: "pelayanan-sakramen.png",
  pelayananLiturgi: "pelayanan-liturgi.png",
  announcements: [
    "home-pengumuman-1.png",
    "home-pengumuman-2.png",
    "home-pengumuman-3.png",
    "home-pengumuman-4.png",
    "home-pengumuman-5.png",
    "home-pengumuman-6.png",
    "home-pengumuman-7.png",
    "home-pengumuman-8.png",
    "home-pengumuman-9.png",
    "home-pengumuman-10.png",
  ],
  stories: [
    "home-cerita-1.png",
    "home-cerita-2.png",
    "home-cerita-3.png",
    "home-cerita-4.png",
    "home-cerita-5.png",
    "home-cerita-6.png",
    "home-cerita-7.png",
    "home-cerita-8.png",
    "home-cerita-9.png",
    "home-cerita-10.png",
  ],
};

const announcementPosters = [
  { src: homePengumuman1, filename: "home-pengumuman-1.png" },
  { src: homePengumuman2, filename: "home-pengumuman-2.png" },
  { src: homePengumuman3, filename: "home-pengumuman-3.png" },
  { src: homePengumuman4, filename: "home-pengumuman-4.png" },
  { src: homePengumuman5, filename: "home-pengumuman-5.png" },
  { src: homePengumuman6, filename: "home-pengumuman-6.png" },
  { src: homePengumuman7, filename: "home-pengumuman-7.png" },
  { src: homePengumuman8, filename: "home-pengumuman-8.png" },
  { src: homePengumuman9, filename: "home-pengumuman-9.png" },
  { src: homePengumuman10, filename: "home-pengumuman-10.png" },
];

/**
 * Build announcement slides from the reserved posters.
 * @param {Array<{src: string, filename: string}>} posters Reserved announcement posters.
 * @returns {Array<{id: string, src: string, filename: string}>} Slideshow records.
 */
function buildAnnouncementSlides(posters) {
  return posters.map((poster, index) => ({
    id: `pengumuman-${index + 1}`,
    src: poster.src,
    filename: poster.filename,
  }));
}

const storyPhotos = [
  { src: homeCerita1, filename: "home-cerita-1.png" },
  { src: homeCerita2, filename: "home-cerita-2.png" },
  { src: homeCerita3, filename: "home-cerita-3.png" },
  { src: homeCerita4, filename: "home-cerita-4.png" },
  { src: homeCerita5, filename: "home-cerita-5.png" },
  { src: homeCerita6, filename: "home-cerita-6.png" },
  { src: homeCerita7, filename: "home-cerita-7.png" },
  { src: homeCerita8, filename: "home-cerita-8.png" },
  { src: homeCerita9, filename: "home-cerita-9.png" },
  { src: homeCerita10, filename: "home-cerita-10.png" },
];

/**
 * Build ten story slides from the reserved story photos.
 * @param {Array<{src: string, filename: string}>} photos Reserved story photos.
 * @returns {Array<{id: string, src: string, filename: string}>} Slideshow records.
 */
function buildStorySlides(photos) {
  return photos.map((photo, index) => ({
    id: `cerita-${index + 1}`,
    src: photo.src,
    filename: photo.filename,
  }));
}

/**
 * Load brand colors from the color asset folder.
 * @returns {Record<string, string>} Hex colors keyed by design token name.
 */
export function getBrandColors() {
  return colors;
}

/**
 * Load homepage content and asset URLs.
 * @returns {object} Homepage view model consumed by the UI.
 */
export function getHomePage() {
  return {
    colors: getBrandColors(),
    assets: {
      logo,
      logoWhite,
      iconArrowDown,
      homeBanner,
      homeTentangKami,
      iconLeft,
      iconRight,
      iconJadwalHarian,
      iconJadwalMinggu,
      iconJadwalBahasa,
    },
    socialLinks: [
      {
        id: "instagram",
        icon: iconInstagram,
        href: "https://www.instagram.com/stellamarispluit",
        labelKey: "socialInstagram",
      },
      {
        id: "youtube",
        icon: iconYoutube,
        href: "https://www.youtube.com/@StellaMarisPluit",
        labelKey: "socialYoutube",
      },
      {
        id: "facebook",
        icon: iconFacebook,
        href: "https://www.facebook.com/stellamarispluit",
        labelKey: "socialFacebook",
      },
    ],
    navigation: [
      {
        id: "paroki",
        href: "#tentang",
        labelKey: "navParoki",
        children: [
          { href: "#tentang", labelKey: "navParokiProfil" },
          { href: "#tentang", labelKey: "navParokiTentang" },
        ],
      },
      {
        id: "misa-sakramen",
        href: "#jadwal",
        labelKey: "navMisaSakramen",
        children: [
          { href: "#jadwal", labelKey: "navJadwal" },
          { href: "#pelayanan", labelKey: "navPelayananSakramen" },
        ],
      },
      {
        id: "pelayanan",
        href: "#pelayanan",
        labelKey: "navPelayanan",
        children: [
          { href: "#pelayanan", labelKey: "navPelayananPastoral" },
          { href: "#pelayanan", labelKey: "navPelayananSakramen" },
          { href: "#pelayanan", labelKey: "navPelayananLiturgi" },
        ],
      },
      {
        id: "komunitas",
        href: "#cerita",
        labelKey: "navKomunitas",
        children: [{ href: "#cerita", labelKey: "navKomunitasCerita" }],
      },
      {
        id: "kunjungi",
        href: "#kontak",
        labelKey: "navKunjungi",
        children: [{ href: "#kontak", labelKey: "navKontak" }],
      },
    ],
    schedule: [
      {
        id: "harian",
        titleKey: "scheduleDaily",
        icon: iconJadwalHarian,
        rows: [
          { labelKey: "scheduleDailyWeekday", time: "05.55" },
          { labelKey: "scheduleDailyFriday", time: "05.55, 12.00, 19.00" },
          { labelKey: "scheduleDivineMercy", time: "19.00" },
        ],
      },
      {
        id: "mingguan",
        titleKey: "scheduleWeekly",
        icon: iconJadwalMinggu,
        noteKey: "scheduleWeeklyNote",
        rows: [
          { labelKey: "scheduleSaturday", time: "17.00" },
          { labelKey: "scheduleSunday", time: "08.00, 10.30, 17.00" },
        ],
      },
      {
        id: "bahasa",
        titleKey: "scheduleLanguage",
        icon: iconJadwalBahasa,
        rows: [
          { labelKey: "scheduleEnglish", dayKey: "scheduleSaturday", time: "15.00" },
          { labelKey: "scheduleMandarin", dayKey: "scheduleSunday", time: "15.00" },
        ],
      },
    ],
    announcements: buildAnnouncementSlides(announcementPosters),
    services: [
      {
        id: "sakramen",
        image: pelayananSakramen,
        filename: "pelayanan-sakramen.png",
        titleKey: "serviceSakramenTitle",
        bodyKey: "serviceSakramenBody",
      },
      {
        id: "pastoral",
        image: pelayananPastoral,
        filename: "pelayanan-pastoral.png",
        titleKey: "servicePastoralTitle",
        bodyKey: "servicePastoralBody",
      },
      {
        id: "liturgi",
        image: pelayananLiturgi,
        filename: "pelayanan-liturgi.png",
        titleKey: "serviceLiturgiTitle",
        bodyKey: "serviceLiturgiBody",
      },
    ],
    stories: buildStorySlides(storyPhotos),
    scheduleInstagramUrl: "https://instagram.com/stellamarispluit",
    whatsappUrl: "https://wa.me/6281289424038",
    map: {
      destinationUrl: "https://maps.app.goo.gl/a6eFj27oEL7bAvZP9",
      embedUrl:
        "https://maps.google.com/maps?q=Catholic%20Church%20Of%20Stella%20Maris%20Pluit&z=16&output=embed",
    },
    homeHref: "/",
  };
}
