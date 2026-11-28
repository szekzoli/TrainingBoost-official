// Otthoni edzések: a YouTube-ra feltett videók listája.
//
// ÚJ VIDEÓ FELVÉTELE: vegyél fel egy új blokkot a lista ELEJÉRE (a legfrissebb legyen elöl), pl.:
//
//   {
//     youtubeId: 'dQw4w9WgXcQ',          // a YouTube-link vége: youtube.com/watch?v=EZ A RÉSZ
//     title: '15 perces core edzés kezdőknek',
//     minutes: 15,
//     level: 'Kezdő',                    // 'Kezdő' | 'Középhaladó' | 'Haladó' | 'Mindenkinek'
//     focus: 'Core',                     // 'Core' | 'Teljes test' | 'Alsótest' | 'Felsőtest' | 'Mobilitás' | 'Erő-állóképesség'
//     equipment: 'Eszköz nélkül',
//     desc: 'Egy mondat arról, mit ad az edzés.',
//   },
//
// Amíg a lista üres, az oldal „hamarosan” üzenetet mutat.

export type HomeVideo = {
  youtubeId: string;
  title: string;
  minutes: number;
  level: 'Kezdő' | 'Középhaladó' | 'Haladó' | 'Mindenkinek';
  focus: 'Core' | 'Teljes test' | 'Alsótest' | 'Felsőtest' | 'Mobilitás' | 'Erő-állóképesség';
  equipment: string;
  desc?: string;
};

export const HOME_VIDEOS: HomeVideo[] = [];

/** A YouTube-csatorna címe; ha kitöltöd, az oldalon megjelenik a „Feliratkozom” gomb. */
export const YOUTUBE_CHANNEL_URL = '';
