/* ==================================================================
   graphic design projects
   same shape as social-marketing-data.js (see the comments
   in dat file for how frames/carousels work and how to add images.)
================================================================== */
const graphicProjects = [
  {
    tag: "Experiments",
    title: "Capable",
    date: "December 2026",
    context:
      "A poster inspired by PinkPantheress's album, Heaven Knows (2023). Contrasts pastel pink textures, sheet music, and gold stars alongside dark swirls and gothic typography. It uses layered collage elements and opposing wings to capture the tension between nostalgia and heartbreak.",
    accent: "#8d6fd6",
    frames: [{ type: "image", src: "assets/graphic-design/capable.png" }]
  },

  {
    tag: "Experiments",
    title: "Hero",
    date: "November 2026",
    context:
      "A design inspired by Alice in Tim Burton's 'Alice in Wonderland' (2010). Contrasts dark spirals and chains alongside swords and light. It uses monochromatic textures and distorted imagery to capture the exact shift from Alice's captivity to finding her inner hero.",
    accent: "#8d6fd6",
    frames: [{ type: "image", src: "assets/graphic-design/hero.png" }]
  },

  {
    tag: "Experiments",
    title: "Memories",
    date: "November 2026",
    context:
      "An experimental collage inspired by a photo of my friend. Mix of Y2K futurism and gothic elements. Built with heavy halftone textures, bright blues and whites, and glitchy aesthetics.",
    accent: "#8d6fd6",
    frames: [{ type: "image", src: "assets/graphic-design/memories.jpg" }]
  },

  {
    tag: "Experiments",
    title: "Rosemary",
    date: "October 2026",
    context:
      "An experimental design primarily inspired by my friend’s Final Fantasy XIV OC. Using gothic architecture, layered textures, and lyrics from Deftones’ 'Rosemary' to complement the overall aesthetic.",
    accent: "#8d6fd6",
    frames: [{ type: "image", src: "assets/graphic-design/rosemary.png" }]
  },

  {
    tag: "Experiments",
    title: "Chance",
    date: "September 2026",
    context:
      "An experimental piece inspired by the 'Technozen' or 'Frutiger Zen' aesthetic. Using water, greens, lotuses, layered textures, and typography to encapsulate the sort of vibe you would get from visiting a 2000s east-asian spa.",
    accent: "#8d6fd6",
    frames: [{ type: "image", src: "assets/graphic-design/chance.jpg" }]
  },

  {
    tag: "Experiments",
    title: "Everlong",
    date: "September 2026",
    context:
      "An experimental piece inspired by Foo Fighters’ 'Everlong', using underwater imagery, layered textures, and distorted typography to recreate the song’s hazy, submerged atmosphere.",
    accent: "#8d6fd6",
    frames: [{ type: "image", src: "assets/graphic-design/everlong.jpg" }]
  },

  {
    tag: "Experiments",
    title: "Duvet",
    date: "September 2026",
    context:
      "An experimental digital artwork inspired by the melancholy of Boa's Duvet, layering angelic imagery, cool blue tones, and distorted typography to create a dreamlike composition.",
    accent: "#8d6fd6",
    frames: [{ type: "image", src: "assets/graphic-design/duvet.jpg" }]
  },

  {
    tag: "Experiments",
    title: "Nothing to Lose",
    date: "September 2026",
    context:
      "An experimental piece exploring melancholy and impermanence through rainy imagery, distorted typography, and expressive pixel elements. The contrast between the cold, reflective photograph and vivid yellow details creates a deliberately chaotic, dreamlike composition.",
    accent: "#8d6fd6",
    frames: [{ type: "image", src: "assets/graphic-design/nothing to lose.jpeg" }]
  },

  {
    tag: "Experiments",
    title: "Arabian Driftcore",
    date: "September 2025",
    context:
      "Arabian Driftcore is a nostalgic digital art movement rooted in Saudi car culture, blending drifting imagery with moody, surreal overlays and intense gazes. Here is my take, combining portraits of my friend Yasmin with her favourite cars through masking, blending, typography, and cinematic colour grading.",
    accent: "#8d6fd6",
    frames: [
      { type: "image", src: "assets/graphic-design/moonlit night.png" },
      { type: "image", src: "assets/graphic-design/clouds drift.png" },
      { type: "image", src: "assets/graphic-design/scarlet mirage.png" }
    ]
  }
];

const SHOW_PAGES = false;

buildGallery({
  grid: document.getElementById("the-grid"),
  mode: "carousel",
  pieces: graphicProjects,
  paginate: SHOW_PAGES
});
