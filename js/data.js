/* =========================================================
   Giyu — サイトのデータ
   曲を出したら SONGS に1曲追加して、
   works/ の html を1つコピーして data-song を書き換えるだけ。
   ========================================================= */

const SITE = {
  name: "Giyu",
  role: "Vocaloid P",
  about: "2025年より活動開始。\n曲ごとに構成される物語の世界観と、時々挿入されるキモいパートが特徴。\n最近はAfter EffectsでのMV制作に挑戦しています。",
  x: "https://x.com/Giyu__n",
  xHandle: "@Giyu__n",
  niconico: "https://www.nicovideo.jp/user/139955480",
  youtube: "https://www.youtube.com/@Giyu_music",
  mail: "",      // 作ったら入れる
  featured: "travelia"   // トップページに大きく出す曲（SONGS の key）。空にすると最新曲
};

/* お知らせ（新しい順。トップページに上から3件まで出ます）
   url を入れるとリンクになります（空ならリンクなし）
   history を入れると About の History にもその言葉で載ります */
const NEWS = [
  { date: "2026.12.22", text: "YouTubeチャンネルを開設いたしました！", url: "https://www.youtube.com/@Giyu_music", history: "YouTubeチャンネル開設" }
];

/* 曲（公開が古い順） */
const SONGS = [
  {
    key: "natsu-to-kaeriyume",
    title: "夏と返り夢",
    en: "Natsu to Kaeri Yume",
    date: "2025.08.22",
    vocal: "初音ミク",
    nico: "sm45312084",
    youtube: "",
    image: "assets/natsu-to-kaeriyume.webp",
    text: "",
    note: "ボカコレ2025夏ルーキー 62位",
    mv: ""
  },
  {
    key: "travelia",
    title: "トラベリア",
    en: "Travelia",
    date: "2026.08.21",
    vocal: "花隈千冬",
    nico: "sm46696743",
    youtube: "",
    image: "assets/travelia.webp",
    focus: "38% 50%",   // トップで画像のどこを中心に見せるか（横 縦）
    text: "小さな頃から『トラベリア』になることを夢見る、一人の少女の物語。",
    note: "",
    mv: ""
  },
  {
    key: "tsukikage-ryokou",
    title: "月影旅行",
    en: "Tsukikage Ryokou",
    date: "2026.10.30",
    vocal: "初音ミク",
    nico: "sm46983485",
    youtube: "",
    image: "assets/tsukikage-2.webp",
    text: "宇宙を旅する、ふたりの女の子の物語。前編。",
    note: "",
    mv: "Giyu"
  }
];

/* ご依頼 */
const REQUEST = {
  open: true,
  period: "2〜5ヶ月",        // 通常の制作期間
  rush: "3週間〜2ヶ月でも可能です（お急ぎ料金がかかります）。3週間以内の特急は、現在受け付けていません。",
  delivery: ["WAV / MP3"],   // 納品形式
  rights: [                  // 権利関係
    "商用利用OKです。",
    "楽曲のクレジットに「Giyu」の表記をお願いします。",
    "著作権の買い取りは別料金です（ご相談ください）。"
  ],
  tools: []                  // 使用ツール 例 ["Studio One", "Serum", "After Effects"]
};

/* =========================================================
   見積もりシミュレーター（金額はすべて仮の概数）
   parts   : ボタンでオン／オフできる作業。長さごとの料金（円）
   rate    : 何倍にするか（画面には倍率は出ず、上乗せ額だけ出ます）
   closed  : true にすると「受付停止中」になって選べなくなる
   add     : 足す金額（円） / for: music=楽曲の作業あり, mv=MVあり
   ========================================================= */
const ESTIMATE = {
  bundle: { name: "作詞・作曲・編曲", sub: "まとめて", ids: ["lyrics", "compose", "arrange"] },   // まとめてオン／オフするボタン
  parts: [
    { id: "lyrics",  name: "作詞", kind: "music", price: { short: 5000,  full: 10000 } },
    { id: "compose", name: "作曲", kind: "music", price: { short: 8000,  full: 15000 } },
    { id: "arrange", name: "編曲", kind: "music", price: { short: 8000,  full: 15000 } },
    { id: "mv",      name: "MV",   kind: "mv",    price: { short: 15000, full: 30000 } }
  ],
  /* 使用ボーカル（作詞・作曲・編曲のどれかを選んだときに選べます）
     voices: ボカロ歌唱（調声込み）／ guide: 仮歌を希望した場合（add の金額を足す＝マイナスで値引き） */
  vocal: {
    voices: ["初音ミク", "花隈千冬", "重音テト"],
    guide: { name: "仮歌", add: -3000 }
  },
  length: [
    { id: "short", name: "ショート", sub: "約2分まで" },
    { id: "full",  name: "フル",     sub: "約4分30秒まで" }
  ],
  schedule: [
    { name: "通常",   sub: "2〜5ヶ月",      rate: 1 },
    { name: "お急ぎ", sub: "3週間〜2ヶ月",  rate: 1.3 },
    { name: "特急",   sub: "3週間以内",  rate: 1.8, closed: true }
  ],
  use: [
    { name: "個人・同人", rate: 1 },
    { name: "企業・商用", rate: 1.5 }
  ],
  options: [
    { name: "オフボーカル音源（inst）", add: 0,    for: "music" },
    { name: "パラデータ",       add: 1000, for: "music" },
    { name: "ショート動画版",   add: 5000, for: "mv" }
  ]
};
