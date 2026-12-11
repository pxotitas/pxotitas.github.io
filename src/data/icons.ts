import home from "@material-symbols/svg-400/rounded/home.svg?raw";
import homeFill from "@material-symbols/svg-400/rounded/home-fill.svg?raw";
import face from "@material-symbols/svg-400/rounded/face.svg?raw";
import faceFill from "@material-symbols/svg-400/rounded/face-fill.svg?raw";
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

export const icons = {
  home,
  "home-fill": homeFill,
  face,
  "face-fill": faceFill,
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
};

export type IconName = keyof typeof icons;
