/* ==========================================
   AstroPath - Interactive & Logic Script
   ========================================== */

// 1. Zodiac Sign Database
const ZODIAC_SIGNS = {
  aries: {
    id: "aries",
    name: "牡羊座",
    latin: "Aries",
    symbol: "♈",
    dateStart: [3, 21],
    dateEnd: [4, 19],
    element: "fire",
    elementZh: "火象星座",
    planet: "火星",
    traits: "熱情、果斷、勇敢、冒險心強",
    luckyColors: ["珊瑚紅", "#ff3366", "金黃色", "#ffd700"],
    compat: "射手座",
    wealthTip: "避免衝動消費，今日有小額投資機會。",
    loveTip: "展現你真誠的熱情，主動溝通能化解小摩擦。",
    careerTip: "直覺敏銳，適合做決策，但別忽略團隊意見。",
    healthTip: "注意頭部與眼部疲勞，適度休息。"
  },
  taurus: {
    id: "taurus",
    name: "金牛座",
    latin: "Taurus",
    symbol: "♉",
    dateStart: [4, 20],
    dateEnd: [5, 20],
    element: "earth",
    elementZh: "土象星座",
    planet: "金星",
    traits: "穩重、耐性、美感、務實",
    luckyColors: ["森林綠", "#11998e", "玫瑰粉", "#ffb6c1"],
    compat: "處女座",
    wealthTip: "穩健理財為上，留意市場長期收益計畫。",
    loveTip: "細水長流的陪伴是最溫暖的告白，親自下廚有加分效果。",
    careerTip: "腳踏實地完成工作，你的努力正在被主管看見。",
    healthTip: "注意喉嚨保健，多補充溫開水。"
  },
  gemini: {
    id: "gemini",
    name: "雙子座",
    latin: "Gemini",
    symbol: "♊",
    dateStart: [5, 21],
    dateEnd: [6, 21],
    element: "air",
    elementZh: "風象星座",
    planet: "水星",
    traits: "機智、善交際、好奇心、多才多藝",
    luckyColors: ["檸檬黃", "#fff200", "天空藍", "#00d2d3"],
    compat: "天秤座",
    wealthTip: "資訊交流中藏有財富商機，多與朋友討論。",
    loveTip: "風趣幽默的話題能拉近彼此距離，多分享趣事。",
    careerTip: "思維活躍，能提出創新的方案，適合腦力激盪。",
    healthTip: "注意呼吸系統，維持室內空氣流通。"
  },
  cancer: {
    id: "cancer",
    name: "巨蟹座",
    latin: "Cancer",
    symbol: "♋",
    dateStart: [6, 22],
    dateEnd: [7, 22],
    element: "water",
    elementZh: "水象星座",
    planet: "月亮",
    traits: "溫柔、感性、家庭觀念、直覺強",
    luckyColors: ["銀白色", "#e2ebf0", "珍珠灰", "#cfd9df"],
    compat: "雙魚座",
    wealthTip: "適合進行居家美化投資，偏財運一般。",
    loveTip: "給予伴侶足夠的安全感，今晚適合待在家中溫馨度過。",
    careerTip: "細心與同理心讓你成為團隊的潤滑劑，協助他人會帶來好運。",
    healthTip: "注意消化系統，飲食宜清淡。"
  },
  leo: {
    id: "leo",
    name: "獅子座",
    latin: "Leo",
    symbol: "♌",
    dateStart: [7, 23],
    dateEnd: [8, 22],
    element: "fire",
    elementZh: "火象星座",
    planet: "太陽",
    traits: "自信、慷慨、領導力、熱情洋溢",
    luckyColors: ["金色", "#ffa502", "琥珀橙", "#ff7f50"],
    compat: "牡羊座",
    wealthTip: "消費慾望較強，注意控制預算，避免打腫臉充胖子。",
    loveTip: "自信的笑容是你最大的魅力所在，大方展現自己吧！",
    careerTip: "展現領導能力的時刻，勇於承擔責任將獲得讚賞。",
    healthTip: "注意心血管保養，避免過度劇烈運動。"
  },
  virgo: {
    id: "virgo",
    name: "處女座",
    latin: "Virgo",
    symbol: "♍",
    dateStart: [8, 23],
    dateEnd: [9, 22],
    element: "earth",
    elementZh: "土象星座",
    planet: "水星",
    traits: "細心、完美主義、理性、守秩序",
    luckyColors: ["橄欖綠", "#2ed573", "大地棕", "#a8a8a8"],
    compat: "摩羯座",
    wealthTip: "適合做財務審查與記帳，能發現不必要的開支。",
    loveTip: "少一些挑剔，多一些包容。讚美對方能增進感情。",
    careerTip: "條理清晰，排版與細節處理完美，工作效率極高。",
    healthTip: "注意放鬆精神，避免因焦慮導致胃痛。"
  },
  libra: {
    id: "libra",
    name: "天秤座",
    latin: "Libra",
    symbol: "♎",
    dateStart: [9, 23],
    dateEnd: [10, 23],
    element: "air",
    elementZh: "風象星座",
    planet: "金星",
    traits: "優雅、公正、和諧、追求美感",
    luckyColors: ["粉藍色", "#70a1ff", "蜜桃粉", "#ff7f50"],
    compat: "水瓶座",
    wealthTip: "在合作關係中有獲利機會，合夥項目進展順利。",
    loveTip: "展現你的優雅與傾聽能力，平衡雙方需求是關鍵。",
    careerTip: "適合處理客戶協調與合約談判，展現外交手腕。",
    healthTip: "留意腰部與腎臟負擔，多喝水，避免憋尿。"
  },
  scorpio: {
    id: "scorpio",
    name: "天蠍座",
    latin: "Scorpio",
    symbol: "♏",
    dateStart: [10, 24],
    dateEnd: [11, 22],
    element: "water",
    elementZh: "水象星座",
    planet: "冥王星",
    traits: "神秘、專注、意志堅強、洞察力",
    luckyColors: ["深酒紅", "#800020", "神祕黑", "#1e1e24"],
    compat: "巨蟹座",
    wealthTip: "直覺極強，可能會有意料之外的偏財運，注意適可而止。",
    loveTip: "深沉的情感需要坦誠釋放，試著放開防備，真心交談。",
    careerTip: "超強的專注力讓你突破瓶頸，默默耕耘將迎來爆發。",
    healthTip: "注意生殖系統與泌尿系統的衛生保健。"
  },
  sagittarius: {
    id: "sagittarius",
    name: "射手座",
    latin: "Sagittarius",
    symbol: "♐",
    dateStart: [11, 23],
    dateEnd: [12, 21],
    element: "fire",
    elementZh: "火象星座",
    planet: "木星",
    traits: "樂觀、自由、哲學思考、愛冒險",
    luckyColors: ["紫羅蘭", "#57606f", "寶藍色", "#1e90ff"],
    compat: "雙子座",
    wealthTip: "財運隨貴人而來，多參加聚會能獲取有用的投資資訊。",
    loveTip: "共同計畫一場旅行或探索新事物，能讓感情迅速升溫。",
    careerTip: "大局觀清晰，適合規劃長遠目標，但細節還需他人協助。",
    healthTip: "注意大腿與臀部緊繃，適合做些伸展操。"
  },
  capricorn: {
    id: "capricorn",
    name: "摩羯座",
    latin: "Capricorn",
    symbol: "♑",
    dateStart: [12, 22],
    dateEnd: [1, 19],
    element: "earth",
    elementZh: "土象星座",
    planet: "土星",
    traits: "有抱負、紀律、沉穩、負責",
    luckyColors: ["炭灰色", "#2f3542", "海軍藍", "#2f3640"],
    compat: "金牛座",
    wealthTip: "一分耕耘一分收穫，穩步累積是最佳的理財道路。",
    loveTip: "雖然你不善甜言蜜語，但實際的行動能讓對方感到溫暖與安心。",
    careerTip: "高強度的耐心與執行力，即使任務繁重也能穩紮穩打完成。",
    healthTip: "注意關節與骨骼保護，避免長久坐姿不良。"
  },
  aquarius: {
    id: "aquarius",
    name: "水瓶座",
    latin: "Aquarius",
    symbol: "♒",
    dateStart: [1, 20],
    dateEnd: [2, 18],
    element: "air",
    elementZh: "風象星座",
    planet: "天王星",
    traits: "獨立、創新、博愛、追求獨特",
    luckyColors: ["螢光藍", "#00f0ff", "丁香紫", "#c8d6e5"],
    compat: "天秤座",
    wealthTip: "理財概念獨特，適合研究新興科技或概念性投資。",
    loveTip: "像朋友般的相處模式最讓你感到舒適，保持適度的個人空間。",
    careerTip: "靈感源源不絕，適合提出破天荒的構想，打破陳規。",
    healthTip: "注意血液循環，四肢易冰冷者需做好保暖。"
  },
  pisces: {
    id: "pisces",
    name: "雙魚座",
    latin: "Pisces",
    symbol: "♓",
    dateStart: [2, 19],
    dateEnd: [3, 20],
    element: "water",
    elementZh: "水象星座",
    planet: "海王星",
    traits: "浪漫、善良、直覺、富有同情心",
    luckyColors: ["湖水綠", "#1dd1a1", "霧粉紫", "#ff9ff3"],
    compat: "巨蟹座",
    wealthTip: "容易因同情心或情緒化而破財，購物前請三思。",
    loveTip: "浪漫的情調是生活的防腐劑，給對方製造一個小驚喜吧！",
    careerTip: "敏銳的藝術感知與設計能力，在創意領域能發光發熱。",
    healthTip: "睡眠品質關鍵，睡前可泡腳或聽心靈音樂放鬆。"
  }
};

// 2. Tarot Cards Database (Major Arcana)
const TAROT_CARDS = [
  { name: "愚者 (The Fool)", symbol: "🔮", meaning: "象徵新的旅程、無限潛能、信任與冒險。今天適合勇敢跨出舒適圈，相信宇宙的安排。" },
  { name: "魔術師 (The Magician)", symbol: "✨", meaning: "象徵創造力、專注力、溝通與轉化。你具備完成目標的所有能力，相信自己能創造奇蹟。" },
  { name: "女祭司 (The High Priestess)", symbol: "🌙", meaning: "象徵直覺、無意識、智慧與沉靜。今天適合向內探索，聆聽你內心深處那微弱卻堅定的聲音。" },
  { name: "女皇 (The Empress)", symbol: "🌸", meaning: "象徵豐盛、孕育、自然與感官享受。生活充滿富足感，今天適合犒賞自己並沉浸在美的事物中。" },
  { name: "皇帝 (The Emperor)", symbol: "👑", meaning: "象徵結構、穩定、權力與保護。今日適合展現紀律，建立合理的秩序，堅定執行自己的計劃。" },
  { name: "教皇 (The Hierophant)", symbol: "⛪", meaning: "象徵傳統、智慧引導、學習與信仰。向經驗豐富的長者求教，或在常規體制內行事，將能獲得庇護。" },
  { name: "戀人 (The Lovers)", symbol: "💞", meaning: "象徵和諧、選擇、關係與吸引力。這是一個人際關係極佳的一天，面臨抉擇時，請跟隨你的心意。" },
  { name: "戰車 (The Chariot)", symbol: "⚔️", meaning: "象徵意志力、克服障礙、方向感與勝利。專注於你的目標，主動出擊，你終能戰勝當前的挑戰。" },
  { name: "力量 (The Strength)", symbol: "🦁", meaning: "象徵內心力量、勇氣、耐心與溫柔的掌控。運用同理心與耐性，比起強硬對抗，以柔克剛更能解決問題。" },
  { name: "隱士 (The Hermit)", symbol: "🏮", meaning: "象徵自我反省、內在指引、孤獨與智慧。今天適合短暫退隱，給自己一點獨處的空間，思考長遠的未來。" },
  { name: "命運之輪 (Wheel of Fortune)", symbol: "🎡", meaning: "象徵改變、轉機、運氣與命中注定。生命有起有落，順應變局，好運將悄然降臨在有準備的人身上。" },
  { name: "正義 (Justice)", symbol: "⚖️", meaning: "象徵公平、真理、因果與負責任的決策。做人做事秉持良心，客觀評估，宇宙將給予你最公正的回報。" },
  { name: "倒吊人 (The Hanged Man)", symbol: "🌲", meaning: "象徵等待、換位思考、犧牲與獲得新視角。放手抗拒，試著從不同的角度看待困境，答案自會顯現。" },
  { name: "死神 (Death)", symbol: "💀", meaning: "象徵結束、轉化、重生與割捨。舊的不去新的不來，勇敢告別不再適合你的事物，準備迎接新生。" },
  { name: "節制 (Temperance)", symbol: "🏺", meaning: "象徵平衡、調和、耐心與心靈的淨化。維持生活作息的平衡，與人溝通保持中庸之道，內心將無比寧靜。" },
  { name: "惡魔 (The Devil)", symbol: "🔥", meaning: "象徵誘惑、執著、物質束縛。檢視自己是否對某種習慣或關係過度沉溺，適時敲響警鐘自我解放。" },
  { name: "高塔 (The Tower)", symbol: "⚡", meaning: "象徵突發的變革、啟迪、打破舊觀念。突如其來的改變雖帶來震盪，卻是打破束縛、重建更穩固基石的契機。" },
  { name: "星星 (The Star)", symbol: "⭐", meaning: "象徵希望、信心、療癒與宇宙指引。經歷風雨後的平靜，點亮你心中的希望之光，未來一片坦途。" },
  { name: "月亮 (The Moon)", symbol: "🐺", meaning: "象徵不安、直覺、幻象與潛意識。今日情緒起伏較大，別被眼前的迷霧欺騙，相信你的第六感。" },
  { name: "太陽 (The Sun)", symbol: "☀️", meaning: "象徵成功、喜悅、活力與光明。這是無比幸運的一天，能量滿滿，你的熱情與光芒將感染身邊的每個人。" },
  { name: "審判 (Judgement)", symbol: "🎺", meaning: "象徵覺醒、重大決定、原諒與重生。重新檢視過往，你已經做好了迎向更高生命層次的準備。" },
  { name: "世界 (The World)", symbol: "🌍", meaning: "象徵圓滿、完成、旅程終點與新循環。你已達到某個里程碑，感謝過往的付出，慶祝屬於你的勝利吧。" }
];

// 3. Dynamic Fortune Text Generator based on Date Seed
function getSeedFromString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
}

function randomSeeded(seed) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function generateFortuneText(signId, period, dateStr) {
  // Use date + sign + period as seed
  const seedKey = `${signId}-${period}-${dateStr}`;
  const seed = getSeedFromString(seedKey);
  
  const sign = ZODIAC_SIGNS[signId];
  
  // Dynamic fortune descriptors pools
  const introPool = [
    `在璀璨星空的指引下，${sign.name}今天迎來了特殊的宇宙能量。`,
    `守護星${sign.planet}與星群呈現完美的和諧角度，為${sign.name}注入了飽滿的氣場。`,
    `今日的星盤對${sign.name}相當友善，周遭的磁場正在悄然轉變。`,
    `當前星相呈現一種內省的平靜，這對${sign.name}來說是個整理步調的好時機。`,
    `天空中閃爍的星軌預示著，${sign.name}正站在機會的交叉路口。`
  ];
  
  const overallPool = [
    `整體運勢極佳，事情發展往往心想事成。`,
    `今天你需要更多傾聽自己內心的聲音，不盲從他人的意見。`,
    `運勢平穩，適合按部就班地執行計畫，不要急於求成。`,
    `今日磁場略微波動，遇到事情請保持冷靜與客觀。`,
    `生活節奏有些緊湊，但你靈活的應變能力能讓你游刃有餘。`
  ];

  const lovePool = [
    `感情上多展現貼心的一面。${sign.loveTip}`,
    `戀愛磁場熱烈。${sign.loveTip}`,
    `今日情感以平淡溫馨為主。${sign.loveTip}`,
    `與伴侶的互動中，信任是關鍵。${sign.loveTip}`,
    `單身者有機會在特別的場合遇到磁場相近的人。${sign.loveTip}`
  ];

  const careerPool = [
    `工作學業方面進展順利。${sign.careerTip}`,
    `今天專注力十足。${sign.careerTip}`,
    `適合處理細節和繁瑣的事務。${sign.careerTip}`,
    `團隊合作是關鍵。${sign.careerTip}`,
    `可能會面臨一些突發狀況，但你的應變力能完美解決。${sign.careerTip}`
  ];

  const wealthPool = [
    `財運方面，${sign.wealthTip}`,
    `金錢運氣不錯。${sign.wealthTip}`,
    `財務支出需多加留意。${sign.wealthTip}`,
    `今天有利於做長遠的理財規劃。${sign.wealthTip}`,
    `可能會有小額的意外收益。${sign.wealthTip}`
  ];

  const outroPool = [
    `祝您度過充滿驚喜與光芒的一天！`,
    `只要保持正面積極的心態，好運自然會被你吸引前來。`,
    `記得適時放鬆身心，宇宙正默默保護著你。`,
    `去擁抱每一個變化，它們都是成長的養分。`,
    `相信自己的直覺，穩步向前吧。`
  ];

  const r1 = Math.floor(randomSeeded(seed) * introPool.length);
  const r2 = Math.floor(randomSeeded(seed + 1) * overallPool.length);
  const r3 = Math.floor(randomSeeded(seed + 2) * lovePool.length);
  const r4 = Math.floor(randomSeeded(seed + 3) * careerPool.length);
  const r5 = Math.floor(randomSeeded(seed + 4) * wealthPool.length);
  const r6 = Math.floor(randomSeeded(seed + 5) * outroPool.length);

  let periodText = "今日";
  if (period === "tomorrow") periodText = "明日";
  if (period === "weekly") periodText = "本週";
  if (period === "monthly") periodText = "本月";

  return `${introPool[r1]} ${periodText}${overallPool[r2]} ${r3 % 2 === 0 ? lovePool[r3] : ''} ${r4 % 2 === 0 ? careerPool[r4] : ''} ${wealthPool[r5]} ${outroPool[r6]}`;
}

// 4. Interactive Background Stars Canvas
function initStarsCanvas() {
  const canvas = document.getElementById("stars-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  
  let stars = [];
  let mouse = { x: null, y: null };
  const starsCount = 150;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  class Star {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.8 + 0.2;
      this.speedX = Math.random() * 0.05 - 0.025;
      this.speedY = Math.random() * 0.05 - 0.025;
      this.alpha = Math.random();
      this.alphaSpeed = Math.random() * 0.01 + 0.003;
      this.baseColor = Math.random() > 0.5 ? '255, 255, 255' : (Math.random() > 0.5 ? '0, 240, 255' : '225, 0, 255');
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around bounds
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;

      // Twinkle alpha
      this.alpha += this.alphaSpeed;
      if (this.alpha > 1 || this.alpha < 0.1) {
        this.alphaSpeed = -this.alphaSpeed;
      }

      // Mouse interactive wind effect
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          const force = (180 - dist) / 180;
          this.x += (dx / dist) * force * 0.8;
          this.y += (dy / dist) * force * 0.8;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.baseColor}, ${this.alpha})`;
      ctx.shadowBlur = this.size * 4;
      ctx.shadowColor = `rgba(${this.baseColor}, ${this.alpha})`;
      ctx.fill();
      ctx.shadowBlur = 0; // Reset shadow for efficiency
    }
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < starsCount; i++) {
      stars.push(new Star());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
      star.update();
      star.draw();
    });
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  resizeCanvas();
  animate();
}

// 5. App State & Core Logic
let currentSign = "aries";
let currentPeriod = "today";

function getTodayString() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function updateFortuneDisplay() {
  const sign = ZODIAC_SIGNS[currentSign];
  if (!sign) return;

  const dateStr = getTodayString();
  const seedKey = `${sign.id}-${currentPeriod}-${dateStr}`;
  const seed = getSeedFromString(seedKey);

  // 1. Meta information
  document.getElementById("sign-large-symbol").textContent = sign.symbol;
  
  // Dynamic glow effects depending on sign elements
  const iconEl = document.getElementById("sign-large-symbol");
  iconEl.style.background = `var(--${sign.element}-grad)`;
  iconEl.style.webkitBackgroundClip = "text";
  iconEl.style.webkitTextFillColor = "transparent";
  iconEl.style.filter = `drop-shadow(var(--${sign.element}-glow))`;
  
  document.getElementById("sign-display-name").textContent = `${sign.name} ${sign.latin}`;
  
  // Format Date range
  const startMonth = sign.dateStart[0];
  const startDay = sign.dateStart[1];
  const endMonth = sign.dateEnd[0];
  const endDay = sign.dateEnd[1];
  document.getElementById("sign-display-date").textContent = `${startMonth}/${startDay} - ${endMonth}/${endDay}`;
  
  // Element and planet tags
  document.getElementById("sign-display-element").textContent = sign.elementZh;
  document.getElementById("sign-display-planet").textContent = `守護星：${sign.planet}`;

  // 2. Tab Highlights
  document.querySelectorAll(".tab-btn").forEach(btn => {
    if (btn.dataset.period === currentPeriod) {
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
    } else {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    }
  });

  // 3. Dynamic Fortune Scores
  // Overall, Love, Career, Wealth, Health
  const sOverall = Math.floor(randomSeeded(seed + 10) * 40) + 60; // 60 - 100
  const sLove = Math.floor(randomSeeded(seed + 20) * 40) + 60;
  const sCareer = Math.floor(randomSeeded(seed + 30) * 40) + 60;
  const sWealth = Math.floor(randomSeeded(seed + 40) * 40) + 60;
  const sHealth = Math.floor(randomSeeded(seed + 50) * 40) + 60;

  const scoreMap = {
    "score-overall": sOverall,
    "score-love": sLove,
    "score-career": sCareer,
    "score-wealth": sWealth,
    "score-health": sHealth
  };

  for (const [id, score] of Object.entries(scoreMap)) {
    const fillEl = document.getElementById(id);
    const valEl = document.getElementById(id.replace("score", "score-val"));
    
    fillEl.style.width = `${score}%`;
    fillEl.style.background = `var(--${sign.element}-grad)`;
    fillEl.style.boxShadow = `0 0 10px rgba(${sign.element === 'fire' ? '255,75,43' : (sign.element === 'earth' ? '17,153,142' : (sign.element === 'air' ? '0,198,255' : '225,0,255'))}, 0.5)`;
    
    valEl.textContent = `${score}%`;
  }

  // 4. Fortune Description Text
  const descriptionText = generateFortuneText(currentSign, currentPeriod, dateStr);
  document.getElementById("fortune-description-text").textContent = descriptionText;

  // 5. Lucky Properties
  // Generate seeded lucky properties
  const colorsList = [
    { name: "玫瑰粉", hex: "#ffb6c1" },
    { name: "珊瑚紅", hex: "#ff3366" },
    { name: "薄荷綠", hex: "#1dd1a1" },
    { name: "芥末黃", hex: "#ffc048" },
    { name: "薰衣草紫", hex: "#d896ff" },
    { name: "琥珀橙", hex: "#ff7f50" },
    { name: "天空藍", hex: "#70a1ff" },
    { name: "香檳金", hex: "#f1c40f" },
    { name: "炭石黑", hex: "#2f3542" },
    { name: "象牙白", hex: "#f5f6fa" }
  ];
  
  const luckyColorObj = colorsList[Math.floor(randomSeeded(seed + 60) * colorsList.length)];
  const luckyNum = Math.floor(randomSeeded(seed + 70) * 9) + 1;
  const luckyHourStart = Math.floor(randomSeeded(seed + 80) * 12) + 8; // 8:00 - 20:00
  const luckyHourEnd = luckyHourStart + 2;
  
  // Pick compat sign
  const allSignsKeys = Object.keys(ZODIAC_SIGNS);
  const compatSignKey = allSignsKeys[Math.floor(randomSeeded(seed + 90) * allSignsKeys.length)];
  const compatSignName = ZODIAC_SIGNS[compatSignKey].name;

  // Render lucky properties
  const colorValEl = document.getElementById("lucky-color");
  colorValEl.innerHTML = `<span class="color-dot" style="background-color: ${luckyColorObj.hex};"></span>${luckyColorObj.name}`;
  
  document.getElementById("lucky-number").textContent = luckyNum;
  document.getElementById("lucky-time").textContent = `${luckyHourStart}:00 - ${luckyHourEnd}:00`;
  document.getElementById("lucky-compat").textContent = compatSignName;
}

// 6. Rotating Zodiac Wheel Logic
function setupZodiacWheel() {
  const wheel = document.getElementById("zodiac-wheel");
  if (!wheel) return;

  const wheelItems = wheel.querySelectorAll(".wheel-item");
  const signsOrder = [
    "aries", "taurus", "gemini", "cancer", "leo", "virgo", 
    "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"
  ];

  // Rotate wheel to center selected sign
  function rotateToSign(signId) {
    const index = signsOrder.indexOf(signId);
    if (index === -1) return;

    // We want the selected sign at the very top (angle 0).
    // The items are arranged at calc(360deg / 12 * i).
    // To bring item at index to 0deg (top), the container needs to rotate by:
    // angle = - (360 / 12) * index
    const angle = -(360 / 12) * index;
    wheel.style.transform = `rotate(${angle}deg)`;

    // Update selected class
    wheelItems.forEach(item => {
      if (item.dataset.sign === signId) {
        item.classList.add("selected");
      } else {
        item.classList.remove("selected");
      }
    });

    // Update active highlight in Grid
    document.querySelectorAll(".grid-card").forEach(card => {
      if (card.dataset.sign === signId) {
        card.classList.add("active");
      } else {
        card.classList.remove("active");
      }
    });
  }

  // Click on wheel item
  wheelItems.forEach(item => {
    item.addEventListener("click", () => {
      const sign = item.dataset.sign;
      if (sign) {
        currentSign = sign;
        rotateToSign(sign);
        updateFortuneDisplay();
      }
    });
  });

  // Basic drag/spin logic for mouse/touch
  let isDragging = false;
  let startAngle = 0;
  let currentRotation = 0;

  function getAngle(clientX, clientY) {
    const rect = wheel.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    return Math.atan2(dy, dx) * (180 / Math.PI);
  }

  function handleStart(clientX, clientY) {
    isDragging = true;
    wheel.style.transition = "none"; // Disable smooth transition during drag
    
    // Parse current rotate value if it exists
    const style = window.getComputedStyle(wheel);
    const transform = style.getPropertyValue("transform");
    if (transform && transform !== "none") {
      const values = transform.split('(')[1].split(')')[0].split(',');
      const a = values[0];
      const b = values[1];
      currentRotation = Math.round(Math.atan2(b, a) * (180 / Math.PI));
    }
    
    startAngle = getAngle(clientX, clientY) - currentRotation;
  }

  function handleMove(clientX, clientY) {
    if (!isDragging) return;
    const angle = getAngle(clientX, clientY);
    currentRotation = angle - startAngle;
    wheel.style.transform = `rotate(${currentRotation}deg)`;
  }

  function handleEnd() {
    if (!isDragging) return;
    isDragging = false;
    wheel.style.transition = "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)";
    
    // Snap to closest zodiac slice (30deg per slice)
    // Remember item 0 is top (0 deg). To center a slice, we snap rotation to a multiple of 30deg.
    let normalizedRotation = currentRotation % 360;
    if (normalizedRotation < 0) normalizedRotation += 360;

    // Find closest segment index
    // Rotation is negative as we rotate clockwise, so:
    // angle = -30 * index
    // index = Math.round(-rotation / 30)
    let index = Math.round(-currentRotation / 30) % 12;
    if (index < 0) index += 12;

    const targetSign = signsOrder[index];
    currentSign = targetSign;
    rotateToSign(targetSign);
    updateFortuneDisplay();
  }

  // Mouse drag event listeners
  wheel.addEventListener("mousedown", (e) => {
    if (e.target.closest(".wheel-item")) return; // Don't intercept segment clicks
    handleStart(e.clientX, e.clientY);
  });
  window.addEventListener("mousemove", (e) => {
    handleMove(e.clientX, e.clientY);
  });
  window.addEventListener("mouseup", handleEnd);

  // Touch drag event listeners
  wheel.addEventListener("touchstart", (e) => {
    if (e.target.closest(".wheel-item")) return;
    const touch = e.touches[0];
    handleStart(touch.clientX, touch.clientY);
  }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    handleMove(touch.clientX, touch.clientY);
  }, { passive: false });
  window.addEventListener("touchend", handleEnd);

  // Initial rotate to center the default selected sign (Aries)
  rotateToSign(currentSign);
}

// 7. Render Zodiac Grid
function renderZodiacGrid() {
  const grid = document.getElementById("zodiac-grid");
  if (!grid) return;

  grid.innerHTML = "";

  Object.values(ZODIAC_SIGNS).forEach(sign => {
    const startMonth = sign.dateStart[0];
    const startDay = sign.dateStart[1];
    const endMonth = sign.dateEnd[0];
    const endDay = sign.dateEnd[1];

    const card = document.createElement("article");
    card.className = `grid-card glass-panel ${sign.id === currentSign ? 'active' : ''}`;
    card.dataset.sign = sign.id;
    card.dataset.element = sign.element;
    
    // Add accessibility
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    card.innerHTML = `
      <span class="grid-symbol" style="background: var(--${sign.element}-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${sign.symbol}</span>
      <h3 class="grid-name">${sign.name}</h3>
      <p class="grid-date">${startMonth}/${startDay} - ${endMonth}/${endDay}</p>
    `;

    // Click handler to select and scroll to wheel
    const selectSign = () => {
      currentSign = sign.id;
      
      // Update wheel rotation
      const wheel = document.getElementById("zodiac-wheel");
      if (wheel) {
        const signsOrder = [
          "aries", "taurus", "gemini", "cancer", "leo", "virgo", 
          "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"
        ];
        const index = signsOrder.indexOf(currentSign);
        const angle = -(360 / 12) * index;
        wheel.style.transform = `rotate(${angle}deg)`;
        
        // Update wheel items active state
        wheel.querySelectorAll(".wheel-item").forEach(item => {
          if (item.dataset.sign === currentSign) {
            item.classList.add("selected");
          } else {
            item.classList.remove("selected");
          }
        });
      }

      // Update grid highlights
      document.querySelectorAll(".grid-card").forEach(c => {
        c.classList.toggle("active", c.dataset.sign === currentSign);
      });

      // Update display
      updateFortuneDisplay();

      // Smooth scroll to top section
      document.getElementById("horoscope-wheel-section").scrollIntoView({ behavior: "smooth" });
    };

    card.addEventListener("click", selectSign);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectSign();
      }
    });

    // 3D Tilt Effect on Grid Cards
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Angle limits
      const maxRotate = 15;
      const rotateX = ((centerY - y) / centerY) * maxRotate;
      const rotateY = ((x - centerX) / centerX) * maxRotate;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0deg)";
    });

    grid.appendChild(card);
  });
}

// 8. Birthday Sign Calculator
function setupBirthdayCalculator() {
  const form = document.getElementById("zodiac-calc-form");
  const resultPanel = document.getElementById("calc-result");
  const resultTitle = document.getElementById("calc-result-title");
  const resultDesc = document.getElementById("calc-result-desc");
  const btnGoTo = document.getElementById("btn-go-to-fortune");

  if (!form) return;

  // Set default search date field to today
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  document.getElementById("birth-date").value = `${yyyy}-${mm}-${dd}`;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dateVal = document.getElementById("birth-date").value;
    if (!dateVal) return;

    const birthDate = new Date(dateVal);
    const month = birthDate.getMonth() + 1; // 1-12
    const day = birthDate.getDate();

    // Determine zodiac sign
    let matchedSignKey = null;

    for (const [key, sign] of Object.entries(ZODIAC_SIGNS)) {
      const [startM, startD] = sign.dateStart;
      const [endM, endD] = sign.dateEnd;

      // Handle standard ranges (e.g. 3/21 - 4/19)
      if (
        (month === startM && day >= startD) ||
        (month === endM && day <= endD)
      ) {
        matchedSignKey = key;
        break;
      }
    }

    // Edge case: Capricorn spans Dec 22 - Jan 19
    if (!matchedSignKey) {
      matchedSignKey = "capricorn";
    }

    const sign = ZODIAC_SIGNS[matchedSignKey];
    if (sign) {
      resultPanel.classList.remove("hidden");
      resultTitle.textContent = `${sign.symbol} ${sign.name} (${sign.latin})`;
      resultDesc.textContent = `${sign.dateStart[0]}/${sign.dateStart[1]} - ${sign.dateEnd[0]}/${sign.dateEnd[1]} | ${sign.elementZh} | 守護星：${sign.planet}`;
      
      // Update data attribute for dynamic results actions
      btnGoTo.dataset.targetSign = matchedSignKey;
      
      // Smooth scroll into results
      resultPanel.scrollIntoView({ behavior: "smooth" });
    }
  });

  // Action button: View fortune
  btnGoTo.addEventListener("click", () => {
    const targetSign = btnGoTo.dataset.targetSign;
    if (targetSign) {
      currentSign = targetSign;
      
      // Rotate Wheel
      const wheel = document.getElementById("zodiac-wheel");
      if (wheel) {
        const signsOrder = [
          "aries", "taurus", "gemini", "cancer", "leo", "virgo", 
          "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"
        ];
        const index = signsOrder.indexOf(currentSign);
        const angle = -(360 / 12) * index;
        wheel.style.transform = `rotate(${angle}deg)`;
        
        // Update wheel items active state
        wheel.querySelectorAll(".wheel-item").forEach(item => {
          if (item.dataset.sign === currentSign) {
            item.classList.add("selected");
          } else {
            item.classList.remove("selected");
          }
        });
      }

      // Update grid highlight
      document.querySelectorAll(".grid-card").forEach(card => {
        card.classList.toggle("active", card.dataset.sign === currentSign);
      });

      updateFortuneDisplay();
      
      // Scroll to wheel section
      document.getElementById("horoscope-wheel-section").scrollIntoView({ behavior: "smooth" });
    }
  });
}

// 9. Tarot Board Game Logic
function setupTarotGame() {
  const cards = document.querySelectorAll(".tarot-card-wrapper");
  const resetArea = document.getElementById("tarot-reset-area");
  const btnReset = document.getElementById("btn-reset-tarot");
  let hasDrawn = false;

  cards.forEach(wrapper => {
    const innerCard = wrapper.querySelector(".tarot-card");
    
    wrapper.addEventListener("click", () => {
      if (hasDrawn || innerCard.classList.contains("flipped")) return;

      hasDrawn = true;
      
      // Pick a random tarot card
      const randomIndex = Math.floor(Math.random() * TAROT_CARDS.length);
      const tarot = TAROT_CARDS[randomIndex];

      // Populate content of the clicked card back face
      const cardBack = wrapper.querySelector(".tarot-card-back");
      cardBack.innerHTML = `
        <div class="tarot-content">
          <h3 class="tarot-name">${tarot.name}</h3>
          <div class="tarot-img-mock" style="background-image: linear-gradient(135deg, #0f0a28, #1c0f4f); color: var(--neon-gold); text-shadow: 0 0 10px rgba(255, 215, 0, 0.6); border-color: rgba(255, 215, 0, 0.4);">${tarot.symbol}</div>
          <p class="tarot-meaning">${tarot.meaning}</p>
        </div>
      `;

      // Flip the card
      innerCard.classList.add("flipped");

      // Dim other cards slightly
      cards.forEach(otherWrapper => {
        if (otherWrapper !== wrapper) {
          otherWrapper.style.opacity = "0.4";
          otherWrapper.style.pointerEvents = "none";
        }
      });

      // Show reset button
      resetArea.classList.remove("hidden");
    });
  });

  // Reset占卜
  btnReset.addEventListener("click", () => {
    hasDrawn = false;
    resetArea.classList.add("hidden");

    cards.forEach(wrapper => {
      const innerCard = wrapper.querySelector(".tarot-card");
      innerCard.classList.remove("flipped");
      wrapper.style.opacity = "1";
      wrapper.style.pointerEvents = "auto";
    });
  });
}

// 10. Navigation Active states logic
function setupNavigation() {
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        links.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${sectionId}`);
        });
      }
    });
  });
}

// Initialize on DOM Load
document.addEventListener("DOMContentLoaded", () => {
  initStarsCanvas();
  updateFortuneDisplay();
  setupZodiacWheel();
  renderZodiacGrid();
  setupBirthdayCalculator();
  setupTarotGame();
  setupNavigation();

  // Fortune Period Tabs Event Listeners
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentPeriod = btn.dataset.period;
      updateFortuneDisplay();
    });
  });
});
