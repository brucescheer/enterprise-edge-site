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
      { id: '1252745230', duration: '44 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233980392-86d7c05b9bfaf1d9c048d88da1d76d7b7bc51f84b9d88e99dc6405e537dc8429-d_480x854?region=us' },
      { id: '1252745229', duration: '19 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233977726-fa43421481e4cc9b8f1882b900a609169b18a002032b1c20ed1b0647ad54f7c3-d_480x854?region=us' },
      { id: '1252745227', duration: '33 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233979656-f9465228fac4b175e73b56d5e9f3498dc88afdfc21dde7a15ad107f5a6a088ba-d_480x854?region=us' },
      { id: '1252750538', duration: '70 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233984564-8a571845c66ae6d4dbed2fc216f0b4291c5d2e2fc2687832fa090be7987b4a7a-d_480x854?region=us' },
      { id: '1252745228', duration: '29 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233978304-8cf3a58ef8cb64b4918ba6006aee3b271dd5fb54d28273015b0095c34a77cc8a-d_480x854?region=us' },
    ],
    photo: groupPhoto('dallas', 'Dallas', 1012),
  },
  {
    id: 'austin',
    title: 'Austin Enterprise Edge',
    videos: [
      { id: '1252752697', duration: '52 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233987178-7de64ede1e0aa7ba8bcf298c068fac4efa842de2d59803ce06859306fc9a90bc-d_480x854?region=us' },
      { id: '1252752706', duration: '38 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233986581-f459a5036ade66c51a169c334c0c967e1992e7b1627c1d9a5a071938899d56e2-d_480x854?region=us' },
      { id: '1252752705', duration: '17 seconds', thumbnail: 'https://i.vimeocdn.com/video/2233986031-771bfdb266801d537789323bf193a30f9fc33a1dc6f0872e47468edd8bc665b0-d_480x854?region=us' },
    ],
    photo: groupPhoto('austin', 'Austin', 1152),
  },
];
