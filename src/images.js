// All pictures live in public/images (free Unsplash photos, no watermarks).
// To change a picture: put your file in public/images and update its path here.
const p = (name) => `/images/${name}.jpg`

const img = {
  hero: p('hero'),

  researchMain: p('research-main'),
  researchSide: p('research-side'),
  floatingGlasses: p('glasses-float'),

  products: [1, 2, 3, 4, 5, 6].map((n) => p(`product-${n}`)),

  fitCheck: p('fit-check'),

  process: [
    [p('step-1a'), p('step-1b')],
    [p('glasses-float'), p('step-2b')],
    [p('step-3a'), p('step-3b')],
    [p('step-4a'), p('step-4b')],
  ],

  reviews: [p('review-1'), p('review-2'), p('review-3')],
  avatars: [p('avatar-1'), p('avatar-2'), p('avatar-3')],

  trending: [1, 2, 3, 4, 5, 6].map((n) => p(`trend-${n}`)),

  quiz: p('quiz'),
  // l9 (your photo) rests on the display tray at the bottom
  footerGlasses: ['/images/l9.webp'],
}

export default img
