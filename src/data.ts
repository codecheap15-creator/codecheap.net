export const slug = (s: string) =>
  s
    .toLowerCase()
    .replaceAll("+", " plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
export type Row = { kind: string; id: string; data: Record<string, any> };
export const sections = ["Gaming", "Digital Accounts & Keys"];
export const pages = {
  "About Us":
    "CodeCheap helps you request game codes, software licenses and subscriptions. Browse without an account and confirm the exact edition and eligibility before ordering.",
  "Contact Us":
    "Send the product name, platform and region using the contact links below. Requests can be sent around the clock. Response times vary.",
  "Frequently Asked Questions":
    "How do I order?\nChoose a variant and send your cart via WhatsApp or Telegram. Sending an inquiry does not take payment.\n\nWhy is there no price?\nWe need to confirm the current terms.\n\nCan I use a code abroad?\nCheck compatibility with your account country before ordering.",
  "Privacy Policy":
    "We record product selections and quantities when you open an order request. The cart stays in this browser. Messages and your messenger profile are shared through the platform you choose. Contact support about access or deletion. Never send login details.",
  "Terms and Conditions":
    "Listings invite inquiries. Confirm availability, final cost, permitted use and delivery before agreeing to an order. Use products only under their publisher terms. Mandatory consumer rights remain unaffected.",
  "Refund Policy":
    "Ask for the applicable cancellation and refund conditions before payment. For an invalid or incorrect item, contact support with your order reference and a redacted error message. Keep the code private. Statutory rights remain unaffected.",
  "Payment Policy":
    "Request a quote in USD. Discuss payment options with the team in chat. Availability varies by order. This site does not collect payment details. Confirm the amount, currency, fees, recipient and payment method directly before paying. Never send card details in chat.",
  "Digital Delivery Policy":
    "Confirm the delivery channel and expected timing before payment. An inquiry does not trigger delivery. Report missing items with your order reference.",
  "Cookie Policy":
    "The cart uses local browser storage until cleared. Admin sign-in uses a temporary session cookie. Clear site data in browser settings to remove both.",
  "Trust and Safety":
    "Check the seller contact and payment recipient before paying. Request activation help with a redacted screenshot. Never share passwords, security codes or recovery information.",
  "License and Activation Policy":
    "Confirm license type, territory, compatible devices and redemption steps before purchase. Redeem through the official publisher. Do not bypass regional restrictions.",
  "Subscription Policy":
    "Check the start date, duration, renewal terms and cancellation process before ordering. An inquiry does not start a subscription or authorize recurring payments.",
};
export const seed: Row[] = [
  {
    kind: "settings",
    id: "main",
    data: {
      title: "Digital games, keys & subscriptions",
      description:
        "Explore the CodeCheap catalog and request availability, regional compatibility and pricing.",
      currency: "USD",
      whatsapp: "",
      telegram: "",
      headline: "God of War Ragnarök",
      banner: "/art/banner.jpg",
    },
  },
  ...Object.entries(pages).map(([title, body]) => ({
    kind: "pages",
    id: slug(title),
    data: { title, body, description: body.slice(0, 150) },
  })),
];

const listings: Row[] = [
  {
    kind: "products",
    id: "crimson-desert-enhanced",
    data: {
      name: "Crimson Desert Enhanced",
      category: "gaming",
      image: "/art/crimson-desert-enhanced.jpg",
      recommended: false,
      description:
        "Crimson Desert Enhanced — Explore Pywel in an open-world action adventure.",
      title: "Crimson Desert Enhanced · Steam PC",
    },
  },
  {
    kind: "products",
    id: "phantom-blade-zero-digital-deluxe-edition",
    data: {
      name: "Phantom Blade Zero Digital Deluxe Edition",
      category: "gaming",
      image: "/art/phantom-blade-zero-digital-deluxe-edition.jpg",
      recommended: false,
      description:
        "Phantom Blade Zero Digital Deluxe Edition — Master fast sword combat in a dark martial arts adventure.",
      title: "Phantom Blade Zero Digital Deluxe Edition · Steam PC",
    },
  },
  {
    kind: "products",
    id: "marvel-s-wolverine-deluxe",
    data: {
      name: "Marvel’s Wolverine Deluxe",
      category: "gaming",
      image: "/art/marvel-s-wolverine-deluxe.jpg",
      recommended: false,
      description:
        "Marvel’s Wolverine Deluxe — Take on the role of Logan in this PS5 action adventure.",
      title: "Marvel’s Wolverine Deluxe · PS5",
    },
  },
  {
    kind: "products",
    id: "god-of-war-ragnarok-digital-deluxe",
    data: {
      name: "God of War Ragnarök Digital Deluxe",
      category: "gaming",
      image: "/art/god-of-war-ragnarok-digital-deluxe.jpg",
      recommended: false,
      description:
        "God of War Ragnarök Digital Deluxe — Follow Kratos and Atreus across the Nine Realms.",
      title: "God of War Ragnarök Digital Deluxe · Steam PC",
    },
  },
  {
    kind: "products",
    id: "ghost-of-tsushima",
    data: {
      name: "Ghost of Tsushima",
      category: "gaming",
      image: "/art/ghost-of-tsushima.jpg",
      recommended: false,
      description: "Ghost of Tsushima — Defend Tsushima as samurai Jin Sakai.",
      title: "Ghost of Tsushima · Steam PC",
    },
  },
  {
    kind: "products",
    id: "phantom-blade-zero-plus-ghost-of-tsushima-plus-sekiro-shadows-pack",
    data: {
      name: "Phantom Blade Zero + Ghost of Tsushima + Sekiro Shadows Pack",
      category: "gaming",
      image: "/art/phantom-blade-zero-digital-deluxe-edition.jpg",
      recommended: false,
      description:
        "Phantom Blade Zero + Ghost of Tsushima + Sekiro Shadows Pack — A three-game bundle of sword combat, stealth and exploration.",
      title:
        "Phantom Blade Zero + Ghost of Tsushima + Sekiro Shadows Pack · Steam PC",
    },
  },
  {
    kind: "products",
    id: "ghost-of-yotei-deluxe-edition",
    data: {
      name: "Ghost of Yōtei Deluxe Edition",
      category: "gaming",
      image: "/art/ghost-of-yotei-deluxe-edition.jpg",
      recommended: false,
      description:
        "Ghost of Yōtei Deluxe Edition — Follow Atsu on a journey through Ezo.",
      title: "Ghost of Yōtei Deluxe Edition · PS5",
    },
  },
  {
    kind: "products",
    id: "marvel-s-spider-man-2-deluxe",
    data: {
      name: "Marvel’s Spider-Man 2 Deluxe",
      category: "gaming",
      image: "/art/marvel-s-spider-man-2-deluxe.jpg",
      recommended: false,
      description:
        "Marvel’s Spider-Man 2 Deluxe — Swing through New York as Peter Parker and Miles Morales.",
      title: "Marvel’s Spider-Man 2 Deluxe · Steam PC",
    },
  },
  {
    kind: "products",
    id: "marvel-s-spider-man-remastered",
    data: {
      name: "Marvel’s Spider-Man Remastered",
      category: "gaming",
      image: "/art/marvel-s-spider-man-remastered.jpg",
      recommended: false,
      description:
        "Marvel’s Spider-Man Remastered — Explore New York in Peter Parker’s remastered adventure.",
      title: "Marvel’s Spider-Man Remastered · Steam PC",
    },
  },
  {
    kind: "products",
    id: "mortal-shell-ii-devout-edition",
    data: {
      name: "Mortal Shell II: Devout Edition",
      category: "gaming",
      image: "/art/mortal-shell-ii-devout-edition.jpg",
      recommended: false,
      description:
        "Mortal Shell II: Devout Edition — Explore a dark fantasy world with tactical melee combat.",
      title: "Mortal Shell II: Devout Edition · Steam PC",
    },
  },
  {
    kind: "products",
    id: "black-myth-wukong-deluxe-edition",
    data: {
      name: "Black Myth: Wukong Deluxe Edition",
      category: "gaming",
      image: "/art/black-myth-wukong-deluxe-edition.jpg",
      recommended: false,
      description:
        "Black Myth: Wukong Deluxe Edition — Face mythical creatures on a journey inspired by Journey to the West.",
      title: "Black Myth: Wukong Deluxe Edition · Steam PC",
    },
  },
  {
    kind: "products",
    id: "red-dead-redemption-2",
    data: {
      name: "Red Dead Redemption 2",
      category: "gaming",
      image: "/art/red-dead-redemption-2.jpg",
      recommended: false,
      description:
        "Red Dead Redemption 2 — Ride with Arthur Morgan through the American frontier.",
      title: "Red Dead Redemption 2 · Steam PC",
    },
  },
  {
    kind: "products",
    id: "resident-evil-requiem-deluxe",
    data: {
      name: "Resident Evil Requiem Deluxe",
      category: "gaming",
      image: "/art/resident-evil-requiem-deluxe.jpg",
      recommended: false,
      description:
        "Resident Evil Requiem Deluxe — A survival horror experience set around Raccoon City.",
      title: "Resident Evil Requiem Deluxe · Steam PC",
    },
  },
  {
    kind: "products",
    id: "xbox-game-pass-ultimate",
    data: {
      name: "Xbox Game Pass Ultimate",
      category: "gaming",
      image: "/logos/xbox-game-pass-ultimate.png",
      recommended: false,
      description:
        "Xbox Game Pass Ultimate — Confirm console compatibility, account access and membership duration.",
      title: "Xbox Game Pass Ultimate · Xbox",
    },
  },
  {
    kind: "products",
    id: "windows-10-11-pro-home",
    data: {
      name: "Windows 10 / 11 Pro & Home",
      category: "digital",
      image: "/logos/office-2024-proplus-ltsc.png",
      recommended: false,
      description:
        "Windows 10 / 11 Pro & Home — Two offers are listed. Confirm the edition, device and license terms before ordering.",
      title: "Windows 10 / 11 Pro & Home · Windows",
    },
  },
  {
    kind: "products",
    id: "office-2021-pro-plus",
    data: {
      name: "Office 2021 Pro Plus",
      category: "digital",
      image: "/logos/office-2024-proplus-ltsc.png",
      recommended: false,
      description:
        "Office 2021 Pro Plus — Desktop office tools for documents, spreadsheets and presentations.",
      title: "Office 2021 Pro Plus · Microsoft",
    },
  },
  {
    kind: "products",
    id: "office-2024-proplus-ltsc",
    data: {
      name: "Office 2024 ProPlus LTSC",
      category: "digital",
      image: "/logos/office-2024-proplus-ltsc.png",
      recommended: false,
      description:
        "Office 2024 ProPlus LTSC — Check eligibility and device requirements for the LTSC edition.",
      title: "Office 2024 ProPlus LTSC · Microsoft",
    },
  },
  {
    kind: "products",
    id: "microsoft-office-365",
    data: {
      name: "Microsoft Office 365",
      category: "digital",
      image: "/logos/office-2024-proplus-ltsc.png",
      recommended: false,
      description:
        "Microsoft Office 365 — A 12-month subscription. Confirm the plan and supported devices.",
      title: "Microsoft Office 365 · Microsoft",
    },
  },
  {
    kind: "products",
    id: "windows-11-professional",
    data: {
      name: "Windows 11 Professional",
      category: "digital",
      image: "/logos/office-2024-proplus-ltsc.png",
      recommended: false,
      description:
        "Windows 11 Professional — Check your PC and edition before activating Windows 11 Pro.",
      title: "Windows 11 Professional · Windows",
    },
  },
  {
    kind: "products",
    id: "office-2019-pro-plus",
    data: {
      name: "Office 2019 Pro Plus",
      category: "digital",
      image: "/logos/office-2024-proplus-ltsc.png",
      recommended: false,
      description:
        "Office 2019 Pro Plus — Check legacy device compatibility and activation terms.",
      title: "Office 2019 Pro Plus · Microsoft",
    },
  },
  {
    kind: "products",
    id: "netflix-premium-4k-ultra",
    data: {
      name: "Netflix Premium 4K Ultra",
      category: "digital",
      image: "/logos/netflix-premium-4k-ultra.png",
      recommended: false,
      description:
        "Netflix Premium 4K Ultra — Select your viewing period. 4K playback depends on the title, screen and connection.",
      title: "Netflix Premium 4K Ultra · Netflix",
    },
  },
  {
    kind: "products",
    id: "expressvpn",
    data: {
      name: "ExpressVPN",
      category: "digital",
      image: "/logos/expressvpn.png",
      recommended: false,
      description:
        "ExpressVPN — Confirm plan length and device coverage for your VPN.",
      title: "ExpressVPN · ExpressVPN",
    },
  },
  {
    kind: "products",
    id: "spotify-premium",
    data: {
      name: "Spotify Premium",
      category: "digital",
      image: "/logos/spotify-premium.png",
      recommended: false,
      description:
        "Spotify Premium — Choose your plan duration for music streaming.",
      title: "Spotify Premium · Spotify",
    },
  },
  {
    kind: "products",
    id: "chatgpt-5-2-plus",
    data: {
      name: "ChatGPT 5.2 Plus",
      category: "digital",
      image: "/logos/chatgpt-5-2-plus.png",
      recommended: false,
      description:
        "ChatGPT 5.2 Plus — Select the duration and confirm model availability and account eligibility.",
      title: "ChatGPT 5.2 Plus · ChatGPT",
    },
  },
  {
    kind: "products",
    id: "google-ai-plus-gemini",
    data: {
      name: "Google AI Plus Gemini",
      category: "digital",
      image: "/logos/google-ai-plus-gemini.png",
      recommended: false,
      description:
        "Google AI Plus Gemini — Check Gemini plan eligibility and features for your region.",
      title: "Google AI Plus Gemini · Google",
    },
  },
  {
    kind: "products",
    id: "youtube-premium",
    data: {
      name: "YouTube Premium",
      category: "digital",
      image: "/logos/youtube-premium.png",
      recommended: false,
      description:
        "YouTube Premium — Choose 30, 90 or 360 days of YouTube Premium.",
      title: "YouTube Premium · YouTube",
    },
  },
  {
    kind: "products",
    id: "adobe-photoshop-2025-pro",
    data: {
      name: "Adobe Photoshop 2025 Pro",
      category: "digital",
      image: "/logos/adobe-creative-cloud.png",
      recommended: false,
      description:
        "Adobe Photoshop 2025 Pro — Retouch photos and edit layered compositions.",
      title: "Adobe Photoshop 2025 Pro · Adobe",
    },
  },
  {
    kind: "products",
    id: "adobe-illustrator-2025-pro",
    data: {
      name: "Adobe Illustrator 2025 Pro",
      category: "digital",
      image: "/logos/adobe-creative-cloud.png",
      recommended: false,
      description:
        "Adobe Illustrator 2025 Pro — Create vector illustrations and scalable graphics.",
      title: "Adobe Illustrator 2025 Pro · Adobe",
    },
  },
  {
    kind: "products",
    id: "adobe-creative-cloud",
    data: {
      name: "Adobe Creative Cloud",
      category: "digital",
      image: "/logos/adobe-creative-cloud.png",
      recommended: false,
      description:
        "Adobe Creative Cloud — Confirm included creative applications and access terms for one month.",
      title: "Adobe Creative Cloud · Adobe",
    },
  },
  {
    kind: "products",
    id: "capcut-pro",
    data: {
      name: "CapCut Pro",
      category: "digital",
      image: "/logos/capcut-pro.png",
      recommended: false,
      description:
        "CapCut Pro — Edit video with premium creative tools for one month.",
      title: "CapCut Pro · CapCut",
    },
  },
  {
    kind: "products",
    id: "apple-tv-plus",
    data: {
      name: "Apple TV+",
      category: "digital",
      image: "/logos/apple-tv-plus.png",
      recommended: false,
      description:
        "Apple TV+ — Confirm eligibility for the two-month redemption code.",
      title: "Apple TV+ · Apple",
    },
  },
  {
    kind: "products",
    id: "iptv-subscription",
    data: {
      name: "IPTV Subscription",
      category: "digital",
      image: "",
      recommended: false,
      description:
        "IPTV Subscription — Check licensed channel availability, service area and compatible devices.",
      title: "IPTV Subscription · IPTV",
    },
  },
  {
    kind: "variants",
    id: "crimson-desert-enhanced-r32",
    data: {
      product: "crimson-desert-enhanced",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 10,
    },
  },
  {
    kind: "variants",
    id: "phantom-blade-zero-digital-deluxe-edition-r33",
    data: {
      product: "phantom-blade-zero-digital-deluxe-edition",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 10,
    },
  },
  {
    kind: "variants",
    id: "marvel-s-wolverine-deluxe-r34",
    data: {
      product: "marvel-s-wolverine-deluxe",
      platform: "PS5",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 12,
    },
  },
  {
    kind: "variants",
    id: "god-of-war-ragnarok-digital-deluxe-r35",
    data: {
      product: "god-of-war-ragnarok-digital-deluxe",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 6,
    },
  },
  {
    kind: "variants",
    id: "ghost-of-tsushima-r36",
    data: {
      product: "ghost-of-tsushima",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "phantom-blade-zero-plus-ghost-of-tsushima-plus-sekiro-shadows-pack-r37",
    data: {
      product:
        "phantom-blade-zero-plus-ghost-of-tsushima-plus-sekiro-shadows-pack",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 10,
    },
  },
  {
    kind: "variants",
    id: "ghost-of-yotei-deluxe-edition-r38",
    data: {
      product: "ghost-of-yotei-deluxe-edition",
      platform: "PS5",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 16,
    },
  },
  {
    kind: "variants",
    id: "marvel-s-spider-man-2-deluxe-r39",
    data: {
      product: "marvel-s-spider-man-2-deluxe",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "marvel-s-spider-man-remastered-r40",
    data: {
      product: "marvel-s-spider-man-remastered",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "mortal-shell-ii-devout-edition-r41",
    data: {
      product: "mortal-shell-ii-devout-edition",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "black-myth-wukong-deluxe-edition-r42",
    data: {
      product: "black-myth-wukong-deluxe-edition",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "red-dead-redemption-2-r43",
    data: {
      product: "red-dead-redemption-2",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "resident-evil-requiem-deluxe-r44",
    data: {
      product: "resident-evil-requiem-deluxe",
      platform: "Steam PC",
      type: "Offline",
      terms: "Offline account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "xbox-game-pass-ultimate-r16",
    data: {
      product: "xbox-game-pass-ultimate",
      platform: "Xbox",
      type: "Account",
      terms: "Account",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 15,
    },
  },
  {
    kind: "variants",
    id: "windows-10-11-pro-home-r2",
    data: {
      product: "windows-10-11-pro-home",
      platform: "Windows",
      type: "License",
      terms: "Windows 10 | 11 PRO - HOME",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "windows-10-11-pro-home-r15",
    data: {
      product: "windows-10-11-pro-home",
      platform: "Windows",
      type: "License",
      terms: "Windows 10-11 Pro-Home",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 8,
    },
  },
  {
    kind: "variants",
    id: "office-2021-pro-plus-r3",
    data: {
      product: "office-2021-pro-plus",
      platform: "Microsoft",
      type: "License",
      terms: "License",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "office-2024-proplus-ltsc-r4",
    data: {
      product: "office-2024-proplus-ltsc",
      platform: "Microsoft",
      type: "License",
      terms: "License",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "microsoft-office-365-r6",
    data: {
      product: "microsoft-office-365",
      platform: "Microsoft",
      type: "Subscription",
      terms: "Subscription",
      duration: "12 months",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "windows-11-professional-r7",
    data: {
      product: "windows-11-professional",
      platform: "Windows",
      type: "License",
      terms: "License",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 10,
    },
  },
  {
    kind: "variants",
    id: "office-2019-pro-plus-r8",
    data: {
      product: "office-2019-pro-plus",
      platform: "Microsoft",
      type: "License",
      terms: "License",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "netflix-premium-4k-ultra-r9",
    data: {
      product: "netflix-premium-4k-ultra",
      platform: "Netflix",
      type: "Subscription",
      terms: "Subscription",
      duration: "30 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 11,
    },
  },
  {
    kind: "variants",
    id: "netflix-premium-4k-ultra-r10",
    data: {
      product: "netflix-premium-4k-ultra",
      platform: "Netflix",
      type: "Subscription",
      terms: "Subscription",
      duration: "60 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 17,
    },
  },
  {
    kind: "variants",
    id: "netflix-premium-4k-ultra-r11",
    data: {
      product: "netflix-premium-4k-ultra",
      platform: "Netflix",
      type: "Subscription",
      terms: "Subscription",
      duration: "90 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 26,
    },
  },
  {
    kind: "variants",
    id: "netflix-premium-4k-ultra-r12",
    data: {
      product: "netflix-premium-4k-ultra",
      platform: "Netflix",
      type: "Subscription",
      terms: "Subscription",
      duration: "180 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 50,
    },
  },
  {
    kind: "variants",
    id: "netflix-premium-4k-ultra-r13",
    data: {
      product: "netflix-premium-4k-ultra",
      platform: "Netflix",
      type: "Subscription",
      terms: "Subscription",
      duration: "360 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 70,
    },
  },
  {
    kind: "variants",
    id: "expressvpn-r14",
    data: {
      product: "expressvpn",
      platform: "ExpressVPN",
      type: "Subscription",
      terms: "Subscription",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 15,
    },
  },
  {
    kind: "variants",
    id: "spotify-premium-r17",
    data: {
      product: "spotify-premium",
      platform: "Spotify",
      type: "Subscription",
      terms: "Subscription",
      duration: "30 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 7,
    },
  },
  {
    kind: "variants",
    id: "spotify-premium-r18",
    data: {
      product: "spotify-premium",
      platform: "Spotify",
      type: "Subscription",
      terms: "Subscription",
      duration: "3 months",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 10,
    },
  },
  {
    kind: "variants",
    id: "chatgpt-5-2-plus-r19",
    data: {
      product: "chatgpt-5-2-plus",
      platform: "ChatGPT",
      type: "Subscription",
      terms: "Subscription",
      duration: "30 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 9,
    },
  },
  {
    kind: "variants",
    id: "chatgpt-5-2-plus-r20",
    data: {
      product: "chatgpt-5-2-plus",
      platform: "ChatGPT",
      type: "Subscription",
      terms: "Subscription",
      duration: "60 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 11,
    },
  },
  {
    kind: "variants",
    id: "chatgpt-5-2-plus-r21",
    data: {
      product: "chatgpt-5-2-plus",
      platform: "ChatGPT",
      type: "Subscription",
      terms: "Subscription",
      duration: "90 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 16,
    },
  },
  {
    kind: "variants",
    id: "chatgpt-5-2-plus-r22",
    data: {
      product: "chatgpt-5-2-plus",
      platform: "ChatGPT",
      type: "Subscription",
      terms: "Subscription",
      duration: "120 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 22,
    },
  },
  {
    kind: "variants",
    id: "google-ai-plus-gemini-r23",
    data: {
      product: "google-ai-plus-gemini",
      platform: "Google",
      type: "Subscription",
      terms: "Subscription",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 10,
    },
  },
  {
    kind: "variants",
    id: "youtube-premium-r24",
    data: {
      product: "youtube-premium",
      platform: "YouTube",
      type: "Subscription",
      terms: "Subscription",
      duration: "30 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 10,
    },
  },
  {
    kind: "variants",
    id: "youtube-premium-r25",
    data: {
      product: "youtube-premium",
      platform: "YouTube",
      type: "Subscription",
      terms: "Subscription",
      duration: "90 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 20,
    },
  },
  {
    kind: "variants",
    id: "youtube-premium-r26",
    data: {
      product: "youtube-premium",
      platform: "YouTube",
      type: "Subscription",
      terms: "Subscription",
      duration: "360 days",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 55,
    },
  },
  {
    kind: "variants",
    id: "adobe-photoshop-2025-pro-r27",
    data: {
      product: "adobe-photoshop-2025-pro",
      platform: "Adobe",
      type: "Software",
      terms: "Software",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 16,
    },
  },
  {
    kind: "variants",
    id: "adobe-illustrator-2025-pro-r28",
    data: {
      product: "adobe-illustrator-2025-pro",
      platform: "Adobe",
      type: "Software",
      terms: "Software",
      duration: "To confirm",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 17,
    },
  },
  {
    kind: "variants",
    id: "adobe-creative-cloud-r29",
    data: {
      product: "adobe-creative-cloud",
      platform: "Adobe",
      type: "Account",
      terms: "Account",
      duration: "1 month",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 27,
    },
  },
  {
    kind: "variants",
    id: "capcut-pro-r30",
    data: {
      product: "capcut-pro",
      platform: "CapCut",
      type: "Subscription",
      terms: "Subscription",
      duration: "1 month",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 6,
    },
  },
  {
    kind: "variants",
    id: "apple-tv-plus-r31",
    data: {
      product: "apple-tv-plus",
      platform: "Apple",
      type: "Key",
      terms: "Key",
      duration: "2 months",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 5,
    },
  },
  {
    kind: "variants",
    id: "iptv-subscription-r45",
    data: {
      product: "iptv-subscription",
      platform: "IPTV",
      type: "Online",
      terms: "Subscription",
      duration: "1 month",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 10,
    },
  },
  {
    kind: "variants",
    id: "iptv-subscription-r46",
    data: {
      product: "iptv-subscription",
      platform: "IPTV",
      type: "Online",
      terms: "Subscription",
      duration: "3 months",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 22,
    },
  },
  {
    kind: "variants",
    id: "iptv-subscription-r47",
    data: {
      product: "iptv-subscription",
      platform: "IPTV",
      type: "Online",
      terms: "Subscription",
      duration: "6 months",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 45,
    },
  },
  {
    kind: "variants",
    id: "iptv-subscription-r48",
    data: {
      product: "iptv-subscription",
      platform: "IPTV",
      type: "Online",
      terms: "Subscription",
      duration: "12 months",
      region: "To confirm",
      supplier: "",
      activation: "",
      verified: false,
      priceEUR: 0,
      priceUSD: 62,
    },
  },
];
listings.push(
  ...([
    {
      kind: "products",
      id: "ibo-player",
      data: {
        name: "IBO Player",
        category: "digital",
        image: "/logos/ibo-player.jpg",
        recommended: false,
        description:
          "IBO Player media player activation for your device. Choose one year or Lifetime. Channels and playlists are not included.",
        title: "IBO Player activation · Annual or Lifetime",
      },
    },
    {
      kind: "variants",
      id: "ibo-player-annual",
      data: {
        product: "ibo-player",
        platform: "IBO Player",
        type: "App activation",
        terms: "Player only • No channels included",
        duration: "1 year",
        region: "To confirm",
        supplier: "",
        activation: "",
        verified: false,
        priceEUR: 0,
        priceUSD: 7,
      },
    },
    {
      kind: "variants",
      id: "ibo-player-lifetime",
      data: {
        product: "ibo-player",
        platform: "IBO Player",
        type: "App activation",
        terms: "Player only • No channels included",
        duration: "Lifetime",
        region: "To confirm",
        supplier: "",
        activation: "",
        verified: false,
        priceEUR: 0,
        priceUSD: 21,
      },
    },
    {
      kind: "products",
      id: "hotplayer",
      data: {
        name: "HotPlayer",
        category: "digital",
        image: "/logos/hotplayer.png",
        recommended: false,
        description:
          "HotPlayer media player activation for your device. Choose one year or Lifetime. Channels and playlists are not included.",
        title: "HotPlayer activation · Annual or Lifetime",
      },
    },
    {
      kind: "variants",
      id: "hotplayer-annual",
      data: {
        product: "hotplayer",
        platform: "HotPlayer",
        type: "App activation",
        terms: "Player only • No channels included",
        duration: "1 year",
        region: "To confirm",
        supplier: "",
        activation: "",
        verified: false,
        priceEUR: 0,
        priceUSD: 7,
      },
    },
    {
      kind: "variants",
      id: "hotplayer-lifetime",
      data: {
        product: "hotplayer",
        platform: "HotPlayer",
        type: "App activation",
        terms: "Player only • No channels included",
        duration: "Lifetime",
        region: "To confirm",
        supplier: "",
        activation: "",
        verified: false,
        priceEUR: 0,
        priceUSD: 21,
      },
    },
    {
      kind: "products",
      id: "ibo-pro-player",
      data: {
        name: "IBO Pro Player",
        category: "digital",
        image: "/logos/ibo-pro-player.jpg",
        recommended: false,
        description:
          "IBO Pro Player media player activation for your device. Choose one year or Lifetime. Channels and playlists are not included.",
        title: "IBO Pro Player activation · Annual or Lifetime",
      },
    },
    {
      kind: "variants",
      id: "ibo-pro-player-annual",
      data: {
        product: "ibo-pro-player",
        platform: "IBO Pro Player",
        type: "App activation",
        terms: "Player only • No channels included",
        duration: "1 year",
        region: "To confirm",
        supplier: "",
        activation: "",
        verified: false,
        priceEUR: 0,
        priceUSD: 7,
      },
    },
    {
      kind: "variants",
      id: "ibo-pro-player-lifetime",
      data: {
        product: "ibo-pro-player",
        platform: "IBO Pro Player",
        type: "App activation",
        terms: "Player only • No channels included",
        duration: "Lifetime",
        region: "To confirm",
        supplier: "",
        activation: "",
        verified: false,
        priceEUR: 0,
        priceUSD: 21,
      },
    },
    {
      kind: "products",
      id: "bob-player",
      data: {
        name: "Bob Player",
        category: "digital",
        image: "/logos/bob-player.png",
        recommended: false,
        description:
          "Bob Player media player activation for your device. Choose one year or Lifetime. Channels and playlists are not included.",
        title: "Bob Player activation · Annual or Lifetime",
      },
    },
    {
      kind: "variants",
      id: "bob-player-annual",
      data: {
        product: "bob-player",
        platform: "Bob Player",
        type: "App activation",
        terms: "Player only • No channels included",
        duration: "1 year",
        region: "To confirm",
        supplier: "",
        activation: "",
        verified: false,
        priceEUR: 0,
        priceUSD: 7,
      },
    },
    {
      kind: "variants",
      id: "bob-player-lifetime",
      data: {
        product: "bob-player",
        platform: "Bob Player",
        type: "App activation",
        terms: "Player only • No channels included",
        duration: "Lifetime",
        region: "To confirm",
        supplier: "",
        activation: "",
        verified: false,
        priceEUR: 0,
        priceUSD: 21,
      },
    },
  ] as Row[]),
);
seed.push(
  ...sections.map((section, i) => ({
    kind: "categories",
    id: i ? "digital" : "gaming",
    data: { name: section, section },
  })),
  ...listings,
);
const order = listings.filter((x) => x.kind === "products").map((x) => x.id);
export function project(rows: Row[]) {
  const all = (k: string) =>
    rows
      .filter((r) => r.kind === k)
      .map(({ id, data }): any => ({ ...data, id }));
  const settings = all("settings")[0];
  const index = (k: string) => new Map(all(k).map((v) => [v.id, v]));
  const cats = index("categories"),
    sup = index("suppliers"),
    inv = index("inventory"),
    promo = index("promotions");
  const groups = new Map<string, any[]>();
  for (const variant of all("variants")) {
    if (variant.suspended || !(variant.priceUSD > 0)) continue;
    const prices: any = {};
    for (const currency of ["EUR", "USD"]) {
      const v = { ...variant, price: variant["price" + currency] };
      const ok =
        v.verified &&
        sup.get(v.supplier)?.authorized &&
        v.activation &&
        v.price > 0 &&
        ![v.platform, v.region, v.duration].includes("To confirm");
      const raw = promo.get(v.id),
        deal = { ...raw, price: raw?.["price" + currency] },
        offer = !!(
          ok &&
          deal?.verified &&
          deal.price > 0 &&
          deal.price < v.price &&
          Date.parse(deal.ends) > Date.now()
        );
      const offline = v.type === "Offline";
      const blocked =
        offline &&
        !(
          ok &&
          sup.get(v.supplier)?.sharedAccessPermission?.trim() &&
          inv.get(v.id)?.available
        );
      prices[currency] = {
        id: v.id,
        type: v.type,
        terms: v.terms || "",
        blocked,
        duration: v.duration,
        platform: v.platform,
        region: v.region,
        price: offer && !blocked ? deal.price : v.price,
        offer,
        available: !!(!blocked && ok && inv.get(v.id)?.available),
        activation: ok && !blocked ? v.activation : "",
      };
    }
    const a = groups.get(variant.product) || [];
    a.push({ ...prices.USD, prices });
    groups.set(variant.product, a);
  }
  const products = all("products")
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
    .map((p) => ({
      ...p,
      section: cats.get(p.category)?.section,
      group: cats.get(p.category)?.name,
      options: (groups.get(p.id) || []).sort(
        (a, b) => Number(a.type === "Offline") - Number(b.type === "Offline"),
      ),
    }))
    .filter((p) => p.section && p.options.length);
  return { products, pages: all("pages"), settings };
}
