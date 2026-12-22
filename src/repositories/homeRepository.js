import colors from "../assets/colors/colors.json";
import logo from "../assets/images/logo-stella-maris.png";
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
import pengumuman1 from "../assets/images/pengumuman-mingguan-1.png";
import pengumuman2 from "../assets/images/pengumuman-mingguan-2.png";
import pengumuman3 from "../assets/images/pengumuman-mingguan-3.png";
import cerita01 from "../assets/images/cerita-01.png";
import cerita02 from "../assets/images/cerita-02.png";
import cerita03 from "../assets/images/cerita-03.png";
import cerita04 from "../assets/images/cerita-04.png";
import cerita05 from "../assets/images/cerita-05.png";
import cerita06 from "../assets/images/cerita-06.png";
import cerita07 from "../assets/images/cerita-07.png";
import cerita08 from "../assets/images/cerita-08.png";
import cerita09 from "../assets/images/cerita-09.png";
import cerita10 from "../assets/images/cerita-10.png";

/**
 * Reserved image filenames. Replace the files in src/assets/images to swap artwork
 * without changing page components. A later backend can return the same keys.
 */
export const reservedAssetFilenames = {
  logo: "logo-stella-maris.png",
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
    "pengumuman-mingguan-1.png",
    "pengumuman-mingguan-2.png",
    "pengumuman-mingguan-3.png",
  ],
  stories: [
    "cerita-01.png",
    "cerita-02.png",
    "cerita-03.png",
    "cerita-04.png",
    "cerita-05.png",
    "cerita-06.png",
    "cerita-07.png",
    "cerita-08.png",
    "cerita-09.png",
    "cerita-10.png",
  ],
};

const storyImages = [
  cerita01,
  cerita02,
  cerita03,
  cerita04,
  cerita05,
  cerita06,
  cerita07,
  cerita08,
  cerita09,
  cerita10,
];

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
    announcements: [
      { id: "pengumuman-1", src: pengumuman1, filename: "pengumuman-mingguan-1.png" },
      { id: "pengumuman-2", src: pengumuman2, filename: "pengumuman-mingguan-2.png" },
      { id: "pengumuman-3", src: pengumuman3, filename: "pengumuman-mingguan-3.png" },
    ],
    services: [
      {
        id: "pastoral",
        image: pelayananPastoral,
        filename: "pelayanan-pastoral.png",
        titleKey: "servicePastoralTitle",
        bodyKey: "servicePastoralBody",
      },
      {
        id: "sakramen",
        image: pelayananSakramen,
        filename: "pelayanan-sakramen.png",
        titleKey: "serviceSakramenTitle",
        bodyKey: "serviceSakramenBody",
      },
      {
        id: "liturgi",
        image: pelayananLiturgi,
        filename: "pelayanan-liturgi.png",
        titleKey: "serviceLiturgiTitle",
        bodyKey: "serviceLiturgiBody",
      },
    ],
    stories: storyImages.map((src, index) => ({
      id: `cerita-${String(index + 1).padStart(2, "0")}`,
      src,
      filename: `cerita-${String(index + 1).padStart(2, "0")}.png`,
    })),
    scheduleInstagramUrl: "https://instagram.com/stellamarispluit",
    map: {
      destinationUrl: "https://maps.app.goo.gl/a6eFj27oEL7bAvZP9",
      embedUrl:
        "https://maps.google.com/maps?q=Catholic%20Church%20Of%20Stella%20Maris%20Pluit&z=16&output=embed",
    },
    homeHref: "/",
  };
}
