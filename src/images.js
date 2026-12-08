// All pictures live in public/images (your own a2–a14, l9, l10).
// To change a picture: put your file in public/images and update its name here.
// a12 (alamy watermark) is not used. a5 carries a "Suit Your Style" logo: check you may use it.
const p = (name) => `/images/${name}`

const img = {
  hero: p('a5.jpg'),

  researchMain: p('a4.jpg'),
  researchSide: p('a3.jpg'),
  floatingGlasses: p('l10.avif'),

  products: ['a6.webp', 'a13.webp', 'a8.avif', 'a11.jpg', 'a9.jpg', 'a14.avif'].map(p),

  // several photos side by side = one group picture (like the reference)
  fitGroup: ['a3.jpg', 'a6.webp', 'a13.webp', 'a7.jpg', 'a11.jpg'].map(p),

  process: [
    [p('a11.jpg'), p('a10.jpg')],
    [p('l10.avif'), p('a14.avif')],
    [p('a4.jpg'), p('a2.jpg')],
    [p('l9.webp'), p('a6.webp')],
  ],

  reviews: [p('a7.jpg'), p('a11.jpg'), p('a13.webp')],
  avatars: [p('a3.jpg'), p('a10.jpg'), p('a14.avif')],

  // two people per card
  trending: [
    ['a9.jpg', 'a14.avif'],
    ['a6.webp', 'a13.webp'],
    ['a8.avif', 'a11.jpg'],
    ['a7.jpg', 'a10.jpg'],
    ['a2.jpg', 'a4.jpg'],
    ['a3.jpg', 'a5.jpg'],
  ].map((pair) => pair.map(p)),

  quizGroup: ['a10.jpg', 'a9.jpg', 'a6.webp', 'a8.avif', 'a14.avif', 'a2.jpg'].map(p),
  footerGlasses: [p('l9.webp')],
}

export default img
