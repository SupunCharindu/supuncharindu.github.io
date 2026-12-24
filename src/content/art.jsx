import {
  AlphabetSheet, InkPicture, LifePicture, PaintingPicture, PencilPicture, PortraitPicture, PosterPicture, SketchbookPicture,
} from '../components/ArtPictures.jsx'
import LetterDrawing from '../motion/LetterDrawing.jsx'

// One entry for each drawing on the Art page. They fill the columns from the top down.
// To add a drawing, put the file in public/art/ and add an entry like this:
// { name: 'Portrait', kind: 'Paper', image: '/art/portrait.jpg', width: 1600, height: 2400,
//   alt: 'What the picture shows', text: 'One sentence about it.' }
// width and height are the real size of the file, in pixels.
// text shows when the drawing is opened large.
// An entry with soon: 'Coming next' is a placeholder. It has a Picture made in code, and does not open.
export const art = [
  { name: 'Letter p', kind: 'Lettering', width: 4, height: 5, paper: 'black', Picture: LetterDrawing,
    text: 'The outline of the p, over the one line it is built on.' },
  { name: 'Pencil study', kind: 'Paper', width: 4, height: 3, paper: 'white', Picture: PencilPicture, soon: 'Coming next' },
  { name: 'Ink drawing', kind: 'Paper', width: 3, height: 4, paper: 'red', Picture: InkPicture, soon: 'Coming next' },
  { name: 'Supun Display', kind: 'Typeface', width: 3, height: 4, paper: 'white', Picture: AlphabetSheet,
    text: 'My own typeface, from a to z. It grew out of my logo.' },
  { name: 'Portrait', kind: 'Paper', width: 2, height: 3, paper: 'black', Picture: PortraitPicture, soon: 'Coming next' },
  { name: 'Sketchbook page', kind: 'Paper', width: 1, height: 1, paper: 'white', Picture: SketchbookPicture, soon: 'Coming next' },
  { name: 'Poster', kind: 'Screen', width: 5, height: 7, paper: 'white', Picture: PosterPicture, soon: 'Coming next' },
  { name: 'Digital painting', kind: 'Screen', width: 4, height: 3, paper: 'red', Picture: PaintingPicture, soon: 'Coming next' },
  { name: 'Life drawing', kind: 'Paper', width: 3, height: 4, paper: 'white', Picture: LifePicture, soon: 'Coming next' },
]
