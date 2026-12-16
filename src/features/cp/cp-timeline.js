// Date precision is intentional. A work's archive year is NOT a premiere date,
// and the earliest work in this collection is NOT an inferred CP formation date.
import { childForCp } from './cp-children.js';
export const personalMilestones = {
  myyuchanya: [{
    id: 'chanya-love-sea', date: '2024', lane: 1, kind: 'personalWork', title: 'Love Sea',
    source: 'https://www.iq.com/wiki/en_us/album/love-sea-2024-20dsth66os5', publisher: 'iQIYI',
    description: {
      zh: 'Chanya 与 Aya 合作出演《海洋之恋》，两人还一起演唱了插曲《Tell Me Please》。',
      en: 'Chanya and Aya appeared in Love Sea and sang the duet Tell Me Please for its soundtrack.',
      th: 'ชัญญ่าและอายะร่วมแสดงใน ต้องรักมหาสมุทร และร้องเพลงประกอบซีรีส์ บอกก่อนได้ไหม ด้วยกัน',
    },
    url: 'https://www.youtube.com/watch?v=6R800qIvVPM',
  }],
  arhoungpamp: [{
    id: 'arhoung-lucky-one', date: '2026', lane: 0, kind: 'personalWork', title: 'Lucky One: When Heaven Sent You',
    source: 'https://x.com/WeTVThailand/status/2125887704349204879', publisher: 'WeTV Thailand', workId: 'lucky-one',
    description: {
      zh: 'WeTV 公布 Arhoung 与 Zara 合作的新剧，首播日期待定。',
      en: 'WeTV announced a new series starring Arhoung and Zara. The premiere date is pending.',
      th: 'WeTV ประกาศซีรีส์เรื่องใหม่ของอาฮ๋วงและซาร่า ยังไม่กำหนดวันออกอากาศ',
    },
  }],
  tinanana: [{
    id: 'nana-club-friday', date: '2025', lane: 1, kind: 'personalWork', title: 'Club Friday · ความดีชนะใจ',
    source: 'https://www.youtube.com/watch?v=_Lrpshw7BOM', publisher: 'CHANGE2561',
    description: {
      zh: 'Nana 与 Tai Chutima 出演《星期五俱乐部》的《以善赢心》单元。',
      en: 'Nana and Tai Chutima starred in the Club Friday story ความดีชนะใจ.',
      th: 'นาน่า ศวรรยา ร่วมแสดงกับต่าย ชุติมา ใน Club Friday ตอน ความดีชนะใจ',
    },
  }],
  nattpitcha: [{
    id: 'pitcha-my-sugar-lady', date: '2026', lane: 1, kind: 'personalWork', title: 'My Sugar Lady',
    source: 'https://entertainment.trueid.net/detail/KxpeaNEKddKj', publisher: 'TrueID',
    description: {
      zh: '《My Sugar Lady》公布首张海报，由 Pitcha 与 Gina 主演。',
      en: 'The first poster for My Sugar Lady features leads Pitcha and Gina.',
      th: 'โปสเตอร์แรกของ ขวัญใจคุณหนูแม่ยก เปิดตัวพิชชาและจีน่าในบทนำ',
    },
  }],
  spritepiano: [{
    id: 'sprite-beneath-the-moons-shadow', date: '2026', lane: 0, kind: 'personalWork', title: 'Beneath the Moon’s Shadow',
    source: 'https://entertainment.trueid.net/detail/yQEpjWnzxAYB', publisher: 'TrueID',
    description: {
      zh: 'Sprite 与 Boom 合作出演 ESC Studio 的竖屏悬疑短剧《Beneath the Moon’s Shadow》。',
      en: 'Sprite and Boom teamed up for ESC Studio’s vertical mystery series Beneath the Moon’s Shadow.',
      th: 'สไปร์ทและบูมร่วมแสดงในซีรีส์สืบสวนแนวตั้ง ปริศนาใต้เงาจันทร์ ของ ESC Studio',
    },
  }],
  engfacharlotte: [{
    id: 'under-her-rules-guests', date: '2026', lane: 'joint', kind: 'sharedWork', title: 'Under Her Rules',
    source: 'https://www.atenny.com/tv/kpudff40-under-her-rules', publisher: 'Atenny', workId: 'under-her-rules',
    description: {
      zh: '《她的规则》的演员名单中也有 Engfa 与 Charlotte。该剧由 Aoom 与 Meena 主演。',
      en: 'Engfa and Charlotte are also credited in Under Her Rules, starring Aoom and Meena.',
      th: 'อิงฟ้าและชาล็อตมีชื่ออยู่ในรายชื่อนักแสดงของ Under Her Rules นำแสดงโดยอุ้มและมีนา',
    },
  }],
  nattyyeepun: [{
    id: 'natty-black-valentine', date: '2025', lane: 0, kind: 'personalWork', title: 'Black Valentine',
    source: 'https://thetvdb.com/series/black-valentine', publisher: 'TheTVDB',
    description: { zh: 'Natty 在短剧《黑色情人节》中饰演 Love。', en: 'Natty played Love in the short series Black Valentine.', th: 'นัทตี้รับบทเลิฟในซีรีส์สั้น Black Valentine' },
  }, {
    id: 'natty-khemjira', date: '2025', lane: 0, kind: 'personalWork', title: 'Khemjira',
    source: 'https://thetvdb.com/series/khemjira', publisher: 'TheTVDB',
    description: {
      zh: '《灵魂重生》中，Natty 饰演 Jintana，Nycha Nichapat 饰演 Da。',
      en: 'Natty played Jintana alongside Nycha Nichapat as Da.',
      th: 'นัทตี้รับบทจินตนา ส่วนณิชา ณิชาพัชร์รับบทดา',
    },
  }],
  nychachacha: [{
    id: 'nycha-khemjira', date: '2025', lane: 0, kind: 'personalWork', title: 'Khemjira',
    source: 'https://www.mintmagth.com/story/love-on-hire-nycha-chacha', publisher: 'Mint Magazine',
    description: { zh: 'Nycha 饰演 Da。', en: 'Nycha played Da.', th: 'ณิชารับบทดา' },
  }, {
    id: 'nycha-frozen-valentine', date: '2026', lane: 0, kind: 'personalWork', title: 'Frozen Valentine',
    source: 'https://www.mintmagth.com/story/love-on-hire-nycha-chacha', publisher: 'Mint Magazine', workId: 'frozen-valentine',
    description: { zh: 'Nycha 饰演 Mint。', en: 'Nycha played Mint.', th: 'ณิชารับบทมิ้น' },
  }],
  mablepangjie: [{
    id: 'the-rules-cast', date: '2026', lane: 'joint', kind: 'sharedWork', title: 'The Rules',
    source: 'https://www.viu.com/ott/th/articles/the-rules-midnight-horror-series/', publisher: 'Viu',
    description: {
      zh: 'Viu 在《The Rules》开机报道中将 Mable 与 Pangjie 列入演员阵容。',
      en: 'Viu named Mable and Pangjie in the cast of The Rules in its production launch report.',
      th: 'Viu ระบุชื่อเมเบิ้ลและแป้งจี่ในรายชื่อนักแสดง The Rules ในข่าวเปิดกล้อง',
    },
  }],
  namtanfilm: [
    { id: 'namtan-who-are-you', date: '2020', lane: 0, kind: 'personalWork', title: 'Who Are You', source: 'https://www.gmmgrammy.com/newsroom/news-single.php?id=7472', publisher: 'GMM Grammy', description: { zh: 'Namtan 主演悬疑校园剧，分饰 Meen 与 Mind。', en: 'Namtan stars as Meen and Mind in the mystery drama.', th: 'Namtan แสดงนำเป็นมีนและมายในซีรีส์แนวลึกลับ' } },
    { id: 'film-home-school', date: '2023', lane: 1, kind: 'personalWork', title: 'Home School', source: 'https://www.gmm-tv.com/contents/playlist/G7m8J/?v=8jbx6', publisher: 'GMMTV', description: { zh: 'Film 出演《Home School》，并与剧组一同参加 School Rangers。', en: 'Film appears in Home School and joins its cast on School Rangers.', th: 'Film ร่วมแสดง Home School และออกรายการ School Rangers กับทีมนักแสดง' } },
    { id: 'pluto-announced', date: '2023-10-17', lane: 'joint', kind: 'pairAnnouncement', title: 'Pluto', source: 'https://thestandard.co/gmmtv2024-upabove-part1/', publisher: 'THE STANDARD · GMMTV 2024 event report', description: { zh: 'GMMTV 2024 发布会上公布双人主演《Pluto》。这是公开合作节点，不是私人关系起点。', en: 'Announced as the leads of Pluto at GMMTV 2024. A public work milestone, not a private relationship date.', th: 'ประกาศแสดงนำคู่กันใน Pluto ที่งาน GMMTV 2024 เป็นหมุดหมายการร่วมงาน ไม่ใช่วันเริ่มความสัมพันธ์ส่วนตัว' } },
  ],
};
export const cpNotices = {
  aomshelly: {
    id: 'shellypundao-joint-work-concluded', date: '2026-10-01', status: 'jointWorkConcluded',
    publisher: 'Motion Minds Entertainment', source: 'https://x.com/MotionMindsEntt/status/2105628905092915400', checkedAt: '2026-10-09',
    summary: {
      zh: 'Motion Minds Entertainment 公告：自 2026 年 10 月 1 日起，Shelly 与 Pundao 的共同工作活动及合作安排终止。此前已排定的工作将逐项审查，后续安排另行公布。既有共同作品与照片继续作为历史档案保留。',
      en: 'Motion Minds Entertainment announced the discontinuation of Shelly and Pundao’s joint professional activities effective 1 October 2026. Previously scheduled work will be reviewed individually, with further arrangements to be announced. Their shared work and photographs remain in this archive.',
      th: 'Motion Minds Entertainment ประกาศยุติการทำงานร่วมกันของ Shelly และ Pundao ตั้งแต่วันที่ 1 ตุลาคม 2026 งานที่กำหนดไว้ก่อนหน้านี้จะพิจารณาเป็นรายกรณีและแจ้งการจัดการต่อไป ผลงานและภาพร่วมกันยังคงเก็บไว้ในแฟ้มนี้',
    },
    images: [
      { language: 'th', page: 1, image: 'assets/cp/notices/shellypundao-2026-10-01-th-1.webp', source: 'https://pbs.twimg.com/media/HTiyU5sbAAAPAeP.jpg' },
      { language: 'th', page: 2, image: 'assets/cp/notices/shellypundao-2026-10-01-th-2.webp', source: 'https://pbs.twimg.com/media/HTiyU5pacAEYxAG.jpg' },
      { language: 'en', page: 1, image: 'assets/cp/notices/shellypundao-2026-10-01-en-1.webp', source: 'https://pbs.twimg.com/media/HTiyU5vbwAEmzUv.jpg' },
      { language: 'en', page: 2, image: 'assets/cp/notices/shellypundao-2026-10-01-en-2.webp', source: 'https://pbs.twimg.com/media/HTiyU5pacAAI2hB.jpg' },
    ],
  },

  yadatan: {
    id: 'tanyada-joint-work-concluded', date: '2026-06-02', status: 'jointWorkConcluded',
    publisher: 'Channel 3 · Play Park', source: 'https://x.com/PlayparkCH3/status/2061754833351451088', checkedAt: '2026-09-10',
    summary: {
      zh: '三台公告：Tan 与 Yada 双方同意结束工作搭档关系。公告感谢观众过去的支持，并邀请大家继续关注两人之后各自的作品。',
      en: 'Channel 3 announced that Tan and Yada mutually agreed to end their working partnership, and thanked fans for supporting their work together and their future individual projects.',
      th: 'ช่อง 3 ประกาศว่า Tan และ Yada ตกลงร่วมกันยุติการทำงานคู่กัน พร้อมขอบคุณแฟน ๆ และขอให้สนับสนุนผลงานในอนาคตของทั้งสองต่อไป',
    },
    images: [
      { language: 'th', image: 'assets/cp/notices/tanyada-2026-06-02-th.webp', source: 'https://pbs.twimg.com/media/HJzTFvza8AAIXKY?format=webp&name=large' },
      { language: 'en', image: 'assets/cp/notices/tanyada-2026-06-02-en.webp', source: 'https://pbs.twimg.com/media/HJzTFv0akAASuhd?format=webp&name=large' },
    ],
  },
  memiice: {
    id: 'icememi-joint-work-concluded', date: '2026-07-17', status: 'jointWorkConcluded',
    publisher: 'Heart Pop Studio', source: 'https://x.com/HeartPopStudio/status/2077938603075018757', checkedAt: '2026-09-10',
    summary: {
      zh: 'Heart Pop Studio 宣布 Ice 与 Memi 结束双人合作安排，说明这是基于各方工作方向与未来目标作出的决定。既有共同作品继续作为这一阶段的记录保留。',
      en: 'Heart Pop Studio announced the conclusion of Ice and Memi’s duo partnership, citing the parties’ working directions and future goals. Their shared work remains part of this archive.',
      th: 'Heart Pop Studio ประกาศยุติการทำงานคู่ของ Ice และ Memi ตามทิศทางการทำงานและเป้าหมายในอนาคตของทุกฝ่าย ผลงานร่วมกันยังคงเก็บไว้ในแฟ้มนี้',
    },
    images: [
      { language: 'th', image: 'assets/cp/notices/icememi-2026-07-17-th.webp', source: 'https://pbs.twimg.com/media/HNZSJJKb0AAWEHC?format=webp&name=large' },
      { language: 'en', image: 'assets/cp/notices/icememi-2026-07-17-en.webp', source: 'https://pbs.twimg.com/media/HNZSJJHbYAAa8ry?format=webp&name=large' },
    ],
  },
  enjoyjune: {
    id: 'enjoyjune-joint-work-concluded', date: '2026-07-23', status: 'jointWorkConcluded',
    publisher: 'Conversation Thailand · Media Passion', source: 'https://x.com/conversation_tl/status/2080246737474814097', checkedAt: '2026-09-10',
    summary: {
      zh: 'Conversation Thailand 公告：Enjoy 与 June 自 2026 年 7 月 23 日起结束双人合作。Enjoy 同时结束公司管理合作、转为独立艺人；June 继续留在公司发展。',
      en: 'Conversation Thailand announced that Enjoy and June concluded their duo work on 23 July 2026. Enjoy also ended her agency management agreement to work independently; June remains with the company.',
      th: 'Conversation Thailand ประกาศว่า Enjoy และ June ยุติการทำงานคู่ตั้งแต่ 23 กรกฎาคม 2026 โดย Enjoy ออกจากการดูแลของบริษัทเพื่อทำงานอิสระ ส่วน June ยังคงอยู่กับบริษัท',
    },
    images: [
      { language: 'th', image: 'assets/cp/notices/enjoyjune-2026-07-23-th.webp', source: 'https://pbs.twimg.com/media/HN6FYBFbAAAqNG4?format=webp&name=large' },
      { language: 'en', image: 'assets/cp/notices/enjoyjune-2026-07-23-en.webp', source: 'https://pbs.twimg.com/media/HN6FX4NaQAA32-1?format=webp&name=large' },
    ],
  },
  graceoaey: {
    id: 'graceoaey-joint-work-concluded', date: '2025-12-04', status: 'jointWorkConcluded',
    publisher: 'NEZT MEDIA · ZENSE MORE', source: 'https://x.com/zense_more/status/1996565165555548309', checkedAt: '2026-09-10',
    summary: {
      zh: 'NEZT 公告：Grace 与 Oaey 双方同意结束共同工作活动，决定考虑了各自的职业方向与未来目标。',
      en: 'NEZT announced that Grace and Oaey mutually agreed to conclude their joint work activities, considering their individual career directions and future goals.',
      th: 'NEZT ประกาศว่า Grace และ Oaey ได้ตกลงร่วมกันยุติการทำงานคู่กัน โดยพิจารณาทิศทางอาชีพและเป้าหมายในอนาคตของแต่ละคน',
    },
    images: [
      { language: 'th', image: 'assets/cp/notices/graceoaey-2025-12-04-th.webp', source: 'https://pbs.twimg.com/media/G7U5bu8bIAAAIMa?format=webp&name=large' },
      { language: 'en', image: 'assets/cp/notices/graceoaey-2025-12-04-en.webp', source: 'https://pbs.twimg.com/media/G7U5bvFbsAA7vRm?format=webp&name=large' },
    ],
  },
};
export const noticeForCp = id => cpNotices[id] || null;
export function timelineForCp(cp, media = []) {
  const milestones = [...(personalMilestones[cp.id] || []), ...cp.works.map(work => ({
    ...work, id: `work-${work.id}`, workId: work.id, date: work.year, lane: 'joint', kind: 'sharedWork',
  })), ...media.filter(item => item.date && item.category === 'music').map(item => ({
    ...item, id: `music-${item.id}`, lane: item.scope === 'solo' ? item.memberIndex : 'joint', kind: item.kind === 'mv' ? 'videoRelease' : 'musicRelease',
  }))];
  const notice = noticeForCp(cp.id);
  const child = childForCp(cp.id);
  if (child) milestones.push({ id: `child-${child.name}`, title: child.name, date: child.introduced, lane: 'joint', kind: 'characterWelcome', source: child.video.url, sectionId: 'cp-children' });
  if (notice) milestones.push({ ...notice, lane: 'joint', kind: 'conclusion' });
  // Year-only events stay in their own year; their order does not claim a day.
  milestones.sort((a, b) => a.date.localeCompare(b.date));
  return [...milestones, ...(cp.upcoming || []).map(work => ({
    ...work, id: `pending-${work.id}`, workId: work.id, date: null, lane: 'joint', kind: 'pendingWork',
  }))];
}
