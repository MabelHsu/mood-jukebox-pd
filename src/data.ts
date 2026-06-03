import { MoodItem, TranslationSet, NoteItem } from "./types";

export const MOODS: MoodItem[] = [
  // 1. JAZZ HOP
  {
    id: 1,
    title: "Just Feels Right",
    title_zh: "剛剛好的微醺",
    icon: "🎷",
    ytId: "9aTvl2Rjb9k",
    vibe: "Warm, mellow brass and cozy beats. Everything slots into place perfectly, giving you that peaceful feeling when everything is 'just right'.",
    vibe_zh: "溫暖柔和的銅管與慵懶節奏。一切都完美地歸位，呈現那種『剛剛好』的平靜與愜意。",
    tags: "jazz hop brass feel good clean mellow warm cozy relaxing background study chill quiet"
  },
  {
    id: 2,
    title: "Laid-Back Familiarity",
    title_zh: "百聽不厭的頻率",
    icon: "📻",
    ytId: "91QkhIknYDA",
    vibe: "The classic laid-back lofi jazz hop you keep coming back to. Dusty vinyl clicks and smooth electric piano keys.",
    vibe_zh: "令人流連忘返的經典爵士嘻哈。佈滿灰塵的黑膠喀噠聲，伴隨溫潤的電鋼琴和弦。",
    tags: "lofi jazz hop laid back vinyl cozy coffee quiet late night familiarity memory chill study relax"
  },

  // 2. GROOVE HOUSE
  {
    id: 3,
    title: "Let It Slide",
    title_zh: "隨心所欲的午後",
    icon: "⛸️",
    ytId: "XCzwwio6wNc",
    vibe: "Upbeat house chords mixed with groove elements, encouraging you to let go of any tension and just slide through your thoughts.",
    vibe_zh: "輕快活潑的 house 和弦與律動交織，拂去所有緊繃的情緒，在思緒中自由穿梭。",
    tags: "house active groove slide dance positive summer breeze happiness relax speed bounce"
  },
  {
    id: 4,
    title: "Level Up Your Day",
    title_zh: "元氣滿滿的今日",
    icon: "✨",
    ytId: "eQMzmjxcRKQ",
    vibe: "A positive, sun-drenched vibe with light synths and bouncy keys, turning any average day into a lively adventure.",
    vibe_zh: "灑滿陽光的輕快氛圍，明亮的合成器與躍動的音鍵，為平凡的今日注入源源活力。",
    tags: "happy sun bouncy positive bright energy active upgrade productive house groove"
  },
  {
    id: 5,
    title: "Keep It Light",
    title_zh: "輕盈的呼吸",
    icon: "🍃",
    ytId: "6BBTFr-RKGs",
    vibe: "Gentle bouncing pop groove, unhurried and carefree. Perfect for tidying up your room or enjoying a slow Sunday morning.",
    vibe_zh: "輕柔跳躍的流行律動，不疾不徐。適合整理房間，或隨性度過軟綿綿的慵懶週日。",
    tags: "sunday light reset slow air calm cozy unhurried breezy carefree clean bounce pop"
  },
  {
    id: 6,
    title: "Don't Overthink It",
    title_zh: "大腦放假中",
    icon: "🧠",
    ytId: "buZlVCfN-QI",
    vibe: "A dynamic house pulse that coaxes you out of your overthinking mind and wraps you in physical, hypnotic rhythm.",
    vibe_zh: "動感的 house 節奏，帶你跳出過度思考的框架，沉浸在單純而迷人的音樂脈動中。",
    tags: "house groove active focus dance pulse dynamic overthink unwind escape"
  },
  {
    id: 7,
    title: "Happy Bounce Vibes",
    title_zh: "跳跳糖律動",
    icon: "🍭",
    ytId: "DBA3aol9fgU",
    vibe: "Upbeat, playful house groove with filtered synthesizer layers that feels like a crisp breeze on a warm summer afternoon.",
    vibe_zh: "俏皮輕快、帶有一點過濾器音效的 house 律動，像夏日午後微風般令人心情愉悅。",
    tags: "bounce house happy summer sun dynamic active cheerful fun sweet filtered"
  },
  {
    id: 8,
    title: "Light & Bouncy",
    title_zh: "輕舞飛揚",
    icon: "🌅",
    ytId: "de664aCl5Lw",
    vibe: "Warm summer twilight breeze, filtered chords and playful basslines under orange skies. Confident, modern house bounce.",
    vibe_zh: "夏日傍晚的暮色微風，溫暖的和弦搭上自信跳躍的貝斯，沉浸在橘紅色的浪漫都市律動中。",
    tags: "sunset warm house light active confidence twilight orange filter"
  },
  {
    id: 9,
    title: "Just a Little Bounce",
    title_zh: "微糖的跳躍感",
    icon: "🪐",
    ytId: "Uoy46abGD10",
    vibe: "Minimalist but deeply satisfying house elements designed for light focus, gentle swaying, or coding.",
    vibe_zh: "極簡而層次豐富的 house 風格，適合微專注、身體輕隨音樂搖擺，或是專心寫扣。",
    tags: "minimalist house focus steady study coding chill bounce soft pocket"
  },
  {
    id: 10,
    title: "Good Mood Loop",
    title_zh: "好心情循環",
    icon: "🔁",
    ytId: "GgbmtQc8Uno",
    vibe: "An infectious, looping four-on-the-floor house beat. It establishes a comforting background groove that lifts the room.",
    vibe_zh: "極具感染力的 house 四分音符重拍，在屋內建構起令人感到安心又振奮的背景微光。",
    tags: "loop house positive cheerful space active commute room vibing"
  },
  {
    id: 11,
    title: "Happy House",
    title_zh: "暖心電子小屋",
    icon: "🏠",
    ytId: "roN-8Jr42-w",
    vibe: "Feel-good filtered house textures and sparkling notes that fill the room with dynamic nostalgia.",
    vibe_zh: "充滿愉悅質感的過濾屋舍節奏，微亮的光采，讓房間瞬間充滿有溫度的動態懷舊氛圍。",
    tags: "house filtered nostalgic warm cozy happy glow night evening"
  },
  {
    id: 12,
    title: "Bright Days Groove",
    title_zh: "晴空下的漫步",
    icon: "☀️",
    ytId: "29hacu7ZWtI",
    vibe: "Optimistic, sunbeams filtering through the glass. A cheerful mix that guarantees a warm smile.",
    vibe_zh: "樂觀而溫暖，就像晨光穿透玻璃。愉快悠閒的混音，保證為你帶來溫暖微笑。",
    tags: "bright sunny solar morning smile happy positive optimistic drive house feel good"
  },

  // 3. GROOVE POP
  {
    id: 13,
    title: "Feel Good Vibes",
    title_zh: "療癒好心情",
    icon: "☕",
    ytId: "-abtC_YuE7k",
    vibe: "Slow morning, fresh thoughts, tidying up and finding peace in the small things. Dreamy and comforting.",
    vibe_zh: "緩慢的早晨，清晰的思緒，在收拾房間和微小日常中找到平靜。夢幻又暖心。",
    tags: "slow morning calm reset clean peaceful dreamy gentle soft relax study pop groove cafe"
  },
  {
    id: 14,
    title: "Gentle Groove",
    title_zh: "溫柔呢喃",
    icon: "🍵",
    ytId: "4JjgSddPHJs",
    vibe: "Soft acoustic touches blended with modern bedroom pop chords. Extremely pleasant background for sipping tea.",
    vibe_zh: "柔和的原聲音色融入現代臥室流行和弦，是在午後泡一杯熱茶時最舒服的背景陪伴。",
    tags: "soft bedroom tea gentle warm pop study romantic quiet lazy acoustic"
  },
  {
    id: 15,
    title: "Good Funk Mood",
    title_zh: "放克好心情",
    icon: "🎸",
    ytId: "mkLHAJ4Pzy8",
    vibe: "Upbeat bass snap with a funk edge, guaranteed to get your head nodding in confidence.",
    vibe_zh: "極富彈性的貝斯顆黎感與放克韻味，保證讓你自信地跟著節奏微微點頭。",
    tags: "funk bass happy bounce confident move body dynamic groovy hop pop"
  },
  {
    id: 16,
    title: "Touch of Rhythm",
    title_zh: "音符的溫度",
    icon: "🎹",
    ytId: "hLRadBWNV3o",
    vibe: "Chill beats with a slight organic, jazzy rhythm. Balances relaxing and active feelings.",
    vibe_zh: "帶有淡淡有機質感與爵士韻味的放鬆節奏。完美平衡了慵懶與專注的感覺。",
    tags: "jazz walk rhythm mellow acoustic evening lonely street cool stroll study focus key"
  },
  {
    id: 17,
    title: "Mood Lifter",
    title_zh: "心情升降梯",
    icon: "🎈",
    ytId: "GVv4kCa9jj8",
    vibe: "Bright chords overlaid with a bouncy tempo, lifting any dark thoughts away in a second.",
    vibe_zh: "明亮的和弦疊加上跳躍的拍子，瞬間將有些沉悶的心情輕拂帶走。",
    tags: "lift happy bright cheerful positive floating pop carefree cloud tempo"
  },
  {
    id: 18,
    title: "Cozy Feel-Good",
    title_zh: "舒心暖流",
    icon: "🧣",
    ytId: "I6l3vz7DbFY",
    vibe: "Soft, nostalgic background chords providing a cozy blanket of secure and warm pop textures.",
    vibe_zh: "柔和懷舊的背景和弦，彷彿在微涼的日子裡披上一條溫暖又安全的流行音樂毛毯。",
    tags: "cozy warm blanket soft nostalgia romantic room evening pillow pop"
  },
  {
    id: 19,
    title: "Easygoing Groove",
    title_zh: "自在散策",
    icon: "🕶️",
    ytId: "pTTKv0Kb5sc",
    vibe: "An easy, non-intrusive rhythmic bounce that keeps you company during long study sessions or slow afternoons.",
    vibe_zh: "隨和、無負擔的輕快節奏，在漫長的工作、唸書或慵懶的午後給你最自在的陪伴。",
    tags: "easygoing chill slow study soft afternoon light background bounce"
  },
  {
    id: 20,
    title: "Keep Going Stride",
    title_zh: "步履不停",
    icon: "👟",
    ytId: "la5gYfiQfU4",
    vibe: "A dynamic pop rhythm with encouraging pads to keep your flow active without stressing there.",
    vibe_zh: "帶有鼓舞感的高雅流行律動，不徐不疾地維持你的工作心流，溫和不催促。",
    tags: "active flow walk progress steady positive drive warm stride pop"
  },
  {
    id: 21,
    title: "Chill Mode On",
    title_zh: "一鍵放空",
    icon: "☁️",
    ytId: "l73B0xy93xw",
    vibe: "Dreamy bedroom pop chords that let your eyelids droop happily. Absolute peace.",
    vibe_zh: "夢幻又放鬆的臥室流行旋律，讓眼皮幸福地沉重，進入純粹舒適的放空模式。",
    tags: "chill lazy dream sleep bedroom cozy soft cloud floating pop"
  },
  {
    id: 22,
    title: "Soft Happy Pop",
    title_zh: "溫柔汽水",
    icon: "🧁",
    ytId: "BfKlGN-hhNM",
    vibe: "Sweet and bubbly melodic bounce. Perfect for driving, baking, or enjoying some happy self-care time.",
    vibe_zh: "甜滋滋、像汽水一樣冒泡的旋律跳躍。適合兜風、烘焙、或享受自相處的快樂時光。",
    tags: "sweet happy baking drive sun selfcare positive bubble pop romantic balloon"
  },
  {
    id: 23,
    title: "Good Days Only",
    title_zh: "今天只有好天氣",
    icon: "🌻",
    ytId: "gKHiiuoYU88",
    vibe: "Bright, sparkling keys with an optimistic hop, wiping the slate clean and welcoming new hope.",
    vibe_zh: "閃閃發光的晶瑩琴音與樂觀的跳躍感，徹底洗清昨天的陰霾，迎接嶄新的好天氣。",
    tags: "sunny happy positive hope clean clear sky bright day smile sunshine pop"
  },
  {
    id: 24,
    title: "A Little Escape",
    title_zh: "微小的小出走",
    icon: "📸",
    ytId: "f6sXQNm0Ogw",
    vibe: "Nostalgic pop bounce that feels like looking at sunset skyscrapers through a slightly blurred camera lens.",
    vibe_zh: "微微懷舊的流行律動，像是隔著有些朦朧的相機鏡頭，凝望著餘暉籠罩的摩天大樓。",
    tags: "escape romantic nostalgia urban twilight drive travel dream portrait photo night escape pop"
  },
  {
    id: 25,
    title: "In the Flow",
    title_zh: "專注的心流",
    icon: "🧶",
    ytId: "_Mbnmgn5zs8",
    vibe: "Smooth synthesizers and an active bassline that perfectly locks you into reading or deep concentration.",
    vibe_zh: "流暢溫潤的合成器音效與流動的貝斯線，幫你穩穩鎖定在閱讀、寫扣或深度專注中。",
    tags: "flow zone reading study coding active focus deep steady quiet reading book"
  },
  {
    id: 26,
    title: "Nothing Serious",
    title_zh: "沒什麼大不了",
    icon: "🤡",
    ytId: "yxymBXLmHPI",
    vibe: "Playful, light-hearted pop tempo. Reminder that it's okay to make mistakes, play around, and not take things too seriously.",
    vibe_zh: "好玩幽默、輕鬆無壓的流行拍子。溫馨提醒你：偶爾出點錯、淘氣一下，其實沒什麼大不了。",
    tags: "playful fun joke light humorous carefree silly chill happy bounce"
  },
  {
    id: 27,
    title: "Up and Away",
    title_zh: "高飛的心情",
    icon: "🎈",
    ytId: "fcd2JCB7xWo",
    vibe: "Bouncy, spacious chords that give you the feeling of rising above the clouds in a hot air balloon.",
    vibe_zh: "具有空氣感與反彈力道的和弦，帶來如同乘著熱氣球升上雲端般，空曠放飛的快樂。",
    tags: "fly cloud sky up optimistic happy clear bounce travel balloon dream pop"
  },
  {
    id: 28,
    title: "Enough for Me",
    title_zh: "這樣就很好了",
    icon: "🧸",
    ytId: "0gM5R_rbfCc",
    vibe: "Comfortable, warm and fully content rhythm. A song that whispers that you are doing fine just as you are.",
    vibe_zh: "舒適溫馨、內心無比富足的節奏。這首歌像是一聲溫柔的耳語：現在的你，就已經很好了。",
    tags: "content cozy secure warm selfcare love heart happy soft piano hug sweet peace"
  },
  {
    id: 29,
    title: "Off the Usual",
    title_zh: "日常微脫軌",
    icon: "🌀",
    ytId: "JwZVHXErqGE",
    vibe: "Off-beat pop patterns and creative sound textures, perfect for sparking inspiration or changing up your routine.",
    vibe_zh: "別具一格的非典型流行律動與創意音效編排，適合為思緒帶來新靈感，或打破沉悶常規。",
    tags: "creative art routine inspiration dynamic weird positive groove active idea"
  },

  // 4. GROOVE | HIP POP
  {
    id: 30,
    title: "Rhythm of Movement",
    title_zh: "步態律動",
    icon: "🚶",
    ytId: "AA6HpnoXJdc",
    vibe: "An elegant, head-nodding hip-hop groove that naturally puts a cool bounce in your step as you stroll glowing streets.",
    vibe_zh: "優雅誘人、忍不住點頭的嘻哈律動，在繁華閃爍的街道散步時，自然而然踏出酷酷的步伐。",
    tags: "hip hop walk street cool night city stroll confident groove walk urban"
  },
  {
    id: 31,
    title: "Balanced Groove",
    title_zh: "完美的重力平衡",
    icon: "⚖️",
    ytId: "k1LX34OtUNI",
    vibe: "Perfect ratio of boom-bap drums and dusty nostalgic jazz loops. Clean, warm, deeply centering.",
    vibe_zh: "鼓點配重與懷舊爵士取樣的黃金比例。乾淨、暖心，能讓浮躁的心靈完美沈靜下來。",
    tags: "balanced lofi jazz focus steady calm clear smooth study vibe warm quiet concentration"
  },
  {
    id: 32,
    title: "Never Get Tired",
    title_zh: "無限播放的午後",
    icon: "♾️",
    ytId: "nMWBXXHxgqY",
    vibe: "Smooth hip-pop beat with an addictive looping melody. An evergreen vibe that keeps you company for hours without weariness.",
    vibe_zh: "滑順的嘻哈流行節奏，配上聽不膩的循環旋律。經典綠洲般的存在，陪伴你數小時也不覺倦怠。",
    tags: "infinite groove hip hop loop cafe evening late study work repeat evergreen mellow"
  }
];

export const STR: Record<"en" | "zh", TranslationSet> = {
  en: {
    title: "Gdan Pudding's Mood Jukebox",
    subtitle: "powered by grgr_playlist · jazz hop & groove",
    pwr: "NOW SPINNING",
    vibeLabel: "HOW DO YOU FEEL? >",
    placeholder: "e.g. a rainy sunday, a little nostalgic, need to focus…",
    search: "FIND MY GROOVE",
    shuffle: "SURPRISE ME ⇄",
    nowHead: "NOW PLAYING",
    moodMatch: "MOOD MATCH",
    pressPlay: "press play",
    play: "PLAY",
    pause: "PAUSE",
    prev: "▲ PREV",
    next: "NEXT ▼",
    discHead: "ON THE TURNTABLE",
    tapPlay: "tap vinyl or press keys to play ♪",
    nowFrom: "♫",
    cantPlay: "can't play here —",
    openYt: "open in YouTube",
    notesHead: "STICKY NOTES",
    notesCap: "leave a little note ♡",
    notesPlaceholder: "write something sweet…",
    notesAdd: "STICK IT",
    hint: "music streams live from grgr_playlist on YouTube · search works in 中文 too!"
  },
  zh: {
    title: "Gdan Pudding 的心情點唱機",
    subtitle: "音樂來自 grgr_playlist · 爵士嘻哈 & groove",
    pwr: "播放中",
    vibeLabel: "你現在的心情？>",
    placeholder: "例：下雨的週日、有點懷舊、想專心一下…",
    search: "找我的 groove",
    shuffle: "隨機來一首 ⇄",
    nowHead: "正在播放",
    moodMatch: "心情契合度",
    pressPlay: "按播放鍵",
    play: "播放",
    pause: "暫停",
    prev: "▲ 上一首",
    next: "下一首 ▼",
    discHead: "唱片轉盤",
    tapPlay: "點擊唱片或控制鍵播放 ♪",
    nowFrom: "♫",
    cantPlay: "這裡沒辦法播放 —",
    openYt: "在 YouTube 開啟",
    notesHead: "心情留言板",
    notesCap: "留下一張小紙條 ♡",
    notesPlaceholder: "寫點什麼吧…",
    notesAdd: "貼上去",
    hint: "音樂由 grgr_playlist 在 YouTube 上即時播放 · 中文搜尋也通！"
  }
};

export const EXAMPLES = [
  { en: "a rainy sunday, a little nostalgic", zh: "下雨的週日，有點懷舊" },
  { en: "need to focus and get work done", zh: "想專心把事情做完" },
  { en: "late night city walk", zh: "深夜的城市散步" },
  { en: "happy warm golden hour", zh: "開心溫暖的黃金時刻" },
  { en: "relaxing with a midnight snack", zh: "配著宵夜放鬆一下" }
];

export const SEED_NOTES_EN: NoteItem[] = [
  { id: "seed-ea", text: "🎁 Made for you — match your mood to find your groove ♡", color: "n-yellow", rot: -3 },
  { id: "seed-eb", text: "Hi @gdan_pudding! Curated beats are perfect for today 🎧", color: "n-pink", rot: 2.5 },
  { id: "seed-ec", text: "Tip: Write anything of how you feel inside! 🔮", color: "n-blue", rot: -1.5 }
];

export const SEED_NOTES_ZH: NoteItem[] = [
  { id: "seed-za", text: "🎁 為你做的 — 跟著心情，找一首屬於你的 groove ♡", color: "n-yellow", rot: -3 },
  { id: "seed-zb", text: "Hi @gdan_pudding! 配上 grgr 的音樂剛剛好 🎧", color: "n-pink", rot: 2.5 },
  { id: "seed-zc", text: "Tip: 輸入你現在的心情 — 中文也通！", color: "n-blue", rot: -1.5 }
];

export const NOTE_COLORS = ["n-yellow", "n-blue", "n-pink", "n-green"];

const STOP_WORDS = new Set(
  "the a an of to that from it its and or for with you your was were is are be like into need want feel feeling".split(" ")
);

const SYNONYMS: Record<string, string[]> = {
  chill: ["chill", "relax", "relaxed", "calm", "mellow", "cozy", "cosy", "unwind"],
  rainy: ["rainy", "rain", "grey", "gray", "cozy", "wistful"],
  night: ["night", "late", "midnight", "dark", "evening"],
  focus: ["focus", "study", "work", "concentrate", "productive", "steady", "working"],
  happy: ["happy", "upbeat", "sunny", "bright", "content", "joyful", "good"],
  nostalgic: ["nostalgic", "retro", "old", "vintage", "warm", "memory", "throwback"],
  groovy: ["groovy", "groove", "funky", "smooth", "bounce", "pocket", "jazzy"],
  walk: ["walk", "walking", "stroll", "commute", "city", "street"],
  morning: ["morning", "sunrise", "fresh", "reset", "new", "slow"],
  sad: ["sad", "blue", "melancholy", "lonely", "down", "tired"],
  coffee: ["coffee", "cafe", "tea", "warm", "cozy"]
};

const CHINESE_MAP: Record<string, string[]> = {
  "放鬆": ["relax", "chill", "calm"],
  "療癒": ["calm", "cozy", "relax"],
  "放空": ["chill", "relax", "calm"],
  "雨": ["rainy", "rain", "cozy"],
  "下雨": ["rainy", "rain"],
  "陰": ["grey", "rainy", "calm"],
  "專注": ["focus", "study", "work"],
  "讀書": ["study", "focus"],
  "工作": ["work", "focus", "steady"],
  "唸書": ["study", "focus"],
  "安靜": ["calm", "quiet", "mellow"],
  "夜": ["night", "late"],
  "晚上": ["night", "late", "evening"],
  "深夜": ["night", "midnight", "late"],
  "宵夜": ["night", "cozy", "fun"],
  "早": ["morning", "fresh"],
  "早晨": ["morning", "fresh", "reset"],
  "早上": ["morning", "fresh"],
  "週日": ["sunday", "slow", "reset"],
  "假日": ["slow", "relax"],
  "開心": ["happy", "upbeat", "bright"],
  "快樂": ["happy", "upbeat"],
  "難過": ["sad", "blue", "melancholy"],
  "累": ["tired", "chill", "mellow"],
  "疲憊": ["tired", "mellow", "night"],
  "散步": ["walk", "stroll", "city"],
  "城市": ["city", "walk", "street"],
  "咖啡": ["coffee", "cafe", "warm"],
  "復古": ["retro", "nostalgic", "vintage"],
  "懷舊": ["nostalgic", "warm", "retro"],
  "律動": ["groovy", "groove", "funky"],
  "溫暖": ["warm", "cozy"],
  "黃昏": ["sunset", "golden", "warm", "nostalgic"],
  "傍晚": ["sunset", "golden", "evening"],
  "黑膠": ["vinyl", "retro", "boombap"],
  "嘻哈": ["boombap", "groovy", "beats"]
};

function tokenizeEN(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, " ")
    .split(/\s+/)
    .map(t => t.replace(/'s?$/, ""))
    .filter(t => t.length > 2 && !STOP_WORDS.has(t));
}

function expandSynonyms(token: string): string[] {
  let output = [token];
  for (const key in SYNONYMS) {
    if (SYNONYMS[key].includes(token)) {
      output = output.concat(SYNONYMS[key]);
    }
  }
  return output;
}

function getChineseTags(raw: string): string[] {
  let output: string[] = [];
  for (const key in CHINESE_MAP) {
    if (raw.includes(key)) {
      output = output.concat(CHINESE_MAP[key]);
    }
  }
  return output;
}

export function queryTokens(query: string): string[] {
  const enTokens = tokenizeEN(query).flatMap(expandSynonyms);
  const cnTokens = getChineseTags(query);
  return Array.from(new Set([...enTokens, ...cnTokens]));
}

export function moodTokens(mood: MoodItem): Set<string> {
  const combined = `${mood.tags} ${mood.vibe}`;
  return new Set(tokenizeEN(combined));
}

export function score(query: string, mood: MoodItem): number {
  const qTokens = queryTokens(query);
  if (!qTokens.length) return 0;
  const mTokens = moodTokens(mood);
  let hits = 0;
  for (const token of qTokens) {
    if (mTokens.has(token)) {
      hits++;
    }
  }
  return hits / Math.sqrt(qTokens.length * Math.min(mTokens.size, 30));
}
