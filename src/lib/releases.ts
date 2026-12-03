// Single source of truth for Marfa's releases, newest first.
// The music page lists all of these; the home-page cover wall shows only the
// newest eight, so adding a release here pushes the oldest off the home wall
// without dropping it from /music.
// `note` renders under the title on /music only (e.g. an EP's release date
// while it is still in pre-save). Remove it once the release is out.
export const RELEASES: {
  title: string;
  cover: string;
  link: string;
  note?: string;
}[] = [
  {
    title: "Somebody Else",
    cover: "/covers/Marfa_SomebodyElse_Cover.jpg",
    link: "https://marfamusic.ffm.to/somebodyelse.OWE",
    note: "Single • Out December 11",
  },
  {
    title: "We'll All Be Okay",
    cover: "/covers/MARFA_WellAllBeOkay_Cover.jpg",
    link: "https://marfamusic.ffm.to/wellallbeokay",
  },
  {
    title: "Remedy",
    cover: "/covers/Marfa_Remedy_Cover.jpg",
    link: "https://marfamusic.ffm.to/remedy.OWE",
  },
  {
    title: "Last Time Last",
    cover: "/covers/Marfa_LastTimeLast_Cover.jpg",
    link: "https://marfamusic.ffm.to/lasttimelast",
  },
  {
    title: "If It Ain't You",
    cover: "/covers/Marfa_IfItAintYou_Cover.jpg",
    link: "https://marfamusic.ffm.to/ifitaintyou",
  },
  {
    title: "American Blues",
    cover: "/covers/Marfa_AmericanBlues_Cover.jpg",
    link: "https://ffm.to/americanblues",
  },
  {
    title: "A Million Ways",
    cover: "/covers/Marfa_AMillionWays_Cover.jpg",
    link: "https://ffm.to/amillionways",
  },
  {
    title: "Little Miss Two Time",
    cover: "/covers/Marfa_LittleMissTwoTime_Cover.jpg",
    link: "https://ffm.to/marfalittlemisstwotime",
  },
  {
    title: "American Lonely",
    cover: "/covers/Marfa_AmericanLonely_Cover.jpg",
    link: "https://ffm.to/americanlonely",
  },
  {
    title: "Little Lowdown",
    cover: "/covers/Marfa_LittleLowdown_Cover.jpg",
    link: "https://marfa.lnk.to/LittleLowdown",
  },
  {
    title: "Sugar",
    cover: "/covers/Marfa_Sugar_Cover.jpg",
    link: "https://ffm.to/marfasugar",
  },
];
