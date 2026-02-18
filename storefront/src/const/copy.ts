export type StorefrontLocale = string

const EN = {
  home: {
    seo: {
      title: "Home",
      description:
        "Welcome to ClickFynd! Discover pre-loved gems from great brands — fast shipping, secure checkout and great deals.",
    },
    hero: {
      heading: "Snag your style in a flash",
      paragraph:
        "Buy, sell, and discover pre-loved gems from the trendiest brands.",
      buttons: {
        buy: "Buy now",
        sell: "Sell now",
      },
    },
    sections: {
      trending: "Populärt just nu",
      categories: "HANDLA EFTER KATEGORI",
    },
    trustStrip: {
      items: [
        { title: "Secure payments", subtitle: "Pay safely with trusted providers" },
        { title: "Fast delivery", subtitle: "Quick shipping on most items" },
        { title: "Easy returns", subtitle: "Simple returns & support" },
      ],
    },
  },
} as const

const SV = {
  home: {
    seo: {
      title: "Start",
      description:
        "Välkommen till ClickFynd! Fynda second hand från grymma varumärken — snabb leverans, trygg betalning och riktigt bra priser.",
    },
    hero: {
      heading: "Fynda din stil på ett klick",
      paragraph:
        "Köp, sälj och upptäck second hand-favoriter från varumärken du gillar.",
      buttons: {
        buy: "Shoppa",
        sell: "Sälj",
      },
    },
    sections: {
      trending: "Populärt just nu",
      categories: "HANDLA EFTER KATEGORI",
    },
    trustStrip: {
      items: [
        { title: "Trygga betalningar", subtitle: "Säkra betalsätt" },
        { title: "Snabb leverans", subtitle: "Leverans till ombud" },
        { title: "Smidiga returer", subtitle: "Enkelt & snabbt" },
      ],
    },
  },
} as const

export function getCopy(locale: StorefrontLocale) {
  const normalized = (locale || "").toLowerCase()

  if (normalized === "se" || normalized === "sv") {
    return SV
  }

  return EN
}
