import { sourcedWork } from './cp-additional-data.js';

const checkedAt = '2026-12-16';
const work = (...args) => ({ ...sourcedWork(...args), checkedAt });

function pairing(id, members, aliases, credit, intro) {
  return {
    id, aliases, checkedAt, intro, image: null, events: [], shops: [],
    works: credit.sourceKind === 'announcement' ? [] : [credit],
    upcoming: credit.sourceKind === 'announcement' ? [credit] : [],
    names: members.map(([nickname]) => nickname),
    members: members.map(([nickname, fullName]) => ({
      name: nickname + ' ' + fullName, nickname, fullName, checkedAt, source: credit.source,
    })),
  };
}

export const decemberCpProfiles = [
  pairing('zaraarhoung', [['Zara', 'Rada Sommer'], ['Arhoung', 'Nattawadee Pipobpornchai']], ['ZaraArhoung'],
    { ...work('lucky-one', 'https://x.com/LuckyOneTH/status/2125889032295215359', 'pair'), sourceKind: 'announcement', publisher: 'WeTV · Lucky One' }, {
      zh: 'Zara 与 Arhoung 将共同主演 WeTV 的《Lucky One: When Heaven Sent You》，首播日期待公布。',
      en: 'Zara and Arhoung will star in WeTV’s Lucky One: When Heaven Sent You. The premiere date is pending.',
      th: 'ซาร่าและอาฮ๋วงนำแสดงใน ที่ฟ้ามาโปรด ของ WeTV ยังไม่กำหนดวันออกอากาศ',
    }),
  pairing('paifay', [['Pai', 'Chatnapha Khiaokham'], ['FayFay', 'Thittayaporn Prasertsom']], ['PaiFay', 'Paipai', 'Thitayaporn Prasertsom'],
    work('b-friend', 'https://www.youtube.com/watch?v=_Jburdn-pWk', 'storyline', ['Lan', 'Dawhan']), {
      zh: '《忘情之谊》里，Pai 饰演的医生 Lan 一直照顾着青梅竹马的 Dawhan（FayFay）。来到考艾后，两人与度假村主人 Lalin 的故事渐渐交织。',
      en: 'In B.Friend, Dr Lan (Pai) looks after her childhood friend Dawhan (FayFay). Their story intertwines with that of resort owner Lalin in Khao Yai.',
      th: 'ใน เจตนา (ไม่) ลืม หมอลัน (ปาย) ดูแลดาหวัน (เฟย์เฟย์) เพื่อนสนิทวัยเด็ก เมื่อมาถึงเขาใหญ่ เรื่องราวของทั้งคู่ก็เกี่ยวพันกับลลิน เจ้าของรีสอร์ต',
    }),
  pairing('meenalin', [['Meena', 'Rina Chatamonchai'], ['Lin', 'Malin Sae-lim']], ['MeenaLin', 'MeenMalin', 'Malin Chara-anan', 'มีนาหลิน'],
    work('petrichor', 'https://www.youtube.com/watch?v=ALE3mVSTFbY', 'supporting', ['Jiu', 'May']), {
      zh: '《铁锈味的雨滴》里，Meena 饰演警察 Jiu，Lin 饰演法医团队的 May。两人的感情线穿插在案件调查中。',
      en: 'Meena plays police captain Jiu and Lin plays May on the forensic team in the supporting romance in Petrichor.',
      th: 'มีนาและหลินรับบทคู่รองใน หยดฝนกลิ่นสนิม มีนารับบทผู้กองจิว ส่วนหลินรับบทเมย์ในทีมแพทย์นิติเวช',
    }),
  pairing('nychachacha', [['Nycha', 'Nichapat Sujipinyo'], ['Chacha', 'Kanokrak Ngamlikitlert']], ['NychaChacha', 'ณิชา', 'ชาช่า'],
    work('love-on-hire', 'https://www.mintmagth.com/story/love-on-hire-nycha-chacha', 'supporting', ['ไอย์', 'คิริน']), {
      zh: 'Nycha 与 Chacha 在《分手代理》中饰演副 CP，角色分别是 ไอย์ 和 คิริน。',
      en: 'Nycha and Chacha play the supporting couple ไอย์ and คิริน in Love On Hire.',
      th: 'ณิชาและชาช่ารับบทคู่รองใน รับจ้างเลิกรัก โดยณิชารับบทไอย์ และชาช่ารับบทคิริน',
    }),
];

const supportingWorks = {
  viewmim: work('us', 'https://www.youtube.com/watch?v=i316H5TYak8', 'supporting', ['Oat', 'Nene']),
  faygene: work('i-wanna-be-suptar', 'https://asiangl.com/actresses/fay-apisara-lertwisettheerakul/', 'supporting', ['Meedee', 'May']),
  yoghurtpang: work('oxytoxin', 'https://www.gmm-tv.com/news/4504/', 'supporting', ['Chelsea', 'Meimei']),
};

const searchAliases = { viewmim: '景米', pahnfond: '帕风' };

export function addDecemberCredits(cp) {
  const extra = supportingWorks[cp.id];
  const works = extra && !cp.works.some(item => item.id === extra.id) ? [...cp.works, extra] : cp.works;
  const latest = [...works, ...(cp.upcoming || [])].reduce((date, item) =>
    item.checkedAt && (!date || item.checkedAt > date) ? item.checkedAt : date, cp.checkedAt);
  const alias = searchAliases[cp.id];
  return { ...cp, ...(alias && { aliases: [...(cp.aliases || []), alias] }), works, checkedAt: latest };
}
