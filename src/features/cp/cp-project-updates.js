// Official project sources reviewed on 2026-09-30. These announcements have no
// confirmed airing date; publication dates are not used as calendar dates.
const preview = (id, title, videoId, publisher) => ({
  id, title, publisher, checkedAt: '2026-09-30',
  source: `https://www.youtube.com/watch?v=${videoId}`,
  image: `assets/cp/${id}-official-preview.webp`,
  imageSource: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
  width: 1280, height: 720, focus: '50% 50%',
});
const announcement = (id, title, source, publisher, checkedAt = '2026-09-30') => ({
  id, title, source, publisher, sourceKind: 'announcement', checkedAt,
});

export const cpProjectUpdates = {
  pahnfond: [{ ...preview('wish-upon-a-star', 'Wish Upon a Star', 'gniuiRNJh10', 'GMMTV OFFICIAL'), status: 'announcedProject', checkedAt: '2026-12-16' }],
  noonpraewa: [{ ...preview('hidden-heart', 'Hidden Heart', 'DBfacLBfsrA', 'Star Hunter Entertainment'), status: 'announcedProject', checkedAt: '2026-12-14' }],
  faygene: [{
    ...announcement('love-trap', 'Love Trap', 'https://x.com/LOVETRAPseries', 'CHANGE2561 · Love Trap', '2026-12-16'),
    relationship: 'supporting',
    storyNote: {
      zh: 'Fay 与 Gene 参与剧组工作坊，饰演副 CP。', en: 'Fay and Gene joined the cast workshop as a supporting pair.',
      th: 'เฟย์และจีนร่วมเวิร์กช็อปในฐานะคู่รองของเรื่อง',
    },
  }],
  lookmheesonya: [announcement('love-trap', 'Love Trap', 'https://x.com/hometown_TH/status/2120799793379528735', 'CHANGE2561 · Hometown Romance', '2026-11-16')],
  applemim: [announcement('sweet-bond', 'Sweet Bond', 'https://x.com/AppleLAPIS/status/2118411862828335186', 'Apple Lapisara', '2026-11-10')],
  fayeatom: [{
    ...announcement('love-in-the-fast-lane', 'Love in the Fast Lane', 'https://x.com/iQIYI_Thailand/status/2118317276843905195', 'iQIYI Thailand', '2026-11-10'),
    imageKind: 'poster', imageFit: 'contain',
    image: 'assets/cp/love-in-the-fast-lane.webp', imageSource: 'https://pbs.twimg.com/media/HWXGVWKbEAAz40A.jpg?name=orig',
    width: 900, height: 1125, focus: '50% 35%',
  }],
  milklove: [preview('ditto', 'Ditto', '30LfbsWHCW4', 'GMMTV OFFICIAL')],
  viewmim: [preview('bake-love-feeling', 'Bake Love Feeling', 'NFFWV0X4i_c', 'GMMTV OFFICIAL')],
  andalookkaew: [
    preview('remain', 'Remain', 'jAQ-I2HmJ8I', 'Star Hunter Entertainment'),
    announcement('tok-truan', 'Tok Truan', 'https://x.com/starhunter_ent/status/2125888923520077923', 'Star Hunter Entertainment · WeTV Original', '2026-11-30'),
  ],
  bintpuinoon: [
    announcement('khom-khlang-2', 'Khom Khlang 2 ภาค ข่มนาง', 'https://x.com/starhunter_ent/status/2125893206521053332', 'Star Hunter Entertainment · WeTV Original', '2026-11-30'),
  ],
  tknur: [preview('dangerous-queen-special', 'Dangerous Queen: Special Edition', 'mML5eJ5o1PE', 'Snur Entertainment')],
  jessietungpang: [announcement('love-in-bloom', 'Love In Bloom', 'https://x.com/LoveInBloomMono/status/2099514391507153367', 'MONO Original')],
  janjingjing: [{
    ...announcement('married-to-my-enemy', 'Married to My Enemy', 'https://x.com/iQIYI_Thailand/status/2118308858385113110', 'iQIYI Thailand', '2026-11-10'),
    imageKind: 'poster', imageFit: 'contain',
    image: 'assets/cp/married-to-my-enemy.webp', imageSource: 'https://pbs.twimg.com/media/HWW8mf8bMAI1sVv.jpg?name=orig',
    width: 900, height: 1120, focus: '50% 35%',
  }],
  friendpalm: [preview('resonance', 'Resonance', 'FoVP2y29_Tk', 'VelCurve Studio Official')],
  tanzanook: [preview('yes-maybe-no', 'YES maybe NO', 'AWnUGoONk_o', "Kongthup’s Channel")],
};
