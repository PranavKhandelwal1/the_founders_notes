/* ============================================================================
   FOUNDERS: a separate section for independent entrepreneurs and business owners in any industry.
   It is independent of the Stories section (data/stories.js): nothing here appears in Stories, and nothing there appears here.

   1. Page text and categories (edit freely). A category shows on the site only once a story uses it.
   2. FOUNDERS_STORIES: the founder stories themselves. It is empty on purpose: /founders/ and the home page show an
      invitation until the first story is added. Only add a story after the founder has approved it in writing.

   To add a story, copy a story from data/stories.js into FOUNDERS_STORIES and change:
     id            "f1", "f2", ... (the letter f keeps ids unique)
     published     required, e.g. "2026-12-01"
     image         "images/founders/<name>.jpg" (put the photo in the images/founders/ folder)
     subcategory   one of the category names below, e.g. "Food & Hospitality"
     category      one of the names in data/categories.js (it only sets the story's accent colour)
   Everything else is the same as a normal story: headline, summary, owner (founder name), business, location, image,
   imageAlt, tags, readTime, body, pullQuote, and optional seoTitle / seoDescription.
   Address: /founders/<slug>/ (the slug is made from the founder's name unless you set `slug`).
   ============================================================================ */

const FOUNDERS = {
  name: "Founders",
  path: "/founders/",
  heroTitle: "Meet the people behind independent businesses.",
  heroSub: "Honest stories of independent founders, entrepreneurs and creators building something of their own.",
  intro: [
    "Founders is a section for independent entrepreneurs and business owners in every industry: technology, creative work, fashion, food, education, retail and beyond.",
    "It follows the same rules as every story on The Founders Notes: told in the founder's own words, approved by them in writing before publication, and free to be featured in."
  ],
  homeTitle: "Meet the people behind independent businesses.",
  homeText: "Discover independent entrepreneurs, creators and business owners turning their ideas into meaningful businesses.",
  emptyText: "The first founder stories are being prepared. Nothing is published here until the founder has approved it in writing.",
  seoTitle: "Founders: independent business stories",
  seoDescription: "Stories of independent entrepreneurs and business owners from every industry: how they started, what was hard and what they would tell someone starting out.",
  categories: [
    { slug: "technology-and-startups", name: "Technology & Startups", blurb: "Founders building software, products and companies." },
    { slug: "creative-businesses", name: "Creative Businesses", blurb: "Studios, makers and independent creative practices." },
    { slug: "fashion-and-lifestyle", name: "Fashion & Lifestyle", blurb: "Independent labels, designers and lifestyle brands." },
    { slug: "food-and-hospitality", name: "Food & Hospitality", blurb: "Restaurants, cafes, producers and places to stay." },
    { slug: "education", name: "Education", blurb: "Teachers, schools and learning businesses." },
    { slug: "independent-retail", name: "Independent Retail", blurb: "Shops and independent sellers." },
    { slug: "small-businesses", name: "Small Businesses", blurb: "Local businesses and the people who keep them going." },
    { slug: "entrepreneurship", name: "Entrepreneurship", blurb: "Journeys into starting and running something of your own." },
    { slug: "marketing-and-advertising", name: "Marketing & Advertising", blurb: "Agencies, consultants and independent marketing businesses." }
  ]
};




const FOUNDERS_STORIES = [
  {
    id: "f1",
    published: "2026-12-13",
    headline: "John Portalios: Building AdBreakers and Helping Ecommerce Brands Grow",
    summary: "Meet John Portalios, founder of AdBreakers, an ecommerce marketing agency helping Shopify and DTC brands grow through performance advertising, creative strategy and technology.",
    owner: "John Portalios",
    business: "AdBreakers",
    location: "New York, United States",
    image: "images/founders/john-portalios.jpg",
    imageAlt: "John Portalios, Founder and CEO of AdBreakers",
    website: "https://adbreakers.com",
    social: {
      linkedin: "https://www.linkedin.com/company/adbreakers",
      instagram: ""
    },
    email: "john@adbreakers.com",
    tags: [
      "Entrepreneurship",
      "Ecommerce",
      "Digital Marketing",
      "Shopify",
      "Business Growth",
      "Advertising"
    ],
    category: "Small Businesses",
    subcategory: "Marketing & Advertising",
    readTime: "5 min read",
    pullQuote: "Focus on creative and measurable ROAS, and build around real data from your own brand.",
    pullAfter: 2,
    body: [
      "My journey in ecommerce has been shaped by building, experimenting and understanding what it takes to grow a business. Before founding AdBreakers, I built and sold my own ecommerce brand, Smartfits. That experience gave me a practical understanding of the challenges business owners face when trying to attract customers, manage advertising and turn growth into measurable results.",
      "I am John Portalios, Founder and CEO of AdBreakers, an ecommerce marketing agency working with Shopify and direct-to-consumer (DTC) brands. My experience also includes speaking at TEDx and appearing on Dragons' Den.",
      "In 2024, I founded AdBreakers with a focus on helping ecommerce brands grow through performance marketing and creative strategy. Having experienced ecommerce from the brand owner's perspective, I understand the importance of connecting marketing decisions with actual business results.",
      "Since its founding, AdBreakers has grown into a team of seven in-house staff, with approximately $1.5 million in annual revenue. Today, we work with Shopify and DTC brands, including Gratsi, Ruff Greens, Cleo Lifestyle, The Fidget Game and XPLR.",
      "One of the biggest milestones in our journey has been managing more than $100 million in advertising spend across over 100 ecommerce brands, with an average return on ad spend (ROAS) of 5x.",
      "At AdBreakers, we bring different parts of ecommerce growth together. Our work includes Meta, Google and TikTok advertising, user-generated content (UGC), AI-powered video creative, Shopify development, conversion rate optimisation and email marketing. We also operate Trybe, our creator management agency, connecting brands with creators and helping them develop effective content strategies.",
      "We also use AI agents alongside our team to support our work. For us, technology is another way to improve how marketing operations are managed while keeping creative thinking and strategy central to the process.",
      "Running an agency in a fast-moving industry comes with its own challenges. One of the biggest is keeping creative fresh while maintaining consistent advertising performance. Platforms such as Meta, Google and TikTok continue to evolve, and brands need new ideas and effective creative to remain competitive.",
      "Despite these challenges, managing advertising campaigns at scale and helping more than 100 ecommerce brands navigate growth has been an important achievement for me. It has reinforced the value of understanding both the creative and analytical sides of marketing.",
      "My advice to anyone starting a business is simple: focus on creative and measurable ROAS, and build around real data from your own brand. Understanding what works through actual experience can make a meaningful difference when making decisions about growth.",
      "Through AdBreakers, I continue to work with ecommerce businesses looking to grow with a combination of performance marketing, creative strategy and technology. The journey is ongoing, and the focus remains on helping brands make better decisions and achieve measurable results."
    ],
    featuredLinks: [
      {
        label: "Trybe Creators",
        url: "https://adbreakers.com/trybe-creators/"
      },
      {
        label: "Watch John speak",
        url: "https://www.youtube.com/watch?v=0E0geWowtTg&t=755s"
      }
    ]
  },
  {
    id: "f2",
    published: "2026-12-13",
    headline: "Sam Pattisapu: Building Practical Technology as a Solo Founder in Finland",
    summary: "From Los Angeles to Espoo, entrepreneur and author Sam Pattisapu is building Smart Pulse Oy around practical technology for service businesses and production teams. As a solo founder, he shares the realities of starting from scratch, developing products before revenue and staying focused on real-world problems.",
    owner: "Sam Pattisapu",
    business: "Smart Pulse Oy",
    location: "Espoo, Finland",
    image: "images/founders/sam-pattisapu.jpg",
    imageAlt: "Sam Pattisapu, founder of Smart Pulse Oy",
    website: "https://smartpulse.fi",
    social: {
      instagram: "https://www.instagram.com/sampattisapuofficial/",
      linkedin: ""
    },
    email: "sam@smartpulse.fi",

    tags: [
      "Entrepreneurship",
      "Technology",
      "Solo Founder",
      "Business Automation",
      "Finland",
      "Startup Journey",
      "Innovation"
    ],
    category: "Small Businesses",
    subcategory: "Technology & Startups",
    readTime: "6 min read",
    pullQuote: "Start from a real problem you can explain in one sentence, and build the simplest useful version of the answer.",
    pullAfter: 3,
    body: [
      "Sam Pattisapu is an Indian-American entrepreneur, technology founder and author based in Finland. He is the Founder of Smart Pulse Oy, a technology company based in Espoo, and the founder of Kanava, a push-to-talk app for film and television crews. Today he writes fiction and business books through his imprint SP Publications. Born in Los Angeles on 15 March 1996, he moved to Finland in 2022. He holds an MBA from The American University of Paris (2019-2022) and completed Stanford GSB Executive Education in 2022. As a music artist, his earliest single is We Fight, We Fix, We Stay (2024).",
      "My journey as an entrepreneur has been shaped by a simple idea: useful technology should solve problems people actually experience. I moved to Finland in 2022, and in 2026 I founded Smart Pulse Oy in Espoo as a solo founder. I wanted to build practical tools around everyday business challenges, particularly lost customers, missed enquiries and communication difficulties between working teams.",
      "Smart Pulse Oy brings together three related areas of work. SmartPulse focuses on customer-capture technology for service businesses, helping them respond to missed calls and follow up on enquiries instead of losing potential work. SmartPulse Solutions focuses on websites and business automation, while Kanava is designed to provide push-to-talk communication for film and television crews.",
      "The idea behind these products is straightforward. A service business can spend time and money attracting customers, but when a call goes unanswered or an enquiry receives no follow-up, that opportunity can disappear. I want to build technology that helps businesses capture the interest they have already earned. Similarly, production teams need dependable communication tools that fit the realities of working on set.",
      "Smart Pulse Oy was founded in 2026, and its first year is still under way. I am currently building the business and developing its products. This is a pre-revenue stage, and I do not yet have paying customers or revenue figures to report. I believe it is important to be clear about that rather than presenting a startup as more established than it really is.",
      "What I have so far is a clear problem to solve, a live website and a product direction to develop. As a solo founder, I have also learned how much work goes into building a company beyond the product itself. There is the website, the writing, the business operations and all the small decisions that need attention every day.",
      "I do not have regular customers yet, so I cannot share customer testimonials or business results. The businesses I am building for are service providers who lose enquiries when calls go unanswered, along with film and television crews that need reliable push-to-talk communication. Understanding these different working environments helps keep the products focused on specific needs.",
      "What makes my approach different is bringing these related technology projects together under one founder-led company in Espoo. Customer-capture technology, website development and business automation through SmartPulse Solutions, and production communication through Kanava each address a practical problem. The aim is not to build another generic messaging or business tool, but to create solutions that fit the way people actually work.",
      "One moment I am particularly proud of is founding Smart Pulse Oy in Espoo in 2026. After moving to Finland in 2022, turning an idea into a registered company with a home and products to build was an important step. SmartPulse, SmartPulse Solutions and Kanava gave that ambition a practical direction.",
      "Outside the company, I have continued writing and making music. Through SP Publications, I write fiction and business books, and my earliest music single, We Fight, We Fix, We Stay, was released in 2024. Keeping these creative pursuits alongside entrepreneurship is an important part of my journey.",
      "Building alone before generating revenue is not easy. Time is limited, money is tight, and there are no paying customers yet to demonstrate that the products have found their place in the market. I have to manage product development, the website, writing and the day-to-day running of the company myself. Self-doubt can come with that stage, but the work is to keep building, keep things simple and stay focused on the problem being solved.",
      "For anyone thinking about starting a business, my first piece of advice is to begin with a real problem you can explain in one sentence. Then build the simplest useful version of the answer. You do not need to make something complicated before you know whether it solves the problem.",
      "I also believe founders should be honest about where they stand. Do not invent customers, revenue or results. Being transparent about what is still being developed is important because trust matters, especially when you are building something new. Keep moving one useful step at a time, and ask for written feedback that you can act on.",
      "For me, Smart Pulse Oy is still at the beginning of its journey. There is plenty left to build, test and learn. The focus remains on creating practical technology that helps service businesses avoid losing enquiries and gives production teams better ways to stay connected."
    ],

    featuredLinks: [
      {
        label: "Smart Pulse",
        url: "https://smartpulse.fi"
      },
      {
        label: "Sam Pattisapu – Personal Website",
        url: "https://www.sampattisapu.com"
      },
      {
        label: "Instagram",
        url: "https://www.instagram.com/sampattisapuofficial/"
      },
    ]
  },
  {
    id: "f3",
    published: "2026-12-19",
    headline: "Hangzhou Pady Technology: Building Multilingual Websites That Earn Global Buyers' Trust",
    summary: "Founded in Hangzhou in 2013, Hangzhou Pady Technology helps companies build corporate, brand and multilingual websites for overseas markets. Its approach puts buyer questions, clear information and trust before visual decoration, helping businesses communicate more effectively with international customers.",
    owner: "Hangzhou Pady Technology Team",
    business: "Hangzhou Pady Technology",
    location: "Hangzhou, China",
    image: "images/founders/hangzhou-pady-technology-team.jpeg",
    imageAlt: "Hangzhou Pady Technology team",
    website: "https://www.hzpady.com",
    social: {
      instagram: "",
      linkedin: ""
    },
    email: "contact@hzpady.com",
    tags: [
      "Entrepreneurship",
      "Web Development",
      "Multilingual Websites",
      "B2B Marketing",
      "International Business",
      "SEO",
      "Digital Strategy"
    ],
    category: "Small Businesses",
    subcategory: "Technology & Startups",
    readTime: "5 min read",
    pullQuote: "Write the buyer's questions down before you design anything, and publish honest proof early.",
    pullAfter: 2,
    body: [
      "Hangzhou Pady Technology was founded in 2013 in Hangzhou, China, with a clear purpose: helping companies present their products and businesses more effectively to international buyers. We noticed that many companies with good products were struggling to build trust online. Their websites often had slow pages, literal translations and no clear way for overseas customers to make enquiries. We wanted to change that by building websites the way a buyer actually reads them.",
      "From the beginning, our focus was on understanding how international buyers explore a company online. A website is often the first interaction someone has with a business, and that first impression needs to communicate more than just what a company sells. It needs to explain who the company is, what it offers and why a potential customer should trust it.",
      "Our first year was largely about learning the differences between corporate websites, brand websites and foreign-trade B2B websites. We discovered that the most challenging part was not necessarily the visual design, but the structure behind it. We had to understand what a visitor needed to know within the first minute, and how to communicate that information clearly in their own language.",
      "Over time, this understanding became central to how we approach website development. Rather than beginning with decoration or translation, we focus on the information buyers need, the questions they ask and the evidence that helps them make decisions.",
      "Today, we work with companies building corporate, brand, group and multilingual independent websites for overseas markets. Many of our customers return when they expand into a new language, introduce another product line or enter a different market. The websites we build are structured to grow alongside their businesses.",
      "One thing that makes our approach different is the way we treat translation. We see it as the last step, not the first. Before translating content, we plan the pages around buyer questions, proof and product specifications. Once the structure is clear, we move into design and then work on SEO and GEO so the content can be discovered through traditional search engines and referenced in AI-generated answers.",
      "For us, a successful multilingual website is not simply a website available in several languages. Each version needs to communicate naturally to its intended audience, answer relevant questions and make it easier for potential customers to understand the business.",
      "One of our proudest moments is seeing a multilingual website we have structured begin answering buyers' questions before a salesperson even becomes involved. When visitors move beyond basic questions about whether a company is trustworthy and start asking about specifications and quotations, it shows that the website is doing a meaningful part of the communication work.",
      "Running this business also requires patience. Good website structure is often invisible, and clients sometimes want to focus on visual effects and decoration first. We have to explain, kindly and repeatedly, why clear information, credible evidence and thoughtful organisation can communicate value more effectively than visual effects alone.",
      "Our advice to anyone starting a business is to write down the questions your buyers are likely to ask before designing anything. Understand what they need to know, what evidence they need to see and what information will help them take the next step. Publish honest proof early, and build your communication around clarity rather than appearance.",
      "At Hangzhou Pady Technology, we continue to focus on helping businesses communicate with international buyers through thoughtful website structure, multilingual content and search visibility. We believe that when a website answers the right questions clearly, it becomes more than an online presence. It becomes a useful part of how a business builds trust and develops relationships with customers around the world."
    ],
    featuredLinks: [
      {
        label: "Hangzhou Pady Technology",
        url: "https://www.hzpady.com"
      }
    ]
  }
];

