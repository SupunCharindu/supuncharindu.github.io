import { LoopPicture, StingPicture } from "../components/MotionPictures.jsx";
import Alphabet from "../motion/Alphabet.jsx";
import Marquee from "../motion/Marquee.jsx";
import Uncurl from "../motion/Uncurl.jsx";
import Unfold from "../motion/Unfold.jsx";
import Ball from "../motion/Ball.jsx";

// One entry for each piece in "Art and motion" on the home page and on the Motion page.
// width    how wide it is on the home page, in pixels
// columns  how wide it is on the Motion page. Each row there has 12 columns.
// half     true if it takes half the width on a phone, next to another half
// kind     the small word next to the name
// text     one sentence, shown when the piece is opened large
// soon     'Coming next' while it is not made. It does not show on the home page.
// A motion piece has a Piece. A drawing has an image and an alt text instead:
// { name: 'Name', width: 380, image: '/art/file.jpg', alt: 'What the picture shows' }
export const gallery = [
  { name: "Unfold", kind: "Code", width: 380, columns: 5, paper: "white", Piece: Unfold,
    text: "A ribbon folds into the S of the logo." },
  { name: "Uncurl", kind: "Code", width: 480, columns: 7, paper: "grey", Piece: Uncurl,
    text: "The letter p opens its curl and closes it again." },
  { name: "Ball", kind: "Video", width: 380, columns: 4, half: true, paper: "grey", Piece: Ball,
    text: "A bouncing ball that changes colour as it lands." },
  { name: "Marquee", kind: "Code", width: 380, columns: 8, half: true, paper: "red", Piece: Marquee,
    text: "Rows of words that slide past each other." },
  { name: "Alphabet", kind: "Code", width: 300, columns: 7, paper: "white", Piece: Alphabet,
    text: "Letters from Supun Display, one after another." },
  { name: "Next loop", kind: "Loop", columns: 5, paper: "white", Piece: LoopPicture, soon: "Coming next" },
  { name: "Logo sting", kind: "Sting", columns: 12, paper: "white", Piece: StingPicture, soon: "Coming next" },
];
