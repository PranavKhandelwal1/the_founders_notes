/* ============================================================================
   CATEGORIES: the five sections of the publication.

   Every story has ONE primary category: add  category: "Instructors"  to the story in data/stories.js
   (the name must match one of the names below exactly). Tags are still free-form and show on the story page.

   To add a sixth category later, add one more entry here. It gets its own page at /category/<slug>/, a place in the
   navigation and the sitemap automatically. A category with fewer than 2 stories stays visible to visitors but asks
   search engines not to index it yet, so the site never publishes thin pages.
   ============================================================================ */

const CATEGORIES = [
  {
    slug: "studio-owners",
    name: "Studio Owners",
    blurb: "People who opened and run their own studios: why they started, what it took, and how it grew.",
    title: "Studio Owners: founder stories",
    description: "Founder stories from studio owners: the first steps, the hard weeks and what they would tell someone opening a studio of their own.",
    intro: "Stories about people who set out to open and run a studio of their own. How it began, what the first year looked like, what was harder than expected, and what they would tell someone starting today.",
    empty: "No studio owner stories are published yet."
  },
  {
    slug: "instructors",
    name: "Instructors",
    blurb: "Teachers and practitioners of yoga, movement, meditation and wellbeing.",
    title: "Instructors: founder stories",
    description: "Stories from yoga, movement and wellness instructors around the world: how they found their practice and built their work around it.",
    intro: "Stories from the people who teach yoga, movement, meditation and wellbeing for a living. How they found their practice, how they started teaching, and what a normal week looks like.",
    empty: "No instructor stories are published yet."
  },
  {
    slug: "small-businesses",
    name: "Small Businesses",
    blurb: "Independent studios, shops and local businesses, and the people who keep them going.",
    title: "Small Businesses: founder stories",
    description: "Stories from the people behind independent studios, shops and local businesses: the community they serve, the work behind the scenes and what keeps them going.",
    intro: "Stories about independent businesses and the communities they serve. The people behind the counter or the studio door, what they do differently, and why they keep going.",
    empty: "No small business stories are published yet."
  },
  {
    slug: "creatives",
    name: "Creatives",
    blurb: "Photographers, makers, designers, writers and other creative people who work for themselves.",
    title: "Creatives: founder stories",
    description: "Stories from photographers, makers, designers, writers and other independent creatives: how they turned their craft into work and what they have learned.",
    intro: "Stories from independent creative people: photographers, makers, designers, writers and artists who turned a craft into a living, and what they learned along the way.",
    empty: "No creative stories are published yet."
  },
  {
    slug: "personal-journeys",
    name: "Personal Journeys",
    blurb: "Stories where a life change, a setback or a turning point led to the work.",
    title: "Personal Journeys: founder stories",
    description: "Founder stories shaped by a turning point: recovery, a career change, motherhood or a new direction, and how it led to the work the founders do today.",
    intro: "Stories where a turning point led to the work: a recovery, a career change, becoming a parent, or simply a new direction. Told in the founders' own words and approved by them.",
    empty: "No personal journey stories are published yet."
  },
  {
  slug: "wellness-entrepreneurs",
  name: "Wellness Entrepreneurs",
  blurb: "Founders building independent businesses in wellness, yoga, fitness and holistic living.",
  title: "Wellness Entrepreneurs: founder stories",
  description: "Meet the entrepreneurs building independent businesses across wellness, yoga, fitness and holistic living.",
  intro: "Stories about the people building businesses around wellbeing. From wellness products and holistic services to yoga, fitness and mindful living, discover the founders behind independent wellness brands.",
  empty: "No wellness entrepreneur stories are published yet."
  }
];
