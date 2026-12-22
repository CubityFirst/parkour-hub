// How each build plays, keyed by game slug. These come from reading each game's code, not from
// playing it. The landing page shows them on the cards, in the filters and in the comparison.
//
//   slide:   'hold'    letting go of the key ends the slide
//            'toggle'  one press starts a slide that runs on its own
//            'mixed' | 'broken'
//   lean:    'into'    the camera leans toward the wall during a wall run
//            'away'    it leans away from the wall
//            'varies' | 'none' (no lean, or no wall run) | 'broken'
//   zipline: true (one you can ride) | false
//
// Leave out a field, or a whole slug, that hasn't been checked. The page says "Not checked" for it,
// and the build lists what is missing.
export const mechanics = {
  'opus-max': { slide: 'hold', lean: 'away', zipline: true },
  'opus-high': { slide: 'hold', lean: 'away', zipline: false },
  'sonnet-high': { slide: 'hold', lean: 'into', zipline: false },
  'haiku-high': { slide: 'toggle', lean: 'into', zipline: false },
};
