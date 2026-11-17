/** Strong ease-out shared by CSS (--ease-editorial) and Motion. */
export const ease = [0.23, 1, 0.32, 1] as const

/** Durations in seconds, taken from the brief's motion table. */
export const duration = {
  text: 0.7,
  image: 0.95,
  reveal: 0.6,
  hover: 0.3,
  page: 0.4,
} as const

/** Scroll reveals fire once, when the element is a little way into the viewport. */
export const inView = { once: true, margin: '0px 0px -12% 0px' } as const
