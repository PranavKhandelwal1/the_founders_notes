/* ============================================================================
   POLICY PAGES: editorial policy, submission guidelines, terms, sponsored content.

   Plain sentences in quotes. Keep the quotes and the commas.
   {owner}, {brand}, {email} and {reply} are filled in from data/config.js.
   "updated" is the date shown at the top of the page (and used in the sitemap): change it whenever you edit the text.

   These pages describe how the site works TODAY. If your practice changes (for example you start accepting sponsors),
   change the text here first, so the site never says something that is not true.
   ============================================================================ */

const POLICIES = {

  "editorial-policy": {
    title: "Editorial policy",
    updated: "2026-11-25",
    intro: "{brand} is an independent digital publication. This page explains who runs it, how stories are chosen and written, and what happens when something needs correcting.",
    sections: [
      { h: "Who runs this publication",
        p: ["{brand} is run by {owner}, who writes, edits and publishes every story. It is a small, independent publication with one editor, not a newsroom, and it is not owned by or affiliated with any of the businesses it features."] },
      { h: "What we publish",
        p: ["Stories about the people behind independent businesses: founders, yoga teachers and wellness professionals, creatives, small-business owners and people whose work grew out of a personal turning point. Stories are sorted into five categories: Entrepreneurship, Yoga & Wellness, Small Businesses, Creatives and Personal Journeys."] },
      { h: "How stories are chosen",
        p: ["I look for real, active businesses with a founder who has something honest to say about how they started and what a normal week looks like.", "I do not rank, rate or compare the people I feature, and a story is never an endorsement of a business, a method or a result. Nobody can pay to be chosen."] },
      { h: "How a story is made",
        ul: ["We talk by video, or the founder answers written questions or sends voice notes.",
             "I write the story from what the founder has told me, in plain language.",
             "The founder reads the full draft first and can change or remove anything.",
             "Nothing is published until the founder has said yes in writing. This includes photos."] },
      { h: "Accuracy",
        p: ["Facts about a business, such as its history, what it offers and how it started, come from the founder and are presented as the founder's account. I do not invent quotes, numbers, achievements or credentials, and I only publish what the founder has told me or approved.", "A pull quote is always a sentence the founder has said or approved."] },
      { h: "Photos and images",
        p: ["Photos show the real founder or business and are supplied or approved by the founder. Every image has a short description for readers who use screen readers."] },
      { h: "Independence and money",
        p: ["Being featured is free, and nobody pays to be featured or to change what a story says. I also work as a web developer, and that work is separate from editorial. The full explanation is on the sponsored content and commercial relationships page."] },
      { h: "Corrections and removal",
        p: ["If a story contains a mistake, or a founder changes their mind, write to {email} and I will correct it or take it down promptly. Every story page ends with a note and an email link for exactly this.", "Founders can ask for changes or removal at any time, for any reason."] },
      { h: "Contact",
        p: ["Questions about this policy, or concerns about a story, can go to {email}. I reply {reply}."] }
    ],
    related: ["submission-guidelines", "sponsored-content", "terms"]
  },

  "submission-guidelines": {
    title: "Submission guidelines",
    updated: "2026-12-05",
    intro: "Everything to know before you apply to be featured on {brand}. Being featured is free, and nothing is published without your written approval.",
    sections: [
      { h: "Who can apply",
        ul: ["Founders and owners of real, active, independent businesses, anywhere in the world.",
             "Yoga and wellness teachers, studio owners and practitioners.",
             "Small-business owners and independent creatives, such as photographers, makers, designers and writers.",
             "People whose work grew out of a personal turning point, such as a career change, a recovery or becoming a parent."] },
      { h: "What you will be asked",
        p: ["The application has 15 short questions and an optional photo, and takes about 10 to 15 minutes. Your answers are saved on your device while you write, so you can leave and come back."],
        ul: ["About you: your name, business, website, Instagram, location and email.",
             "Your journey: how you started, your first year, your customers, what you do differently, a moment you are proud of, what is hard and what advice you would give.",
             "Photo and permissions: an optional photo, and your permission to edit and publish the story after you have approved it."] },
      { h: "Photos",
        p: ["Upload a clear, well-lit photo of yourself or your work as a JPG, PNG or WebP file of up to 5 MB. Only send photos you own or have the right to share, and only include other people, such as students or clients, if they have agreed. If the upload does not work, I will ask you to email it."] },
      { h: "Be accurate",
        p: ["Rough numbers are fine. Please only tell me what is true, and do not claim qualifications, awards or results you do not have. I may ask you to confirm details before anything is written."] },
      { h: "What happens next",
        ol: ["I read every application myself and reply {reply}.",
             "I may suggest a short video chat, or ask for written answers or voice notes if you prefer.",
             "I write the story and send you the full draft.",
             "You change anything you like. It goes live only after you have approved it in writing."] },
      { h: "What I may not be able to feature",
        p: ["I cannot feature businesses that are not yet operating, accounts I cannot tell are real, or submissions that read as advertising rather than a story. Every other genuine founder story is featured, free. Payment cannot change that decision."] },
      { h: "After it is published",
        p: ["You can ask for changes or removal at any time. You will find a badge and quote cards for sharing on your story page, under \"Your founder kit\"."] },
      { h: "Languages",
        p: ["You can take part in English or in your own language. I can publish a translated version of your story alongside the English one."] }
    ],
    cta: { text: "Ready to apply?", label: "Apply to be featured", href: "/submit-story/" },
    related: ["editorial-policy", "sponsored-content", "terms"]
  },

  "sponsored-content": {
    title: "Sponsored content and commercial relationships",
    updated: "2026-11-25",
    intro: "Readers should know who pays for what they read. This page explains how {brand} is funded, what is separate from the editorial work, and how any paid or commercial content would be labelled.",
    sections: [
      { h: "Stories cannot be bought",
        p: ["Every story on {brand} is editorial. Nobody has paid to be featured, and no story is sponsored or written on behalf of a brand. Payment cannot buy a story, change what a story says, or improve how it is presented."] },
      { h: "If that ever changes",
        p: ["If I ever publish sponsored or paid content, it will be labelled \"Sponsored\" at the top of the page, kept apart from editorial stories, and never presented as an independent feature. I would update this page before publishing it."] },
      { h: "Links and affiliates",
        p: ["Links to a founder's website, Instagram or booking page are there for readers and are not paid placements. I do not currently use affiliate links. If I start to, they will be marked as such."] },
      { h: "My own commercial work",
        p: ["I, {owner}, also work as an independent web developer and offer website design, booking systems and related services through this site. This is a real commercial relationship, so you should know about it.",
           "It is kept separate from editorial. A founder is never required or expected to buy anything to be featured, and whether a founder says yes or no to a service has no effect on their story. I may offer featured founders a free website review, which carries no obligation."] },
      { h: "Disclosure when the two meet",
        p: ["If a featured founder later becomes a client, the story stays as it is, and I will say so on their story page."] },
      { h: "Concerns",
        p: ["If you think a page does not follow this policy, write to {email}. I will look at it and reply {reply}."] }
    ],
    related: ["editorial-policy", "submission-guidelines", "terms"]
  },

  "terms": {
    title: "Terms and conditions",
    updated: "2026-11-25",
    intro: "These terms cover using the {brand} website and being featured on it. They are written in plain language. By using the site you agree to them.",
    sections: [
      { h: "Who we are",
        p: ["{brand} is published by {owner}, an individual based in India. You can reach me at {email}."] },
      { h: "Using the website",
        p: ["You are welcome to read the stories and share links to them. Please do not misuse the site, try to interfere with how it works, or send forms with false information, spam or unlawful content."] },
      { h: "Being featured",
        p: ["When you apply, you confirm that what you tell me is true and that you have the right to share the photos and words you send. You give me permission to edit your answers into a story and to publish it on this website, together with the photos you approve, only after you have approved the final version in writing.",
           "I may also share your story and tag your business on social media such as Instagram to point readers to it. You keep ownership of your own words, photos and business name, and you can share your story anywhere you like.",
           "You can ask for changes or removal at any time by writing to {email}. I will act on a request promptly."] },
      { h: "Our content",
        p: ["The stories, layout and original text on this site are published by {brand}. You may quote short passages with a clear credit and a link to the story. Please do not republish a whole story or use the site's design or text commercially without asking first."] },
      { h: "Accuracy and advice",
        p: ["Stories are the founders' own accounts, written with their approval. I take care to present them accurately, but I do not verify every claim, and a story is not a recommendation or endorsement. Nothing on this site is medical, legal, financial or professional advice, including stories about health, yoga or wellness practice."] },
      { h: "Links to other websites",
        p: ["Stories link to founders' websites, Instagram pages and other sites. I do not control those sites and am not responsible for what they contain."] },
      { h: "Website and other services",
        p: ["Website design and related services offered through this site are agreed separately, in writing, with each client. These terms do not form a contract for those services."] },
      { h: "Limits of responsibility",
        p: ["The site is provided as it is. As far as the law allows, I am not liable for loss that results from using the site or relying on its content. Nothing here limits any right you have that cannot be limited by law."] },
      { h: "Privacy",
        p: ["How your information is used is explained in the [privacy policy](/privacy.html)."] },
      { h: "Changes and governing law",
        p: ["I may update these terms, and the date at the top of this page will change when I do. These terms are governed by the laws of India."] }
    ],
    related: ["editorial-policy", "sponsored-content", "submission-guidelines"]
  },

  "website-terms": {
    title: "Website Design & Development Terms",
    updated: "2026-11-28",
    intro: "These terms apply when {brand} builds, redesigns or improves a website for you. They are written in plain language, and they work together with the written proposal we agree for your project. If the proposal says something different for your project, the proposal wins.",
    sections: [
      { h: "Who these terms are between",
        p: ["Your website is built by {owner}, an independent web developer based in India, working through {brand}. \"I\" means {owner}. \"You\" means the person or business ordering the work. You can reach me at {email}."] },
      { h: "Scope and proposal",
        p: ["Before any work begins you receive a written proposal. It sets out what I will build, the pages and features included, the price, the payment steps and an estimated timeline. Work starts once you accept the proposal and the first payment is received.",
           "The prices shown on this site are starting prices. The price in your proposal is the one that applies."] },
      { h: "Payment",
        ul: ["Prices are in US dollars (USD) unless the proposal says otherwise.",
             "A deposit of 50% of the project price is due to begin work. The remaining balance is due before the finished website is launched or handed over.",
             "Payment methods are listed in the proposal. Any bank, currency or payment-service fees charged on your side are yours to cover.",
             "Domain names, hosting, paid plugins, stock photos, fonts and other third-party costs are not included in the price unless the proposal says so. They are paid for separately and, wherever possible, bought in your own name."] },
      { h: "What I need from you",
        p: ["A project moves at the speed of its content. You agree to send the text, images, logos, login details and decisions I ask for in good time, and to give feedback within a reasonable period. You also confirm that you own, or have permission to use, everything you send me.",
           "If materials or feedback are late, the timeline moves back by the same amount. If a project is paused for more than 30 days by waiting on you, I may close it and the cancellation terms in the [refund and cancellation policy](/refund-policy/) apply."] },
      { h: "Timeline",
        p: ["Dates in a proposal are estimates made in good faith, not guarantees. I will tell you early if something is likely to change them."] },
      { h: "Revisions and changes",
        p: ["Your price includes two rounds of revisions to the agreed design and content. A round means one consolidated set of feedback, not a stream of separate small requests.",
           "Anything outside the agreed scope, such as extra pages, new features or a change of direction after the design is approved, is a change of scope. I will quote it before starting, and it only goes ahead once you agree."] },
      { h: "Ownership and licences",
        p: ["When the full price has been paid, you own the final design and the custom content I created for your website. Until then, ownership stays with me.",
           "Third-party items such as fonts, stock images, plugins, themes and software libraries keep their own licences, and you receive them under those licences. I keep ownership of my general know-how, tools and reusable code that are not specific to your business.",
           "Unless you ask me not to in writing, I may show the finished website in my portfolio and on {brand}, with a link to it."] },
      { h: "Launch and support after launch",
        p: ["After launch, I will fix any fault in what was agreed in the proposal, free of charge, if you tell me within 14 days. Faults that come from changes made by someone else, from third-party services or from new requests are not covered, and I will quote for them separately.",
           "Ongoing care, such as updates, backups, small content changes and monitoring, is a separate service (Website Maintenance), available from $29 USD per month and agreed in writing."] },
      { h: "Search engine results",
        p: ["I build websites with sound search engine foundations, and I offer SEO and website visibility work. Nobody can promise a position in search results, because search engines decide that, so I do not guarantee rankings, traffic, enquiries or sales."] },
      { h: "Confidentiality and your information",
        p: ["I keep what you share about your business private and use it only to do the work. Passwords and access details are used only for your project, and I ask you to change them when we finish. How personal information is handled is explained in the [privacy policy](/privacy.html)."] },
      { h: "Limits of responsibility",
        p: ["I take care over every project, and I am responsible for the quality of my own work. As far as the law allows, my total responsibility for any claim connected to a project is limited to the amount you paid me for that project, and I am not liable for indirect losses such as lost profit or lost business. Nothing here limits any right you have that cannot be limited by law."] },
      { h: "Ending a project",
        p: ["Either of us may end a project in writing. What is refunded or owed in that case is set out in the [refund and cancellation policy](/refund-policy/)."] },
      { h: "Changes and governing law",
        p: ["I may update these terms, and the date at the top of this page will change when I do. The version in force on the day you accept your proposal applies to that project. These terms are governed by the laws of India."] }
    ],
    cta: { text: "Questions before you start? Tell me about your project and I will reply with a clear next step.", label: "Tell me about your project", href: "/services/#enquire" },
    related: ["refund-policy", "terms", "sponsored-content"]
  },

  "refund-policy": {
    title: "Refund & Cancellation Policy",
    updated: "2026-11-28",
    intro: "I want you to feel safe saying yes to a project. This page explains, in plain language, when you can cancel and what you get back. It applies to website design, redesign, development, SEO and maintenance work from {brand}, and it sits alongside the [website design and development terms](/website-terms/).",
    sections: [
      { h: "Free services",
        p: ["Being featured on {brand} and the free website audit cost nothing, so there is nothing to refund."] },
      { h: "Cancelling before work starts",
        p: ["If you cancel in writing before I have started work on your project, you receive a full refund of anything you have paid. If you cancel within 48 hours of paying your deposit and I have not yet begun, the same applies."] },
      { h: "Cancelling after work has started",
        p: ["Once I have started, the deposit pays for the time and work already put in. If you cancel:"],
        ul: ["You pay for the work completed up to the day you cancel, measured against the agreed price.",
             "If your deposit is larger than the value of the work completed, I refund the difference.",
             "If the work completed is worth more than your deposit, I invoice the difference, and I hand over the finished parts once it is paid."] },
      { h: "After the website is delivered",
        p: ["Once the finished website has been launched or handed over and approved, the project price is not refundable, because the work has been delivered.",
           "If I have not delivered what the proposal described, and cannot put it right within a reasonable time after you tell me, I refund the part of the price that relates to what was not delivered."] },
      { h: "If I cannot complete your project",
        p: ["If I am the one who has to stop, for any reason, you will be refunded for all work that has not been delivered."] },
      { h: "Website maintenance (monthly)",
        ul: ["Maintenance is billed monthly in advance, and you can cancel at any time by writing to me.",
             "Cancellation takes effect at the end of the month you have already paid for, and I do not refund part of a month.",
             "If you cancel, I will hand over anything you need to keep your site running, such as access details and backups."] },
      { h: "SEO and website visibility",
        p: ["One-off SEO work follows the same rules as a website project: you pay for the work done up to the day you cancel. Because search engines decide rankings, a lack of movement in search results is not a reason for a refund, as explained in the [terms](/website-terms/)."] },
      { h: "What is not refundable",
        ul: ["Third-party costs already paid on your behalf, such as domain names, hosting, paid plugins and stock images, which are charged to you at cost.",
             "Fees taken by banks and payment services, which I cannot recover.",
             "Extra work that you asked for and I completed outside the original scope."] },
      { h: "How to ask for a refund or cancel",
        p: ["Write to {email} with your name, the project and a short note on what has happened. I reply {reply}.",
           "Approved refunds are paid to the original payment method within 7 to 10 working days of agreeing the amount. If you have a worry about a project, please tell me first. Most things can be put right, and I would always rather solve it with you."] },
      { h: "Changes and governing law",
        p: ["I may update this policy, and the date at the top of this page will change when I do. The version in force on the day you accept your proposal applies to that project. This policy is governed by the laws of India."] }
    ],
    cta: { text: "Have a question about a project, a payment or a cancellation?", label: "Contact me", href: "/contact/" },
    related: ["website-terms", "terms", "sponsored-content"]
  }
};
