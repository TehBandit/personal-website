import { SITE_URL } from "../seo/blog-seo.js";

export const DUE_OR_DIE_PATH = "/DueOrDie";
export const IOS_DOWNLOAD_URL = "https://apps.apple.com/us/app/due-or-die-to-do-app-blocker/id6792173694";
export const ANDROID_DOWNLOAD_URL = "https://play.google.com/store/apps/details?id=com.marcus99.aggrotodo";

export const dueOrDieMontage = {
  src: "/due-or-die/mean-montage-v12.gif",
  poster: "/due-or-die/mean-montage-v12-poster.png",
  name: "Due or Die - mean montage",
  description: "An illustrative Due or Die montage showing sarcastic missed-task taunts, an angry mascot, and a punishment typing challenge. Example tasks with editorial zooms and transitions.",
  width: 1080,
  height: 1920,
  contentSize: "36829970 bytes",
};

export const dueOrDieFaqs = [
  {
    question: "What happens if I miss a deadline?",
    answer: "With automatic punishment enabled, you have overdue work and a penalty to clear before your selected distractions unlock. Expect a short randomized challenge, such as math, a game, a CAPTCHA, or an optional selfie challenge. More missed deadlines in a day can lengthen the post-completion lockout. Finishing late does not erase the penalty.",
  },
  {
    question: "What is Due or Die?",
    answer: "Due or Die (also written DueOrDie) is a mean to-do app and app blocker for iPhone and Android, made by Marcus Taylor. It combines deadlines, reminders, and countdowns with optional punishments for procrastination: app lockouts, randomized challenges, and escalating consequences when tasks go overdue.",
  },
  {
    question: "How does the app blocker work?",
    answer: "With your permission, Due or Die uses Apple's Screen Time to block the apps, categories, and websites you select. You choose when blocking starts. Complete the associated work to earn access back; missed deadlines can add a penalty before distractions unlock.",
  },
  {
    question: "Does the app actually make fun of me?",
    answer: "Yes. Expect sarcastic commentary, missed-task taunts, and a mascot whose mood changes as you miss deadlines. Due or Die is deliberately playfully confrontational. Think a tiny drill sergeant keeping score of your excuses.",
  },
  {
    question: "Can I use it without automatic punishment?",
    answer: "Yes. Automatic punishment is optional. You choose your interventions, and you can change Screen Time access in iOS Settings. Use the tasks, deadlines, reminders, and countdowns with the level of accountability that works for you.",
  },
  {
    question: "Is Due or Die free?",
    answer: "Due or Die is free to download on the App Store and Google Play and offers in-app purchases. Check your store listing for current purchase options and pricing in your region.",
  },
  {
    question: "Is Due or Die available on Android?",
    answer: "Yes. Download Due or Die for Android on Google Play, or get the iPhone version on the App Store. Use the download buttons on this page to choose your platform.",
  },
];

export const dueOrDieMetadata = {
  title: "Due or Die — To-Do App & App Blocker for iPhone & Android",
  description: "The mean to-do app and app blocker for iPhone and Android. Miss deadlines, face optional punishment challenges and escalating app lockouts. Earn your distractions back.",
  url: SITE_URL + DUE_OR_DIE_PATH,
  type: "website",
  siteName: "Due or Die",
  image: SITE_URL + "/due-or-die/social-preview.png",
  imageAlt: "Due or Die: Miss a deadline. Get punished. A mean to-do app and app blocker for iPhone with optional punishment.",
  imageWidth: 1200,
  imageHeight: 630,
  themeColor: "#080a09",
  appStoreId: "6792173694",
  structuredData: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": SITE_URL + DUE_OR_DIE_PATH,
        url: SITE_URL + DUE_OR_DIE_PATH,
        name: "Due or Die — To-Do App & App Blocker for iPhone & Android",
        description: "Due or Die is a mean to-do app and app blocker for iPhone with optional punishment challenges, escalating app lockouts, and sarcastic commentary for missed deadlines.",
        inLanguage: "en",
        mainEntity: { "@id": SITE_URL + DUE_OR_DIE_PATH + "#app" },
        about: { "@id": SITE_URL + DUE_OR_DIE_PATH + "#app" },
        image: { "@id": SITE_URL + DUE_OR_DIE_PATH + "#montage" },
      },
      {
        "@type": "MobileApplication",
        "@id": SITE_URL + DUE_OR_DIE_PATH + "#app",
        name: "Due or Die",
        alternateName: "DueOrDie",
        url: SITE_URL + DUE_OR_DIE_PATH,
        description: "A mean to-do app and app blocker with optional punishments for procrastination. Miss deadlines to face randomized challenges and escalating post-completion lockouts for your selected distracting apps. Includes task reminders, countdowns, and a sarcastic mascot.",
        applicationCategory: "ProductivityApplication",
        operatingSystem: ["iOS", "Android"],
        availableOnDevice: ["iPhone", "Android phone"],
        inLanguage: "en",
        image: SITE_URL + "/due-or-die/icon.png",
        downloadUrl: [IOS_DOWNLOAD_URL, ANDROID_DOWNLOAD_URL],
        installUrl: [IOS_DOWNLOAD_URL, ANDROID_DOWNLOAD_URL],
        sameAs: [IOS_DOWNLOAD_URL, ANDROID_DOWNLOAD_URL],
        author: { "@type": "Person", name: "Marcus Taylor", url: SITE_URL + "/" },
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: IOS_DOWNLOAD_URL, description: "Free to download. In-app purchases available." },
        featureList: ["Optional punishment challenges for missed deadlines", "Escalating post-completion app lockouts", "Sarcastic missed-task taunts and mascot reactions", "Screen Time app and website blocking on iPhone", "Task deadlines and recurring tasks", "Live countdowns", "Task reminders"],
      },
      {
        "@type": "ImageObject",
        "@id": SITE_URL + DUE_OR_DIE_PATH + "#montage",
        name: dueOrDieMontage.name,
        description: dueOrDieMontage.description,
        contentUrl: SITE_URL + dueOrDieMontage.src,
        thumbnailUrl: SITE_URL + dueOrDieMontage.poster,
        encodingFormat: "image/gif",
        width: dueOrDieMontage.width,
        height: dueOrDieMontage.height,
        contentSize: dueOrDieMontage.contentSize,
        inLanguage: "en",
        creator: { "@type": "Person", name: "Marcus Taylor", url: SITE_URL + "/" },
      },
      {
        "@type": "FAQPage",
        "@id": SITE_URL + DUE_OR_DIE_PATH + "#faq",
        mainEntity: dueOrDieFaqs.map(({ question, answer }) => ({
          "@type": "Question", name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Marcus Taylor", item: SITE_URL + "/" },
          { "@type": "ListItem", position: 2, name: "Due or Die", item: SITE_URL + DUE_OR_DIE_PATH },
        ],
      },
    ],
  },
};
