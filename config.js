/**
 * Edit this file to personalize your sunflower gift website!
 * You can also open the site with ?edit=1 (or click the tiny pencil button)
 * to preview new photos, captions, and letter text, then download this file.
 */
window.GIFT_CONFIG = {
  pageTitle: "For You — A Little Collection of Sunshine",
  metaDescription:
    "A sunflower-themed photo keepsake and handwritten letter made just for you.",

  hero: {
    eyebrow: "a little gift, made for you",
    title: "Collected Sunshine",
    subtitle:
      "Every favorite photo, soft afternoon, and golden moment gathered in one quiet place — scroll slowly, there is a letter waiting at the end.",
    scrollHint: "scroll gently downward",
  },

  /**
   * Your photo compilation at the top of the page.
   * Replace files in /images/ or paste any direct image URL.
   * `tilt` sets the Polaroid angle in degrees (between -4 and 4 looks natural).
   * `tape` can be "left", "center", "right", or "none".
   */
  photos: [
    {
      id: "photo-1",
      src: "images/photo-1.jpg",
      alt: "A sunlit field of golden sunflowers at late afternoon",
      caption: "the kind of light that reminds me of you",
      date: "golden hour",
      tilt: -2.4,
      tape: "center",
    },
    {
      id: "photo-2",
      src: "images/photo-2.jpg",
      alt: "Morning table with two sunflowers in a glass jar and iced latte",
      caption: "slow mornings and warm company",
      date: "sunday morning",
      tilt: 2.1,
      tape: "left",
    },
    {
      id: "photo-3",
      src: "images/photo-3.jpg",
      alt: "Picnic blanket with straw hat, open book, and a small bouquet of sunflowers",
      caption: "our kind of unhurried afternoon",
      date: "warm weather",
      tilt: 1.6,
      tape: "right",
    },
    {
      id: "photo-4",
      src: "images/photo-4.jpg",
      alt: "Sunflowers in a ceramic vase resting on a sunlit wooden windowsill",
      caption: "keeping the good days close",
      date: "always",
      tilt: -1.8,
      tape: "center",
    },
  ],

  firstQuote: {
    text: "Some people arrive quietly and somehow turn every ordinary day into golden hour.",
    note: "note no. 01",
  },

  editorial: {
    eyebrow: "things I notice about you",
    heading: "A few soft reminders, pressed like flowers between pages.",
    intro:
      "Like sunflowers turning toward the morning, the best parts of my days always seem to lean toward the warmth you bring without even trying.",
    notes: [
      {
        number: "01",
        title: "The way you brighten a room",
        body: "Even on tired, cloudy days, a small conversation with you feels like someone cracked open a window and let the afternoon light in.",
      },
      {
        number: "02",
        title: "The little details you keep",
        body: "How you remember the small things people mention in passing, laugh wholeheartedly, and make everyone near you feel seen.",
      },
      {
        number: "03",
        title: "Your quiet steadiness",
        body: "Through loud seasons and gentle ones alike, you stay kind, grounded, and unmistakably yourself — and I am endlessly grateful for that.",
      },
    ],
  },

  interlude: {
    eyebrow: "almost there",
    text: "If I could gather every sunny sky and hand them to you in a ribbon, I still think I’d add one more note at the bottom.",
  },

  letter: {
    envelopeLabel: "For You",
    envelopeSublabel: "tap the sunflower seal to open",
    date: "Written with a full heart",
    greeting: "Dear you,",
    paragraphs: [
      "I wanted to make something small that you could open whenever you need a reminder of how loved and appreciated you are. Not a passing message buried in a chat, just a quiet corner of the internet painted in your kind of yellow.",
      "Looking back at these photos reminded me how lucky I am to share seasons with you. You have this effortless way of turning ordinary hours into memories worth holding onto — the kind I catch myself smiling about long after the day is over.",
      "I hope this year wraps you in gentle mornings, loud laughter, soft light through the curtains, and every single good thing you quietly give to everyone else. Please never forget how much sunshine follows you wherever you go.",
    ],
    closing: "Always rooting for you,",
    signature: "With all my warmth",
    postscript:
      "P.S. Whenever you want to swap in new photos or read this again, this page will always be right here.",
  },
};
