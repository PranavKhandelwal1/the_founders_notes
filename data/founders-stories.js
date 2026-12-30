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
   Custom link: add  slug: "your-link-here"  to the story. It becomes /founders/your-link-here/ (lowercase letters, numbers
   and hyphens; every slug must be unique; changing it later breaks old links). Without it, the link is made from the
   founder's name (owner), e.g. "Cameron Denny" -> /founders/cameron-denny/.
   No photo: leave out `image` (or the file is missing) and the story shows the founder's first letter on its category
   colour, exactly like Wellness stories. Add the photo later and it appears automatically.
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
    { slug: "technology-and-web-development", name: "Technology & Web Development", blurb: "Web designers, developers and digital agencies." },
    { slug: "marketing-and-advertising", name: "Marketing & Advertising", blurb: "Agencies, consultants and independent marketing businesses." },
    { slug: "biotechnology-and-healthcare", name: "Biotechnology & Healthcare", blurb: "Biotechnology companies, healthcare innovators and independent businesses improving health and medical science."}
  ]
};




const FOUNDERS_STORIES = [
  {
    id: "f1",
    slug: "john-portalios-adbreakers",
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
    slug: "sam-pattisapu-smart-pulse",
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
    slug: "hangzhou-pady-technology",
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
  },
  {
    id: "f4",
    slug: "cameron-denny-cairde-designs",
    published: "2026-12-25",
    headline: "Cameron Denny: Building Affordable Websites That Help Local Businesses Grow",
    summary: "After building businesses of his own and working in sales, Cameron Denny relaunched Cairde Designs in 2023 to help home service businesses establish a stronger online presence. Today, he leads a remote team creating affordable websites, local SEO strategies and digital solutions for businesses across the United States.",
    owner: "Cameron Denny",
    business: "Cairde Designs",
    location: "Austin, Texas, United States",
    image: "images/founders/cameron-denny.jpg",
    imageAlt: "Cameron Denny, founder of Cairde Designs",
    website: "https://cairdedesigns.com/",
    social: {
      instagram: "https://www.instagram.com/cairdedesigns/",
      linkedin: ""
    },
    email: "info@cairdedesigns.com",
    tags: [
      "Entrepreneurship",
      "Web Design",
      "Small Business",
      "Local SEO",
      "Digital Marketing",
      "Home Services",
      "Business Growth"
    ],
    category: "Small Businesses",
    subcategory: "Technology & Web Development",
    readTime: "6 min read",
    pullQuote: "You do not need everything figured out before you start. Get comfortable talking to people.",
    pullAfter: 3,
    body: [
      "Before Cairde Designs became my full-time business, I had already experienced what it meant to build something from the ground up. I had run several businesses of my own, including a streetwear clothing brand, a cleaning service and a bike repair shop. Along the way, I built the websites for those businesses myself, learning firsthand how much time and effort goes into managing an online presence.",
      "Those experiences showed me something that would eventually shape my approach to web design. Business owners often spend hours dealing with websites, SEO and marketing when their time could be better spent doing the work they are actually good at. I also spent years working in sales, where I met hardworking business owners whose websites did not reflect the quality of their services. Many were priced out of professional web design because agencies wanted thousands of dollars upfront.",
      "That was the reason I relaunched Cairde Designs in 2023. I wanted to make professional websites more accessible, particularly for home service businesses that needed a strong online presence without taking on a large upfront expense. Our approach was simple: offer quality websites through affordable monthly payments and help business owners spend less while achieving more.",
      "My first paid website project came almost by accident. I was working in window sales when I started a conversation with a man standing beside a freshly wrapped truck. He was starting an appliance repair business in Dallas, and I offered to build him a website. He agreed, and I closed the project for $500. It was a small beginning, but it became the first step towards building Cairde Designs.",
      "For a long time, I worked on the business during evenings and weekends while maintaining my full-time sales job. I was learning how to run a web design agency as I went, balancing client conversations, website projects and everything else that came with starting a business. Interestingly, I signed my first few clients before Cairde Designs even had a website of its own.",
      "Today, we primarily work with home service and local service businesses across the United States. Our clients include HVAC, roofing, tree service, remodeling, paving, pool and cleaning companies. Many approach us because their existing websites are outdated or slow and are not generating the consistent enquiries they need.",
      "What our clients value is having a professional WordPress website, a properly set up Google Business Profile and local SEO that work together to generate leads. We focus on keeping the process straightforward and affordable rather than adding unnecessary services or expensive agency retainers.",
      "One thing we do differently is make it easier for business owners to picture what their new website could look like before committing. We use AI to create free website mockups featuring photographs of their actual work. This gives owners a clearer idea of how their business could be presented online and what a redesigned website might achieve.",
      "Our tagline, Spend Less Achieve More, reflects the way we approach our work. We believe local businesses deserve professional digital experiences without having to stretch their budgets just to get started.",
      "A particularly meaningful milestone came in 2025, when I decided to leave my full-time sales job and commit to Cairde Designs completely. What began with a $500 website has grown into a business supported by a remote team, helping clients across the country. I am proud of the relationships we have built along the way, as well as the opportunity to design websites for nonprofits at no cost.",
      "Running the business has also taught me that delivering a good website is only part of serving a client well. Early on, I assumed that if a website looked great and everything worked smoothly, clients would naturally be happy. Over time, I realised that people also want to know you are available, listening and supporting them after the work is delivered. That is why we now reach out to every client at least once a week.",
      "Another lesson was learning not to take everything on myself. In the early days, I handled sales, administration and project management alongside the actual website work. Trying to manage every part of the business became difficult, and looking back, I wish I had brought in help much earlier.",
      "Building Cairde Designs has shown me that entrepreneurship is not about having every answer from the beginning. It is about learning through experience, listening to customers and improving how you work as the business grows.",
      "My advice to anyone starting out is that you do not need everything figured out before you begin. Get comfortable talking to people, because even the best service can struggle if nobody knows it exists. And just as importantly, ask for help sooner rather than trying to do everything yourself.",
      "Today, Cairde Designs continues to help home service and local businesses build a stronger online presence through accessible website design, local SEO and practical digital solutions. For me, the journey is a reminder that a business does not have to start with a huge investment or a perfect plan. Sometimes, it starts with a conversation beside a truck and a willingness to take the first opportunity."
    ],
    featuredLinks: [
      {
        label: "Cairde Designs",
        url: "https://cairdedesigns.com/"
      },
      {
        label: "Instagram",
        url: "https://www.instagram.com/cairdedesigns/"
      }
    ]
  },
  {
    id: "f5",
    slug: "mark-whittington-zencork",
    published: "2026-12-23",
    image: "images/founders/mark-whittington.jpg",
    imageAlt: "Mark Whittington, founder of ZenCork in Byron Bay, Australia",
    tags: [
      "Sustainable Wellness",
      "Cork Yoga Mats",
      "Yoga Accessories",
      "Eco-Friendly Products",
      "Wellness Business",
      "Byron Bay"
    ],
    category: "Wellness Entrepreneurs",
    subcategory: "Independent Retail",
    sample: false,
    headline: "From Slippery Yoga Mats to Natural Cork: How I Built ZenCork",
    summary: "I started ZenCork because I was tired of slipping on yoga mats and wanted something more natural. What began as a search for a better mat grew into a Byron Bay wellness brand offering natural cork yoga mats, blocks and recovery tools, built around durability, thoughtful choices and ethical manufacturing.",
    business: "ZenCork",
    owner: "Mark Whittington",
    location: "Byron Bay, Australia",
    founded: "",
    offers: "Natural cork yoga mats, yoga blocks and massage balls",
    instagram: "@zencorkyoga",
    website: "https://zencorkbyronbay.com",
    email: "markwhittington29@gmail.com",
    readTime: "5 min read",
    initials: "MW",
    seo: {
      title: "Mark Whittington: The Founder Behind ZenCork",
      description: "Meet Mark Whittington, founder of ZenCork in Byron Bay. Discover how frustration with slippery, synthetic yoga mats inspired a natural cork yoga and recovery products business.",
      slug: "mark-whittington-zencork-byron-bay",
      focusKeyword: "ZenCork",
      secondaryKeywords: [
        "Mark Whittington",
        "cork yoga mats Australia",
        "natural cork yoga accessories",
        "eco-friendly yoga products",
        "Byron Bay wellness brand",
        "cork yoga blocks",
        "cork massage balls",
        "sustainable yoga equipment"
      ]
    },
    body: [
      "I started ZenCork for a pretty simple reason: I got tired of slipping on yoga mats, and I was equally tired of using mats that weren't natural. I wanted something different — a mat that felt right to practise on and was made from a material I felt better about choosing. So I set out to make a cork yoga mat. That idea eventually grew into ZenCork, my Byron Bay-based business offering natural cork yoga mats, blocks and recovery tools.",
      "For me, it has always been about keeping things simple. I love the idea of creating practical wellness products that are kinder to the planet and built to last. I didn't want to make products just for the sake of adding another option to the market. I wanted to offer useful gear that people could genuinely enjoy using in their yoga, Pilates and recovery routines.",
      "The first year was very much a learning experience. I started with the cork yoga mat, and once I understood that people wanted more, I gradually expanded the range to include cork blocks and massage balls. I learned a lot along the way, particularly about what customers were looking for and how to turn a small product idea into a functioning business.",
      "At first, I used a third-party warehouse to handle fulfilment. It seemed like a practical way to manage orders, but I soon realised that the shipping costs were eating into my margins. I had to look at the numbers and rethink how I was running things. Eventually, I brought fulfilment in-house and started packing and posting every order myself from home in Byron Bay.",
      "That change meant more hands-on work, but it gave me greater control over the process. Every order now passes through my hands, and I know exactly what is going out to the customer. It has also taught me to pay close attention to the numbers, especially advertising spend and shipping costs. Those details can make a big difference when you're growing a small product business.",
      "Most of my regular customers are women in their 40s and 50s from across Australia. They are thoughtful about what they buy and care about choosing products that are natural and made to last. Many are looking for something that supports how their bodies feel, whether they practise yoga, enjoy Pilates or simply want tools to help with recovery after a long day.",
      "What I want ZenCork to stand for is straightforward: natural cork products that are practical, durable and made with care. I am committed to working with ethical manufacturing and choosing 100% natural products, from the products themselves through to the packaging. I believe these choices matter, and I want them to be part of the business rather than just something I talk about.",
      "Another thing I do differently is give each order personal attention by packing and posting everything myself. I also want people to have the opportunity to experience the recovery tools in a real setting before deciding whether they are right for them. That is why I am working with local physiotherapists, osteopaths and clinics, so the products can be tried during actual sessions rather than only discovered through an online purchase.",
      "One of my proudest moments has been getting the full range developed and in stock. Seeing the products come together was a big step, but packing and posting orders from my own place in Byron Bay has been especially rewarding. Each parcel represents someone choosing a natural product over a plastic alternative. Knowing that makes the work feel worthwhile.",
      "Of course, running ZenCork comes with its challenges. Shipping costs are one of the biggest things I have to manage because they can quickly affect the margins. Bringing fulfilment in-house was one way to address that, but keeping the business financially healthy while continuing to grow remains an ongoing consideration.",
      "There is also an interesting challenge that comes with making durable products. Because cork lasts so long, customers don't necessarily need to replace their products regularly. That is a good thing, and it is exactly what I want from something built to last, but it also means repeat purchases can be harder to generate. I have to keep thinking about how to grow the business without losing sight of what it stands for.",
      "Time is another constant challenge. I run ZenCork alongside another job, so fitting everything into the day can be difficult. Between managing orders, keeping an eye on advertising and shipping, developing products and working on the business, there is always something that needs attention. It has taught me to be realistic about my time and careful about where I put my energy.",
      "If I could give one piece of advice to someone starting a business, it would be to know your numbers early. Understand what each product really costs you, particularly when it comes to shipping and selling. It is easy to focus on the price of making something, but the other costs can have a significant impact on whether the business works.",
      "I would also say: talk to your customers. Listen to what they need, pay attention to what they ask for and let those conversations help guide what you make next. My own experience of starting with a cork mat and gradually adding blocks and massage balls is a good example of how a business can develop by paying attention to what people actually want.",
      "ZenCork began with a personal frustration, but it has grown into something I care about building thoughtfully. I want to keep creating natural, long-lasting products, make responsible choices throughout the process and help people bring a little more comfort into their movement and recovery routines. For me, that is what building a business is about: starting with a simple idea, learning as you go and staying true to why you began."
    ],
    pullQuote: "Know your numbers early, especially what it really costs to ship and sell each product. And talk to your customers; they will tell you what to make next.",
    pullAfter: 13
  },
  {
    id: "f6",
    slug: "ajbsystems.xyz",
    published: "2026-12-26",
    headline: "Adam Blutrich: Building AJB Systems After Starting at 15",
    summary: "At just 16 years old, Adam Blutrich is the founder of AJB Systems, a collection of free digital tools designed to make everyday decisions simpler. Having started the business at 15 in 2025, Blutrich is building practical solutions around money, time, calculations and learning. His approach is built around solving everyday problems without unnecessary complexity.",
    owner: "Adam Blutrich",
    business: "AJB Systems",
    image: "",
    imageAlt: "",
    website: "https://ajbsystems.xyz/",
    social: {
      linkedin: "",
      instagram: ""
    },
    tags: [
      "Entrepreneurship",
      "Technology",
      "Software Development",
      "Digital Tools",
      "Financial Literacy",
      "Online Tools",
      "Innovation"
    ],
    category: "Small Businesses",
    subcategory: "Technology & Startups",
    readTime: "5 min read",
    pullQuote: "Start with one real question someone needs to answer. Build the simplest version that answers it and test it before adding more.",
    pullAfter: 2,
    body: [
      "I have always been interested in taking an idea and turning it into something people can actually use. That interest eventually led me to start AJB Systems, with a simple belief: useful software does not have to be complicated or expensive. I wanted to build practical tools that help people make everyday decisions, particularly around things like money and time.",
      "In his first year, Blutrich was figuring out which small problems were worth building a tool for.",
      "One example is Korvek, a tool that turns the price of something into the number of hours someone would need to work to afford it. At an hourly rate of $20, a $250 purchase represents 12½ hours of work. It is a simple calculation, but it offers a different perspective on everyday spending decisions.",
      "From there, the collection grew to include calculators, converters, study tools and games. Each tool is built around a specific question or task rather than trying to do everything at once.",
      "The people these tools are designed for are often looking for a quick, straightforward answer. It might be a shopper comparing package sizes to find better value, or a student calculating what mark they need on a final exam.",
      "Blutrich did not provide verified repeat-user figures or customer quotes.",
      "One thing that makes AJB Systems different is that the tools are free and do not require an account. I also include copyable build specifications in the catalog. This means that when someone finds a tool that is close to what they need, they can use its specifications as a starting point to create their own version instead of starting from scratch.",
      "An experience that changed how I approach building products came while working on Compound, a tool that shows how small deposits can grow over time. I kept thinking about additional features and things I could add to make it better. Eventually, I decided to start over and rebuilt it in a single HTML file.",
      "That experience taught me an important lesson: sometimes the best way to improve something is to take things out. More features do not automatically make a tool more useful. Simplicity can often make the experience clearer and more effective.",
      "As the catalog continues to grow, one of the challenges is making sure the ideas remain distinct. Some tools can begin to overlap, and it takes time to test each one and decide whether it solves a genuinely different problem or is simply another version of something that already exists.",
      "For me, building AJB Systems is about finding that balance between creating more useful tools and keeping the overall experience straightforward. Every new idea needs a reason to exist, and every tool should have a clear purpose.",
      "That is the thinking behind AJB Systems: building accessible digital tools that help people answer everyday questions, make informed decisions and get things done without unnecessary complexity."
    ],
    featuredLinks: [
      {
        label: "AJB Systems",
        url: "https://ajbsystems.xyz/"
      }
    ]
  },
{
  id: "f7",
  published: "2026-12-29",
  headline: "Seif Eddine Haddad: Building NotDollar, One Faceless Video at a Time",
  summary: "How Seif Eddine Haddad turned a personal limitation into NotDollar, a creator platform built around daily faceless videos, multilingual education and free tools.",
  owner: "Seif Eddine Haddad",
  business: "NotDollar",
  location: "Annaba, Algeria",
  image: "images/founders/seif-eddine-haddad.jpg",
  imageAlt: "Seif Eddine Haddad, founder of NotDollar",
  website: "https://notdollar.cv",
  social: {
    tiktok: "https://www.tiktok.com/@notdollar"
  },
  email: "seifeddine.coq@gmail.com",
  tags: ["NotDollar", "Seif Eddine Haddad", "Faceless Video Creation", "Content Creation", "TikTok", "Creator Tools", "Online Education", "Algerian Entrepreneurs"],
  category: "Small Businesses",
  subcategory: "Entrepreneurship",
  readTime: "4 min read",
  pullQuote: "Start with a format you can repeat every day, even when you are busy. Keep each video short and focused on one clear idea. Do not wait to appear on camera — a faceless format can work if the content is useful and consistent.",
  pullAfter: 4,
  body: [
    "I founded NotDollar in 2025 in Annaba, Algeria, to help creators make faceless videos. I work as a civil servant, and my job does not allow staff to use social media. I wanted to find a way to create content while respecting that restriction, so I developed a faceless format. Eventually, I realised it could become a practical system that other creators could use too.",
    "In my first year, I published one 42-second faceless video every day on TikTok. That daily practice became the foundation of NotDollar. The account grew to 19,300 followers, and I published more than 800 videos.",
    "Alongside the daily videos, I created a course available in six languages. It includes eight lessons and five videos, with the first lesson available for free. I also built two free tools for creators: Script Timer and Scene Prompt Builder.",
    "My audience is mainly made up of people who want to create faceless videos but are unsure where to begin. They return for the daily videos, the course and the free tools. People often tell me that the format feels clear and achievable, and that the daily content helps them stay consistent.",
    "What makes NotDollar different is that I teach from daily practice rather than theory. I follow the same approach I share with others: one 42-second video a day, designed for people who do not want or cannot appear on camera. The multilingual course and two free tools also help creators plan and structure their videos more efficiently.",
    "Reaching 19,300 TikTok followers and publishing more than 800 videos was a proud moment for me. It showed me that a faceless format, shared consistently every day, could build a real audience. It also demonstrated that the system I was teaching had worked for me first.",
    "The biggest challenge is maintaining a daily publishing schedule alongside my full-time civil service job. I have to keep the content faceless and make sure it complies with my workplace's social media rules. Time is limited, so planning each video efficiently is important.",
    "My advice to anyone starting out is to choose a format that you can repeat consistently, even on busy days. Keep videos short and focused on one clear idea. You do not have to wait until you are comfortable appearing on camera. A faceless format can work when the content is useful and you keep showing up."
  ],
  featuredLinks: [
    { label: "NotDollar", url: "https://notdollar.cv" },
    { label: "NotDollar on TikTok", url: "https://www.tiktok.com/@notdollar" }
  ]
},
{
  id: "f8",
  published: "2026-12-30",
  slug: "alireza-daneshvar-pioneera-biosciences",
  headline: "Dr. Alireza Daneshvar: Making Advanced Cell and Gene Therapies More Accessible",
  summary: "Dr. Alireza Daneshvar is the Founder and CEO of Pioneera Biosciences, a preclinical biotechnology company established in 2024. Based in Vilnius, Lithuania, the company is working to address challenges in cell and gene therapies by designing treatments with the potential to overcome disease resistance. Drawing on his background in pharmacy, public health and research, Daneshvar is focused on bringing scientific progress closer to the patients who need it.",
  owner: "Dr. Alireza Daneshvar",
  business: "Pioneera Biosciences",
  location: "Vilnius, Lithuania",
  image: "images/founders/alireza-daneshvar.jpg",
  imageAlt: "Dr. Alireza Daneshvar, Founder and CEO of Pioneera Biosciences",
  website: "https://www.pioneerabio.com",
  social: {
    linkedin: "",
    instagram: "https://www.instagram.com/pioneerabio/"
  },
  email: "hello@pioneerabio.com",
  tags: [
    "Entrepreneurship",
    "Biotechnology",
    "Healthcare Innovation",
    "Cell Therapy",
    "Gene Therapy",
    "Life Sciences",
    "Medical Research",
    "Vilnius Lithuania"
  ],
  category: "Small Businesses",
  subcategory: "Biotechnology & Healthcare",
  readTime: "5 min read",
  pullQuote: "Start from a problem that bothers you enough that you will still care about it in five years.",
  pullAfter: 2,
  body: [
    "I trained as a pharmacist and went on into public health and research. The longer I stayed in it, the clearer one thing became: the most advanced treatments being developed, cell and gene therapies, were reaching very few people. The science was moving faster than the systems around it. I wanted to build something that closed that distance instead of writing another paper about it, so in 2024 I started Pioneera Biosciences with two co-founders.",
    "The first year was mostly about building: the science, a very small team, and the relationships that let a young company be taken seriously. We went through accelerator programmes in Europe and the Gulf, which gave us structure and early feedback.",
    "What surprised me was how much of a deep-science company is trust and paperwork: grants, contracts and partner calls. What worked was keeping the question narrow.",
    "We are a preclinical biotech company, so we do not have customers in the usual sense. Our work is aimed at the hospitals and research partners who would run the studies, and in the end at patients.",
    "Cell therapies can work for a while and then stop, because the disease finds a way around them. We try to design for that from the start, instead of fixing it after it happens.",
    "One moment I am particularly proud of is having our work accepted for posters at the EHA-EBMT CAR T-cell Meeting and EHA ReCon, and being named to Forbes Middle East's 30 Under 30. For a young company, having peers take the science seriously meant a lot, and the Forbes recognition meant the work was seen outside our own field.",
    "Running a deep-science company comes with challenges. Everything takes longer than it should, and funding is a constant consideration. The hardest part is holding a long view while the day fills with short tasks. In a small ecosystem, you are also often the first person explaining what you are building.",
    "My advice to someone starting out is to begin with a problem that bothers you enough that you will still care about it in five years. Then find people better than you at the things you are weakest at, and be honest with them early. Talk to the people who will use what you build before you build it, not after.",
    "At Pioneera Biosciences, that thinking continues to guide our work: addressing challenges in advanced therapies and trying to bring the possibilities of scientific progress closer to the people who may one day benefit from them."
  ],
  featuredLinks: [
    {
      label: "Pioneera Biosciences",
      url: "https://www.pioneerabio.com"
    },
    {
      label: "Pioneera Biosciences Instagram",
      url: "https://www.instagram.com/pioneerabio/"
    }
  ]
}
];
