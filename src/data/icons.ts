import home from "@material-symbols/svg-400/rounded/home.svg?raw";
import homeFill from "@material-symbols/svg-400/rounded/home-fill.svg?raw";
import codeBlocks from "@material-symbols/svg-400/rounded/code_blocks.svg?raw";
import codeBlocksFill from "@material-symbols/svg-400/rounded/code_blocks-fill.svg?raw";
import forum from "@material-symbols/svg-400/rounded/forum.svg?raw";
import forumFill from "@material-symbols/svg-400/rounded/forum-fill.svg?raw";
import arrowOutward from "@material-symbols/svg-400/rounded/arrow_outward.svg?raw";
import contentCopy from "@material-symbols/svg-400/rounded/content_copy.svg?raw";
import check from "@material-symbols/svg-400/rounded/check.svg?raw";
import star from "@material-symbols/svg-400/rounded/star.svg?raw";
import download from "@material-symbols/svg-400/rounded/download.svg?raw";
import commit from "@material-symbols/svg-400/rounded/commit.svg?raw";
import error from "@material-symbols/svg-400/rounded/error.svg?raw";
import article from "@material-symbols/svg-400/rounded/article.svg?raw";
import articleFill from "@material-symbols/svg-400/rounded/article-fill.svg?raw";
import lightMode from "@material-symbols/svg-400/rounded/light_mode-fill.svg?raw";
import darkMode from "@material-symbols/svg-400/rounded/dark_mode-fill.svg?raw";
import arrowBack from "@material-symbols/svg-400/rounded/arrow_back.svg?raw";
import musicNote from "@material-symbols/svg-400/rounded/music_note.svg?raw";
import sportsEsports from "@material-symbols/svg-400/rounded/sports_esports.svg?raw";
import schedule from "@material-symbols/svg-400/rounded/schedule.svg?raw";

export const icons = {
  home,
  "home-fill": homeFill,
  code_blocks: codeBlocks,
  "code_blocks-fill": codeBlocksFill,
  forum,
  "forum-fill": forumFill,
  arrow_outward: arrowOutward,
  content_copy: contentCopy,
  check,
  star,
  download,
  commit,
  error,
  article: article,
  "article-fill": articleFill,
  light_mode: lightMode,
  dark_mode: darkMode,
  arrow_back: arrowBack,
  schedule,
  music_note: musicNote,
  sports_esports: sportsEsports,
};

export type IconName = keyof typeof icons;
