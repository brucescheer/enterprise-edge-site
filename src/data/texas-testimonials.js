// Titles stay neutral unless the speaker's attribution is confirmed.
const base = '/assets/texas/';

function groupPhoto(city, displayCity, height) {
  return {
    src: `${base}${city}-group-1536.webp`,
    small: `${base}${city}-group-768.webp`,
    alt: `Participants pose together after The Enterprise Edge masterclass in ${displayCity}.`,
    width: 1536,
    height,
  };
}

export const TEXAS_SESSIONS = [
  {
    id: 'dallas',
    title: 'Dallas Enterprise Edge',
    videos: [
      { id: '1252745230', duration: '44 seconds', thumbnail: '/assets/texas/posters/dallas-1.webp' },
      { id: '1252745229', duration: '19 seconds', thumbnail: '/assets/texas/posters/dallas-2.webp' },
      { id: '1252745227', duration: '33 seconds', thumbnail: '/assets/texas/posters/dallas-3.webp' },
      { id: '1252750538', duration: '70 seconds', thumbnail: '/assets/texas/posters/dallas-4.webp' },
      { id: '1252745228', duration: '29 seconds', thumbnail: '/assets/texas/posters/dallas-5.webp' },
    ],
    photo: groupPhoto('dallas', 'Dallas', 1012),
  },
  {
    id: 'austin',
    title: 'Austin Enterprise Edge',
    videos: [
      { id: '1252752697', duration: '52 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233987178-7de64ede1e0aa7ba8bcf298c068fac4efa842de2d59803ce06859306fc9a90bc-d_480x854?region=us' },
      { id: '1252752706', duration: '38 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233986581-f459a5036ade66c51a169c334c0c967e1992e7b1627c1d9a5a071938899d56e2-d_480x854?region=us' },
      { id: '1252752705', duration: '17 seconds', thumbnail: '/assets/texas/posters/austin-3-portrait.webp' },
    ],
    photo: groupPhoto('austin', 'Austin', 1152),
  },
];
