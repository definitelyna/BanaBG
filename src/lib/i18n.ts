import type { Difficulty, GameType, Locale } from "./types";

const en = {
  siteName: "Bana Boardgame",
  tagline: "What are we playing tonight?",
  intro: "Every game on our shelf, with a short video on how to play each one.",
  metaDescription:
    "Browse the Bana Boardgame collection: player counts, playtime, difficulty and how-to-play videos for every game.",
  search: "Search games",
  players: "Players",
  time: "Time",
  difficulty: "Difficulty",
  type: "Type",
  sort: "Sort by",
  any: "Any",
  upTo: (n: number) => `≤ ${n} min`,
  sortName: "Name",
  sortTime: "Shortest first",
  sortDifficulty: "Easiest first",
  pick: "Pick one for us",
  clear: "Clear filters",
  moreFilters: "Search and more filters",
  fewerFilters: "Hide filters",
  results: (n: number) => (n === 1 ? "1 game" : `${n} games`),
  noResults: "No games match. Try fewer filters.",
  bestAt: (n: number) => `Best with ${n}`,
  best: "Best with",
  playtime: "Playtime",
  minutes: (s: string) => `${s} min`,
  playerCount: (s: string) => (s === "1" ? "1 player" : `${s} players`),
  aboutTheme: "The story",
  howToPlay: "How to play",
  playVideo: (n: string) => `Play video: how to play ${n}`,
  videoBy: (c: string, l: string) => `Video by ${c}, ${l}`,
  watchOnYoutube: "Watch on YouTube",
  rules: "Read the rules",
  expansions: "We also have",
  walkIns: "Walk-ins welcome",
  walkInsNote: "Publicly hosted by a Game Master (GM) and open to any walk-in.",
  back: "All games",
  notFound: "We don't have that game (yet).",
  difficulties: { easy: "Easy", medium: "Medium", hard: "Hard" } as Record<Difficulty, string>,
  types: {
    strategy: "Strategy",
    party: "Party",
    family: "Family",
    cards: "Cards",
    bluffing: "Bluffing",
    hiddenRoles: "Hidden roles",
    clues: "Clues",
    deduction: "Deduction",
    pressYourLuck: "Press your luck",
    classic: "Classic",
    twoPlayer: "Two players",
  } as Record<GameType, string>,
};

const vi: typeof en = {
  siteName: "Bana Boardgame",
  tagline: "Tối nay chơi gì?",
  intro: "Toàn bộ game trên kệ của Bana, kèm video hướng dẫn cách chơi từng game.",
  metaDescription:
    "Khám phá bộ sưu tập của Bana Boardgame: số người chơi, thời gian, độ khó và video hướng dẫn cho từng game.",
  search: "Tìm game",
  players: "Số người",
  time: "Thời gian",
  difficulty: "Độ khó",
  type: "Thể loại",
  sort: "Sắp xếp",
  any: "Tất cả",
  upTo: (n) => `≤ ${n} phút`,
  sortName: "Theo tên",
  sortTime: "Nhanh nhất trước",
  sortDifficulty: "Dễ nhất trước",
  pick: "Chọn giúp một game",
  clear: "Xóa bộ lọc",
  moreFilters: "Tìm kiếm và lọc thêm",
  fewerFilters: "Ẩn bộ lọc",
  results: (n) => `${n} game`,
  noResults: "Không có game phù hợp. Hãy thử bớt bộ lọc.",
  bestAt: (n) => `Hay nhất: ${n} người`,
  best: "Hay nhất với",
  playtime: "Thời gian chơi",
  minutes: (s) => `${s} phút`,
  playerCount: (s) => `${s} người`,
  aboutTheme: "Câu chuyện",
  howToPlay: "Cách chơi",
  playVideo: (n) => `Phát video hướng dẫn chơi ${n}`,
  videoBy: (c, l) => `Video của ${c}, ${l} (tiếng Anh)`,
  watchOnYoutube: "Xem trên YouTube",
  rules: "Đọc luật chơi (tiếng Anh)",
  expansions: "Bana còn có",
  walkIns: "Mở cho mọi người",
  walkInsNote: "Bàn chơi công khai do Quản trò (GM) dẫn dắt, ai ghé qua cũng có thể tham gia.",
  back: "Tất cả game",
  notFound: "Bana chưa có game này.",
  difficulties: { easy: "Dễ", medium: "Vừa", hard: "Khó" },
  types: {
    strategy: "Chiến thuật",
    party: "Tiệc tùng",
    family: "Gia đình",
    cards: "Thẻ bài",
    bluffing: "Hù dọa",
    hiddenRoles: "Ẩn vai",
    clues: "Gợi ý",
    deduction: "Suy luận",
    pressYourLuck: "Thử vận may",
    classic: "Kinh điển",
    twoPlayer: "Hai người",
  },
};

export type Dict = typeof en;
export const dictionaries: Record<Locale, Dict> = { en, vi };

export const range = (min: number, max: number | null) =>
  max === null ? `${min}+` : min === max ? `${min}` : `${min}–${max}`;

/** [2,3] → "2–3", [5] → "5", [4,6] → "4, 6" */
export const bestLabel = (best: number[]) => {
  const s = [...best].sort((a, b) => a - b);
  const contiguous = s.every((n, i) => i === 0 || n === s[i - 1] + 1);
  return contiguous ? range(s[0], s[s.length - 1]) : s.join(", ");
};
