const ICONS = {
  graduation: '<svg viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg>',
  globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
  money: '<svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>',
  mapPin: '<svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  check: '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  externalLink: '<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 0 1 12 6a5 5 0 0 1 7.5 6.6z"/></svg>',
  scale: '<svg viewBox="0 0 24 24"><path d="M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/></svg>',
  star: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>',
};

const scholarships = [
  {
    id: 1,
    name: "ทุน ODOS เพื่อพัฒนาประเทศ",
    org: "สำนักงาน ก.พ.",
    location: "domestic",
    levels: ["ม.ปลาย", "ปวช.", "ป.ตรี"],
    gpaMin: 2.5,
    funding: "full",
    country: "ไทย",
    field: "ทั่วไป / พัฒนาประเทศ",
    deadline: "ตามประกาศแต่ละรุ่น",
    deadlineMonth: 99,
    coverage: "ค่าเล่าเรียน ค่าใช้จ่ายรายเดือน และค่าใช้จ่ายที่เกี่ยวข้องตามเงื่อนไขโครงการ",
    description: "ทุนสำหรับนักเรียนและเยาวชนที่มีศักยภาพ เพื่อสนับสนุนการศึกษาต่อในสาขาที่ประเทศต้องการ เหมาะกับผู้ที่ต้องการเส้นทางทุนระยะยาวและมีเป้าหมายกลับมาพัฒนาชุมชนหรือประเทศ",
    url: "https://www.ocsc.go.th"
  },
  {
    id: 2,
    name: "ทุนมูลนิธิยุวพัฒน์",
    org: "มูลนิธิยุวพัฒน์",
    location: "domestic",
    levels: ["ม.ต้น", "ม.ปลาย", "ปวช."],
    gpaMin: 2.0,
    funding: "full",
    country: "ไทย",
    field: "นักเรียนขาดแคลนทุนทรัพย์",
    deadline: "ประมาณ มีนาคม - พฤษภาคม ของทุกปี",
    deadlineMonth: 3,
    coverage: "ทุนการศึกษาต่อเนื่องจนจบระดับชั้นตามเงื่อนไข",
    description: "ทุนสำหรับนักเรียนที่ขาดแคลนทุนทรัพย์แต่ตั้งใจเรียน สนับสนุนต่อเนื่องเพื่อช่วยลดภาระครอบครัวและเพิ่มโอกาสเรียนต่อ",
    url: "https://www.yuvabadhanafoundation.org"
  },
  {
    id: 3,
    name: "ทุนพระราชทาน ม.ท.ศ.",
    org: "มูลนิธิทุนการศึกษาพระราชทาน",
    location: "domestic",
    levels: ["ม.ปลาย", "ปวช.", "ป.ตรี"],
    gpaMin: 3.0,
    funding: "full",
    country: "ไทย",
    field: "นักเรียนเรียนดี ประพฤติดี",
    deadline: "ประมาณ มกราคม - มีนาคม ของทุกปี",
    deadlineMonth: 1,
    coverage: "ค่าเล่าเรียน ค่าใช้จ่ายรายเดือน และค่าอุปกรณ์การเรียน",
    description: "ทุนให้เปล่าสำหรับนักเรียนที่มีผลการเรียนดี ประพฤติดี และมีความตั้งใจศึกษาต่อ ตั้งแต่ระดับมัธยมปลายหรือสายอาชีพจนถึงปริญญาตรี",
    url: "https://www.moe.go.th"
  },
  {
    id: 4,
    name: "ทุนเสมอภาค กสศ.",
    org: "กองทุนเพื่อความเสมอภาคทางการศึกษา",
    location: "domestic",
    levels: ["ม.ต้น", "ม.ปลาย", "ปวช.", "ป.ตรี"],
    gpaMin: 0,
    funding: "full",
    country: "ไทย",
    field: "ลดความเหลื่อมล้ำทางการศึกษา",
    deadline: "ตามประกาศของ กสศ.",
    deadlineMonth: 99,
    coverage: "ค่าเล่าเรียนและค่าครองชีพตามประเภทโครงการ",
    description: "ทุนสำหรับนักเรียนยากจนหรือยากจนพิเศษ พิจารณาจากความจำเป็นของครอบครัวและบริบทพื้นที่เป็นหลัก เหมาะกับผู้ที่ต้องการความช่วยเหลือด้านโอกาสทางการศึกษา",
    url: "https://www.eef.or.th"
  },
  {
    id: 5,
    name: "ทุนมูลนิธิทิสโก้เพื่อการกุศล",
    org: "มูลนิธิทิสโก้",
    location: "domestic",
    levels: ["ม.ต้น", "ม.ปลาย", "ปวช.", "ป.ตรี"],
    gpaMin: 1.5,
    funding: "partial",
    country: "ไทย",
    field: "ช่วยเหลือนักเรียนยากจน",
    deadline: "ประมาณ พฤศจิกายน - มกราคม ของทุกปี",
    deadlineMonth: 11,
    coverage: "ทุนบางส่วนสำหรับค่าเล่าเรียนหรือค่าใช้จ่ายจำเป็น",
    description: "ทุนสำหรับนักเรียนและนักศึกษาที่ขาดแคลนทุนทรัพย์ ต้องการเงินสนับสนุนบางส่วนเพื่อให้เรียนต่อได้ต่อเนื่อง",
    url: "https://www.tiscofoundation.org"
  },
  {
    id: 6,
    name: "กองทุนเงินให้กู้ยืมเพื่อการศึกษา กยศ.",
    org: "กองทุนเงินให้กู้ยืมเพื่อการศึกษา",
    location: "domestic",
    levels: ["ม.ปลาย", "ปวช.", "ปวส.", "ป.ตรี"],
    gpaMin: 0,
    funding: "loan",
    country: "ไทย",
    field: "กู้ยืมเพื่อการศึกษา",
    deadline: "เปิดรับตามรอบปีการศึกษา",
    deadlineMonth: 5,
    coverage: "ค่าเล่าเรียนและค่าครองชีพแบบกู้ยืมตามหลักเกณฑ์",
    description: "ระบบกู้ยืมเพื่อการศึกษาสำหรับผู้ขาดแคลนทุนทรัพย์ ช่วยให้เรียนต่อได้และผ่อนชำระหลังสำเร็จการศึกษาตามเงื่อนไข",
    url: "https://www.studentloan.or.th"
  },
  {
    id: 7,
    name: "ทุนนวัตกรรมสายอาชีพชั้นสูง",
    org: "กองทุนเพื่อความเสมอภาคทางการศึกษา",
    location: "domestic",
    levels: ["ปวส.", "ป.ตรี"],
    gpaMin: 3.0,
    funding: "full",
    country: "ไทย",
    field: "สายอาชีพ / อุตสาหกรรมอนาคต",
    deadline: "ประมาณ มกราคม - มีนาคม ของทุกปี",
    deadlineMonth: 1,
    coverage: "ค่าเล่าเรียน ค่าครองชีพ และค่าอุปกรณ์",
    description: "ทุนสำหรับผู้เรียนสายอาชีพที่ต้องการต่อยอดในระดับสูง เน้นสาขาที่ตอบโจทย์อุตสาหกรรมและตลาดแรงงาน",
    url: "https://www.eef.or.th"
  },
  {
    id: 8,
    name: "ทุนมูลนิธิตั้งเซ็กกิม",
    org: "มูลนิธิตั้งเซ็กกิม",
    location: "domestic",
    levels: ["ม.ปลาย", "ป.ตรี"],
    gpaMin: 3.0,
    funding: "partial",
    country: "ไทย",
    field: "เรียนดี ขาดแคลนทุนทรัพย์",
    deadline: "ประมาณ ตุลาคม - ธันวาคม ของทุกปี",
    deadlineMonth: 10,
    coverage: "ทุนการศึกษาบางส่วนต่อเนื่องตามเกณฑ์",
    description: "ทุนสำหรับนักเรียนและนักศึกษาที่เรียนดี มีความประพฤติดี และต้องการเงินสนับสนุนค่าเล่าเรียน",
    url: "https://www.tangsekkimfoundation.or.th"
  },
  {
    id: 9,
    name: "ทุนประกายเพชร",
    org: "มหาวิทยาลัยเอกชนชั้นนำ",
    location: "domestic",
    levels: ["ป.ตรี"],
    gpaMin: 3.5,
    funding: "full",
    country: "ไทย",
    field: "ปริญญาตรี / เรียนดีมาก",
    deadline: "ประมาณ เมษายน - มิถุนายน ของทุกปี",
    deadlineMonth: 4,
    coverage: "ค่าเล่าเรียนเต็มจำนวนตามเงื่อนไขมหาวิทยาลัย",
    description: "ทุนสำหรับผู้สมัครปริญญาตรีที่มีผลการเรียนโดดเด่น เหมาะกับผู้ที่ต้องการลดค่าใช้จ่ายมหาวิทยาลัยและมีโปรไฟล์วิชาการแข็งแรง",
    url: "https://www.admissionpremium.com"
  },
  {
    id: 10,
    name: "ทุนธนาคารกรุงเทพ",
    org: "ธนาคารกรุงเทพ จำกัด (มหาชน)",
    location: "domestic",
    levels: ["ป.โท"],
    gpaMin: 3.0,
    funding: "full",
    country: "ไทย / ต่างประเทศ",
    field: "บริหารธุรกิจ / การเงิน / พัฒนาบุคลากร",
    deadline: "ประมาณ สิงหาคม - ตุลาคม ของทุกปี",
    deadlineMonth: 8,
    coverage: "ค่าเล่าเรียน ค่าครองชีพ และค่าเดินทางตามประกาศ",
    description: "ทุนระดับปริญญาโทสำหรับผู้มีศักยภาพด้านธุรกิจ การเงิน หรือสาขาที่เกี่ยวข้อง เหมาะกับผู้ที่ต้องการพัฒนาวิชาชีพในองค์กรขนาดใหญ่",
    url: "https://www.bangkokbank.com"
  },
  {
    id: 11,
    name: "ทุนเรียนต่อสายอาชีพ",
    org: "กองทุนเพื่อความเสมอภาคทางการศึกษา",
    location: "domestic",
    levels: ["ม.ปลาย", "ปวช."],
    gpaMin: 2.0,
    funding: "full",
    country: "ไทย",
    field: "สายอาชีพ / ทักษะอาชีพ",
    deadline: "ประมาณ มกราคม - มีนาคม ของทุกปี",
    deadlineMonth: 1,
    coverage: "ค่าเล่าเรียนและค่าครองชีพรายเดือน",
    description: "ทุนที่ช่วยให้นักเรียนเรียนต่อสายอาชีพได้ต่อเนื่อง เหมาะกับผู้ที่ต้องการเข้าสู่ตลาดแรงงานด้วยทักษะเฉพาะทาง",
    url: "https://www.eef.or.th"
  },
  {
    id: 12,
    name: "ทุน MEXT รัฐบาลญี่ปุ่น",
    org: "กระทรวงศึกษาธิการ วัฒนธรรม กีฬา วิทยาศาสตร์และเทคโนโลยี ญี่ปุ่น",
    location: "abroad",
    levels: ["ป.ตรี", "ป.โท", "ป.เอก"],
    gpaMin: 3.0,
    funding: "full",
    country: "ญี่ปุ่น",
    field: "ทุกสาขา / วิจัย / เทคโนโลยี",
    deadline: "ประมาณ เมษายน - มิถุนายน ของทุกปี",
    deadlineMonth: 4,
    coverage: "ค่าเล่าเรียน ค่าครองชีพรายเดือน และค่าเดินทาง",
    description: "ทุนรัฐบาลญี่ปุ่นที่มีชื่อเสียง ครอบคลุมหลายระดับการศึกษา เหมาะกับผู้ที่ต้องการเรียนต่อหรือทำวิจัยในญี่ปุ่น",
    url: "https://www.th.emb-japan.go.jp/itpr_th/jis_study.html"
  },
  {
    id: 13,
    name: "ทุน Chevening รัฐบาลสหราชอาณาจักร",
    org: "Foreign, Commonwealth & Development Office, UK",
    location: "abroad",
    levels: ["ป.โท"],
    gpaMin: 3.0,
    funding: "full",
    country: "สหราชอาณาจักร",
    field: "ภาวะผู้นำ / นโยบาย / สหวิทยาการ",
    deadline: "ประมาณ สิงหาคม - พฤศจิกายน ของทุกปี",
    deadlineMonth: 8,
    coverage: "ค่าเล่าเรียน ค่าครองชีพ ค่าเดินทาง และค่าวีซ่า",
    description: "ทุนปริญญาโท 1 ปีสำหรับผู้มีศักยภาพด้านภาวะผู้นำและประสบการณ์ทำงาน เหมาะกับผู้ที่ต้องการสร้างเครือข่ายระดับนานาชาติ",
    url: "https://www.chevening.org"
  },
  {
    id: 14,
    name: "ทุน Fulbright Thailand",
    org: "มูลนิธิการศึกษาไทย-อเมริกัน",
    location: "abroad",
    levels: ["ป.โท", "ป.เอก"],
    gpaMin: 3.0,
    funding: "full",
    country: "สหรัฐอเมริกา",
    field: "วิชาการ / วิจัย / แลกเปลี่ยนวัฒนธรรม",
    deadline: "ประมาณ มีนาคม - พฤษภาคม ของทุกปี",
    deadlineMonth: 3,
    coverage: "ค่าเล่าเรียน ค่าครองชีพ ประกันสุขภาพ และค่าเดินทาง",
    description: "ทุนสำหรับศึกษาต่อหรือทำวิจัยในสหรัฐอเมริกา เน้นความเป็นผู้นำ ความเข้าใจข้ามวัฒนธรรม และศักยภาพทางวิชาการ",
    url: "https://www.fulbrightthai.org"
  },
  {
    id: 15,
    name: "ทุนรัฐบาลจีน CSC",
    org: "China Scholarship Council",
    location: "abroad",
    levels: ["ป.ตรี", "ป.โท", "ป.เอก"],
    gpaMin: 2.75,
    funding: "full",
    country: "จีน",
    field: "ทุกสาขา / ภาษาจีน / วิทยาศาสตร์",
    deadline: "ประมาณ มกราคม - เมษายน ของทุกปี",
    deadlineMonth: 1,
    coverage: "ค่าเล่าเรียน ค่าหอพัก ค่าครองชีพ และประกันสุขภาพ",
    description: "ทุนรัฐบาลจีนสำหรับนักศึกษาต่างชาติ มีมหาวิทยาลัยและสาขาให้เลือกหลากหลาย เหมาะกับผู้ที่สนใจจีนศึกษา เทคโนโลยี หรือการเรียนในเอเชีย",
    url: "https://www.campuschina.org"
  },
  {
    id: 16,
    name: "ทุน Stipendium Hungaricum",
    org: "Tempus Public Foundation, Hungary",
    location: "abroad",
    levels: ["ป.ตรี", "ป.โท", "ป.เอก"],
    gpaMin: 2.5,
    funding: "full",
    country: "ฮังการี",
    field: "ยุโรป / ทุกสาขา",
    deadline: "ประมาณ พฤศจิกายน - มกราคม ของทุกปี",
    deadlineMonth: 11,
    coverage: "ค่าเล่าเรียน ค่าหอพัก ค่าครองชีพ และประกันสุขภาพ",
    description: "ทุนรัฐบาลฮังการีสำหรับนักศึกษาต่างชาติ มีหลักสูตรภาษาอังกฤษจำนวนมาก เหมาะกับผู้ที่ต้องการเรียนในยุโรปด้วยค่าใช้จ่ายต่ำ",
    url: "https://stipendiumhungaricum.hu"
  },
  {
    id: 17,
    name: "ทุนรัฐบาลอิตาลี MAECI",
    org: "Ministry of Foreign Affairs and International Cooperation, Italy",
    location: "abroad",
    levels: ["ป.โท", "ป.เอก"],
    gpaMin: 3.0,
    funding: "full",
    country: "อิตาลี",
    field: "ศิลปะ วิทยาศาสตร์ เทคโนโลยี และมนุษยศาสตร์",
    deadline: "ประมาณ พฤษภาคม - มิถุนายน ของทุกปี",
    deadlineMonth: 5,
    coverage: "ค่าเล่าเรียน ค่าครองชีพ และประกันสุขภาพตามประกาศ",
    description: "ทุนรัฐบาลอิตาลีสำหรับเรียนต่อระดับสูงในหลากหลายสาขา เหมาะกับผู้ที่สนใจศิลปะ การออกแบบ วิทยาศาสตร์ หรือเทคโนโลยี",
    url: "https://www.esteri.it/en/opportunita/borse-di-studio/"
  },
  {
    id: 18,
    name: "ทุนรัฐบาลเกาหลี GKS",
    org: "National Institute for International Education, Korea",
    location: "abroad",
    levels: ["ป.ตรี", "ป.โท", "ป.เอก"],
    gpaMin: 2.64,
    funding: "full",
    country: "เกาหลีใต้",
    field: "ทุกสาขา / ภาษาเกาหลี / เทคโนโลยี",
    deadline: "ประมาณ กุมภาพันธ์ - มีนาคม ของทุกปี",
    deadlineMonth: 2,
    coverage: "ค่าเล่าเรียน คอร์สภาษา ค่าเดินทาง ค่าครองชีพ และประกัน",
    description: "ทุนรัฐบาลเกาหลีสำหรับนักศึกษาต่างชาติ รวมคอร์สภาษาเกาหลี 1 ปี เหมาะกับผู้ที่ต้องการเรียนต่อในมหาวิทยาลัยเกาหลี",
    url: "https://www.studyinkorea.go.kr"
  },
  {
    id: 19,
    name: "ทุน ADB-JSP",
    org: "Asian Development Bank",
    location: "abroad",
    levels: ["ป.โท"],
    gpaMin: 3.0,
    funding: "full",
    country: "หลายประเทศในเอเชียและแปซิฟิก",
    field: "เศรษฐศาสตร์ การจัดการ นโยบายสาธารณะ",
    deadline: "ประมาณ ธันวาคม - เมษายน ของทุกปี",
    deadlineMonth: 12,
    coverage: "ค่าเล่าเรียน ค่าหอพัก ค่าหนังสือ ค่าเดินทาง และประกัน",
    description: "ทุนสำหรับเรียนปริญญาโทในสถาบันพันธมิตรของ ADB เน้นสาขาที่เกี่ยวกับการพัฒนา เศรษฐศาสตร์ นโยบาย และการจัดการ",
    url: "https://www.adb.org/what-we-do/education/japan-scholarship-program"
  },
  {
    id: 20,
    name: "ทุน Erasmus Mundus",
    org: "European Commission",
    location: "abroad",
    levels: ["ป.โท"],
    gpaMin: 3.0,
    funding: "full",
    country: "ยุโรปหลายประเทศ",
    field: "Joint Master / นานาชาติ",
    deadline: "ประมาณ ตุลาคม - มกราคม ของทุกปี",
    deadlineMonth: 10,
    coverage: "ค่าเล่าเรียน ค่าครองชีพ และค่าเดินทางตามโปรแกรม",
    description: "ทุนปริญญาโทร่วมในหลายมหาวิทยาลัยยุโรป เหมาะกับผู้ที่ต้องการประสบการณ์เรียนข้ามประเทศและเครือข่ายนานาชาติ",
    url: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
  },
  {
    id: 21,
    name: "ทุน ธปท. วิวัฒนไชยานุสรณ์",
    org: "ธนาคารแห่งประเทศไทย",
    location: "abroad",
    levels: ["ป.ตรี"],
    gpaMin: 3.5,
    funding: "full",
    country: "สหรัฐอเมริกา / สหราชอาณาจักร",
    field: "เศรษฐศาสตร์ / การเงิน",
    deadline: "ประมาณ กันยายน - พฤศจิกายน ของทุกปี",
    deadlineMonth: 9,
    coverage: "ค่าเล่าเรียน ค่าครองชีพ และค่าเดินทางครบตามประกาศ",
    description: "ทุนสำหรับนักเรียนมัธยมปลายที่มีผลการเรียนดีมากและสนใจเศรษฐศาสตร์หรือการเงิน มีเงื่อนไขกลับมาปฏิบัติงานตามประกาศ",
    url: "https://www.bot.or.th"
  },
  {
    id: 22,
    name: "ทุน ODOS ต่างประเทศ",
    org: "สำนักงาน ก.พ.",
    location: "abroad",
    levels: ["ปวส.", "ป.ตรี"],
    gpaMin: 2.5,
    funding: "full",
    country: "หลายประเทศ",
    field: "พัฒนาประเทศ / ต่างประเทศ",
    deadline: "ตามประกาศแต่ละรุ่น",
    deadlineMonth: 99,
    coverage: "ค่าเล่าเรียน ค่าครองชีพ และค่าเดินทางตามเงื่อนไข",
    description: "ทุนสำหรับผู้ผ่านการคัดเลือกเพื่อศึกษาต่อต่างประเทศในระดับ ปวส. หรือปริญญาตรี เหมาะกับผู้ที่ต้องการเส้นทางทุนพร้อมเป้าหมายพัฒนาประเทศ",
    url: "https://www.ocsc.go.th"
  }
];

const STORAGE_KEY = "scholarshipExplorer.savedIds";
const collator = new Intl.Collator("th", { sensitivity: "base" });

let currentResults = [];
let currentModalId = null;
let savedIds = loadSavedIds();
let compareIds = new Set();

const searchInput = document.getElementById("search-input");
const filterLevel = document.getElementById("filter-level");
const filterGpa = document.getElementById("filter-gpa");
const gpaValueEl = document.getElementById("gpa-value");
const filterLocation = document.getElementById("filter-location");
const filterFunding = document.getElementById("filter-funding");
const filterSort = document.getElementById("filter-sort");
const savedOnly = document.getElementById("saved-only");
const resetBtn = document.getElementById("reset-btn");
const cardsGrid = document.getElementById("cards-grid");
const countNumber = document.getElementById("count-number");
const recommendList = document.getElementById("recommend-list");
const savedList = document.getElementById("saved-list");
const compareTray = document.getElementById("compare-tray");

const statTotal = document.getElementById("stat-total");
const statDomestic = document.getElementById("stat-domestic");
const statAbroad = document.getElementById("stat-abroad");
const statSaved = document.getElementById("stat-saved");

const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalOrg = document.getElementById("modal-org");
const modalTags = document.getElementById("modal-tags");
const modalInfoGrid = document.getElementById("modal-info-grid");
const modalDesc = document.getElementById("modal-desc");
const modalLink = document.getElementById("modal-link");
const modalSave = document.getElementById("modal-save");
const modalCompare = document.getElementById("modal-compare");

const navbar = document.getElementById("navbar");
const filterChips = document.querySelectorAll(".filter-chip");

function loadSavedIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
  } catch {
    return new Set();
  }
}

function persistSavedIds() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...savedIds]));
}

function getScholarship(id) {
  return scholarships.find((item) => item.id === Number(id));
}

function normalize(value) {
  return String(value || "").toLowerCase().trim();
}

function getInitials(orgName) {
  const englishMatch = orgName.match(/^[A-Za-z]/);
  if (englishMatch) {
    return orgName
      .split(/\s+/)
      .filter((word) => word.length > 1)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
  }
  return orgName.slice(0, 2);
}

function locationTag(loc) {
  if (loc === "domestic") {
    return `<span class="tag tag--domestic">${ICONS.home} ในประเทศ</span>`;
  }
  return `<span class="tag tag--abroad">${ICONS.globe} ต่างประเทศ</span>`;
}

function fundingTag(type) {
  const map = {
    full: ["ทุนเต็มจำนวน", "tag--full", ICONS.check],
    partial: ["ทุนบางส่วน", "tag--partial", ICONS.shield],
    loan: ["ทุนกู้ยืม", "tag--loan", ICONS.money],
  };
  const [label, cls, icon] = map[type] || ["ไม่ระบุ", "", ""];
  return `<span class="tag ${cls}">${icon} ${label}</span>`;
}

function fundingLabel(type) {
  return {
    full: "ทุนเต็มจำนวน",
    partial: "ทุนบางส่วน",
    loan: "ทุนกู้ยืม",
  }[type] || "ไม่ระบุ";
}

function gpaLabel(gpa) {
  return gpa === 0 ? "ไม่กำหนด" : gpa.toFixed(2);
}

function levelLabels(levels) {
  return levels.join(" / ");
}

function getMatchScore(scholarship) {
  const level = filterLevel.value;
  const gpa = Number(filterGpa.value);
  const location = filterLocation.value;
  const funding = filterFunding.value;
  let score = 62;

  if (level) score += scholarship.levels.includes(level) ? 18 : -24;
  if (gpa > 1) score += scholarship.gpaMin <= gpa ? Math.min(18, 8 + (gpa - scholarship.gpaMin) * 4) : -32;
  if (location) score += scholarship.location === location ? 12 : -18;
  if (funding) score += scholarship.funding === funding ? 12 : -14;
  if (scholarship.funding === "full") score += 4;
  if (scholarship.gpaMin === 0) score += 3;

  return Math.max(0, Math.min(100, Math.round(score)));
}

function scholarshipMatchesSearch(scholarship, query) {
  if (!query) return true;
  const haystack = [
    scholarship.name,
    scholarship.org,
    scholarship.country,
    scholarship.field,
    scholarship.description,
    scholarship.deadline,
    scholarship.coverage,
  ].map(normalize).join(" ");
  return haystack.includes(query);
}

function getFilteredScholarships() {
  const query = normalize(searchInput.value);
  const level = filterLevel.value;
  const gpa = Number(filterGpa.value);
  const location = filterLocation.value;
  const funding = filterFunding.value;

  return scholarships.filter((scholarship) => {
    if (savedOnly.checked && !savedIds.has(scholarship.id)) return false;
    if (!scholarshipMatchesSearch(scholarship, query)) return false;
    if (level && !scholarship.levels.includes(level)) return false;
    if (gpa > 1 && scholarship.gpaMin > gpa) return false;
    if (location && scholarship.location !== location) return false;
    if (funding && scholarship.funding !== funding) return false;
    return true;
  });
}

function sortScholarships(list) {
  const mode = filterSort.value;
  return [...list].sort((a, b) => {
    if (mode === "gpa") return a.gpaMin - b.gpaMin || collator.compare(a.name, b.name);
    if (mode === "deadline") return a.deadlineMonth - b.deadlineMonth || collator.compare(a.name, b.name);
    if (mode === "name") return collator.compare(a.name, b.name);
    return getMatchScore(b) - getMatchScore(a) || a.gpaMin - b.gpaMin || collator.compare(a.name, b.name);
  });
}

function renderCards(list) {
  countNumber.textContent = list.length;

  if (list.length === 0) {
    cardsGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">${ICONS.search}</div>
        <h3 class="empty-state__title">ไม่พบทุนที่ตรงเงื่อนไข</h3>
        <p class="empty-state__desc">ลองปรับตัวกรอง ลดเกรดเฉลี่ย หรือปิดตัวเลือกแสดงเฉพาะทุนที่บันทึกไว้</p>
      </div>`;
    return;
  }

  cardsGrid.innerHTML = list.map((scholarship, index) => {
    const saved = savedIds.has(scholarship.id);
    const compared = compareIds.has(scholarship.id);
    const score = getMatchScore(scholarship);

    return `
      <article class="card" data-id="${scholarship.id}" style="animation-delay:${Math.min(index * 0.04, 0.4)}s" tabindex="0" role="button" aria-label="ดูรายละเอียด ${scholarship.name}">
        <div class="card__body">
          <div class="card__topline">
            <div class="card__avatar card__avatar--${scholarship.location}">${getInitials(scholarship.org)}</div>
            <div class="card__actions">
              <button class="card__icon-btn ${saved ? "active" : ""}" type="button" data-action="save" aria-pressed="${saved}" title="${saved ? "นำออกจากรายการบันทึก" : "บันทึกทุนนี้"}">${ICONS.heart}</button>
              <button class="card__icon-btn ${compared ? "active" : ""}" type="button" data-action="compare" aria-pressed="${compared}" title="${compared ? "นำออกจากการเปรียบเทียบ" : "เพิ่มเข้าเปรียบเทียบ"}">${ICONS.scale}</button>
            </div>
          </div>

          <div class="card__title-group">
            <div class="card__title">${scholarship.name}</div>
            <div class="card__org">${scholarship.org}</div>
          </div>

          <div class="card__tags">
            ${locationTag(scholarship.location)}
            ${fundingTag(scholarship.funding)}
          </div>

          <div class="card__score" aria-label="คะแนนความเหมาะสม ${score} เปอร์เซ็นต์">
            <div class="card__score-label">
              <span>${ICONS.star} ความเหมาะสม</span>
              <strong>${score}%</strong>
            </div>
            <span class="card__score-track"><span style="width:${score}%"></span></span>
          </div>

          <div class="card__details">
            <div class="card__detail"><span class="card__detail-icon">${ICONS.graduation}</span>${levelLabels(scholarship.levels)}</div>
            <div class="card__detail"><span class="card__detail-icon">${ICONS.mapPin}</span>${scholarship.country}</div>
            <div class="card__detail"><span class="card__detail-icon">${ICONS.calendar}</span>${scholarship.deadline}</div>
          </div>

          <div class="card__footer">
            <div class="card__gpa">${ICONS.chart} GPA ${gpaLabel(scholarship.gpaMin)}</div>
            <span class="card__cta">รายละเอียด ${ICONS.arrowRight}</span>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderRecommendations() {
  const topItems = sortScholarships(currentResults).slice(0, 3);

  if (topItems.length === 0) {
    recommendList.innerHTML = `<div class="mini-empty">ยังไม่มีทุนแนะนำจากตัวกรองนี้</div>`;
    return;
  }

  recommendList.innerHTML = topItems.map((item, index) => `
    <button class="recommend-item" type="button" data-open-id="${item.id}">
      <span class="recommend-item__rank">${index + 1}</span>
      <span class="recommend-item__body">
        <strong>${item.name}</strong>
        <small>${fundingLabel(item.funding)} - GPA ${gpaLabel(item.gpaMin)}</small>
      </span>
      <span class="recommend-item__score">${getMatchScore(item)}%</span>
    </button>
  `).join("");
}

function renderSavedList() {
  const savedItems = scholarships.filter((item) => savedIds.has(item.id));
  statSaved.textContent = savedItems.length;

  if (savedItems.length === 0) {
    savedList.innerHTML = `<div class="mini-empty">ยังไม่มีรายการบันทึก</div>`;
    return;
  }

  savedList.innerHTML = savedItems.map((item) => `
    <div class="saved-item">
      <button class="saved-item__main" type="button" data-open-id="${item.id}">
        <strong>${item.name}</strong>
        <span>${item.country} - ${fundingLabel(item.funding)}</span>
      </button>
      <button class="saved-item__remove" type="button" data-action="remove-saved" data-id="${item.id}" aria-label="นำ ${item.name} ออกจากรายการบันทึก">${ICONS.x}</button>
    </div>
  `).join("");
}

function renderCompareTray() {
  const comparedItems = [...compareIds].map(getScholarship).filter(Boolean);

  if (comparedItems.length === 0) {
    compareTray.innerHTML = `<div class="mini-empty">ยังไม่ได้เลือกทุนเพื่อเปรียบเทียบ</div>`;
    return;
  }

  const headerCells = comparedItems.map((item) => `
    <th>
      <span>${item.name}</span>
      <button type="button" data-action="remove-compare" data-id="${item.id}" aria-label="นำ ${item.name} ออกจากการเปรียบเทียบ">${ICONS.x}</button>
    </th>
  `).join("");

  const row = (label, getter) => `
    <tr>
      <td>${label}</td>
      ${comparedItems.map((item) => `<td>${getter(item)}</td>`).join("")}
    </tr>
  `;

  compareTray.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th>หัวข้อ</th>
            ${headerCells}
          </tr>
        </thead>
        <tbody>
          ${row("ประเภททุน", (item) => fundingLabel(item.funding))}
          ${row("ระดับ", (item) => levelLabels(item.levels))}
          ${row("GPA ขั้นต่ำ", (item) => gpaLabel(item.gpaMin))}
          ${row("ประเทศ", (item) => item.country)}
          ${row("ช่วงรับสมัคร", (item) => item.deadline)}
          ${row("ครอบคลุม", (item) => item.coverage)}
        </tbody>
      </table>
    </div>
  `;
}

function applyFilters() {
  currentResults = sortScholarships(getFilteredScholarships());
  renderCards(currentResults);
  renderRecommendations();
  renderSavedList();
  renderCompareTray();
}

function updateGpaSlider() {
  const value = Number(filterGpa.value);
  gpaValueEl.textContent = value.toFixed(2);
  const percent = ((value - 1) / 3) * 100;
  filterGpa.style.background = `linear-gradient(90deg, var(--primary) ${percent}%, var(--border) ${percent}%)`;
}

function toggleSave(id) {
  if (savedIds.has(id)) {
    savedIds.delete(id);
  } else {
    savedIds.add(id);
  }
  persistSavedIds();
  syncModalButtons();
  applyFilters();
}

function toggleCompare(id) {
  if (compareIds.has(id)) {
    compareIds.delete(id);
  } else {
    if (compareIds.size >= 3) {
      showToast("เลือกเปรียบเทียบได้สูงสุด 3 ทุน");
      return;
    }
    compareIds.add(id);
  }
  syncModalButtons();
  applyFilters();
}

function openModal(id) {
  const scholarship = getScholarship(id);
  if (!scholarship) return;

  currentModalId = scholarship.id;
  modalTitle.textContent = scholarship.name;
  modalOrg.textContent = scholarship.org;
  modalTags.innerHTML = `${locationTag(scholarship.location)} ${fundingTag(scholarship.funding)}`;

  modalInfoGrid.innerHTML = `
    <div class="modal__info-item">
      <div class="modal__info-label">${ICONS.graduation} ระดับการศึกษา</div>
      <div class="modal__info-value">${levelLabels(scholarship.levels)}</div>
    </div>
    <div class="modal__info-item">
      <div class="modal__info-label">${ICONS.chart} GPA ขั้นต่ำ</div>
      <div class="modal__info-value">${gpaLabel(scholarship.gpaMin)}</div>
    </div>
    <div class="modal__info-item">
      <div class="modal__info-label">${ICONS.mapPin} ประเทศ</div>
      <div class="modal__info-value">${scholarship.country}</div>
    </div>
    <div class="modal__info-item">
      <div class="modal__info-label">${ICONS.calendar} ช่วงรับสมัคร</div>
      <div class="modal__info-value">${scholarship.deadline}</div>
    </div>
    <div class="modal__info-item">
      <div class="modal__info-label">${ICONS.file} สาขาหรือจุดเด่น</div>
      <div class="modal__info-value">${scholarship.field}</div>
    </div>
    <div class="modal__info-item">
      <div class="modal__info-label">${ICONS.star} ความเหมาะสม</div>
      <div class="modal__info-value">${getMatchScore(scholarship)}%</div>
    </div>
    <div class="modal__info-item modal__info-item--full">
      <div class="modal__info-label">${ICONS.money} สิ่งที่ครอบคลุม</div>
      <div class="modal__info-value">${scholarship.coverage}</div>
    </div>
  `;

  modalDesc.textContent = scholarship.description;
  modalLink.href = scholarship.url;
  syncModalButtons();

  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function syncModalButtons() {
  if (!currentModalId) return;
  const isSaved = savedIds.has(currentModalId);
  const isCompared = compareIds.has(currentModalId);

  modalSave.classList.toggle("active", isSaved);
  modalSave.innerHTML = `${ICONS.heart} ${isSaved ? "บันทึกแล้ว" : "บันทึกทุนนี้"}`;
  modalSave.setAttribute("aria-pressed", String(isSaved));

  modalCompare.classList.toggle("active", isCompared);
  modalCompare.innerHTML = `${ICONS.scale} ${isCompared ? "อยู่ในตารางเปรียบเทียบ" : "เพิ่มเข้าเปรียบเทียบ"}`;
  modalCompare.setAttribute("aria-pressed", String(isCompared));
}

function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "";
  currentModalId = null;
}

function animateCounter(el, target) {
  const duration = 800;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function handleScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("active");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("active"), 2200);
}

function setupChips() {
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((item) => item.classList.remove("active"));
      chip.classList.add("active");
      filterLocation.value = chip.dataset.value;
      applyFilters();
    });
  });
}

function setupEventDelegation() {
  cardsGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".card");
    if (!card) return;

    const id = Number(card.dataset.id);
    const action = event.target.closest("[data-action]");

    if (action) {
      event.stopPropagation();
      if (action.dataset.action === "save") toggleSave(id);
      if (action.dataset.action === "compare") toggleCompare(id);
      return;
    }

    openModal(id);
  });

  cardsGrid.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.classList.contains("card")) {
      openModal(Number(event.target.dataset.id));
    }
  });

  recommendList.addEventListener("click", (event) => {
    const target = event.target.closest("[data-open-id]");
    if (target) openModal(Number(target.dataset.openId));
  });

  savedList.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-action='remove-saved']");
    if (remove) {
      toggleSave(Number(remove.dataset.id));
      return;
    }

    const target = event.target.closest("[data-open-id]");
    if (target) openModal(Number(target.dataset.openId));
  });

  compareTray.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-action='remove-compare']");
    if (remove) toggleCompare(Number(remove.dataset.id));
  });
}

function resetFilters() {
  searchInput.value = "";
  filterLevel.value = "";
  filterGpa.value = "1.00";
  filterLocation.value = "";
  filterFunding.value = "";
  filterSort.value = "recommended";
  savedOnly.checked = false;
  filterChips.forEach((chip) => chip.classList.remove("active"));
  document.querySelector('.filter-chip[data-value=""]').classList.add("active");
  updateGpaSlider();
  applyFilters();
}

function init() {
  animateCounter(statTotal, scholarships.length);
  animateCounter(statDomestic, scholarships.filter((item) => item.location === "domestic").length);
  animateCounter(statAbroad, scholarships.filter((item) => item.location === "abroad").length);
  statSaved.textContent = savedIds.size;

  updateGpaSlider();
  applyFilters();
  setupChips();
  setupEventDelegation();

  searchInput.addEventListener("input", applyFilters);
  filterLevel.addEventListener("change", applyFilters);
  filterGpa.addEventListener("input", () => {
    updateGpaSlider();
    applyFilters();
  });
  filterFunding.addEventListener("change", applyFilters);
  filterSort.addEventListener("change", applyFilters);
  savedOnly.addEventListener("change", applyFilters);
  resetBtn.addEventListener("click", resetFilters);

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) closeModal();
  });
  modalSave.addEventListener("click", () => {
    if (currentModalId) toggleSave(currentModalId);
  });
  modalCompare.addEventListener("click", () => {
    if (currentModalId) toggleCompare(currentModalId);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalOverlay.classList.contains("active")) closeModal();
  });
}

document.addEventListener("DOMContentLoaded", init);
