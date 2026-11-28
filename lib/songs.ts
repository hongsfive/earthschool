// 공개가 확정된 시학교 노래 12곡 — 원본: ~/studio-setup/docs/song-release.json (2026-11-28에 옮김)
// 공개 일정이 바뀌면 원본을 보고 여기를 다시 맞춘다. 미확정 곡은 넣지 않는다.
export type Song = {
  title: string;
  /** 그림책 영상(유튜브) */
  picturebook: string;
};

export const SONGS: Song[] = [
  { title: '스마트 까치', picturebook: 'https://youtu.be/0omFPvE65ZI' },
  { title: '딱따구리 캉캉', picturebook: 'https://youtu.be/gXs1lOfXHZs' },
  { title: '딱새', picturebook: 'https://youtu.be/5QphWWb3tPI' },
  { title: '멧비둘기', picturebook: 'https://youtu.be/ggvjP6Hkrzc' },
  { title: '박새 박사', picturebook: 'https://youtu.be/o3ptbEN1hKg' },
  { title: '난 꼭 볼거야', picturebook: 'https://youtu.be/VgMsSmpdUFs' },
  { title: '올빼미', picturebook: 'https://youtu.be/5WGiHgnxF0E' },
  { title: '왜가리', picturebook: 'https://youtu.be/2pb-2JC4WRI' },
  { title: '터프가이 파랑새', picturebook: 'https://youtu.be/XO1_NcQtqx0' },
  { title: '품위있는 후투티', picturebook: 'https://youtu.be/jN-gvg3pwik' },
  { title: '까마귀와 까치', picturebook: 'https://youtu.be/bI-rM_La3uo' },
  { title: '찾아볼래 긴꼬리딱새', picturebook: 'https://youtu.be/d_5lerwVTWg' },
];

export const SONGS_PAGE_URL = 'https://br-sound.web.app/songs';
