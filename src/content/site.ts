import type { Site } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  ⭐ THE RE-SKIN FILE ⭐
 *  This is one of only TWO files you edit to turn this template into a new
 *  client demo:
 *    1. this file  — all brand + copy (Finnish + English)
 *    2. globals.css — the theme colour variables (:root block)
 *
 *  Rules:
 *  - Every user-facing string is a { fi, en } pair.
 *  - Add/remove array items freely (services, process, etc.) — the layout adapts.
 *  - `icon` fields use lucide-react icon names; valid names are listed in the
 *    ICONS map in src/components/icon.tsx (add more there if needed).
 *  - Set pricing.enabled to false to hide the whole pricing section.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const site: Site = {
  brand: {
    name: "Aurora",
    logoText: "Aurora",
    tagline: {
      fi: "Digitaalisia palveluita, jotka kasvattavat liiketoimintaasi.",
      en: "Digital services that grow your business.",
    },
  },

  nav: {
    links: [
      { label: { fi: "Palvelut", en: "Services" }, href: "#services" },
      { label: { fi: "Prosessi", en: "Process" }, href: "#process" },
      { label: { fi: "Miksi me", en: "Why us" }, href: "#why" },
      { label: { fi: "Asiakkaat", en: "Clients" }, href: "#testimonials" },
      { label: { fi: "UKK", en: "FAQ" }, href: "#faq" },
    ],
    cta: { label: { fi: "Ota yhteyttä", en: "Get in touch" }, href: "#contact" },
  },

  hero: {
    eyebrow: {
      fi: "Digitoimisto Helsingistä",
      en: "A digital studio from Helsinki",
    },
    headline: {
      fi: "Rakennamme brändejä jotka jäävät mieleen.",
      en: "We build brands that people remember.",
    },
    subhead: {
      fi: "Strategiaa, suunnittelua ja teknologiaa — yhdestä tiimistä. Autamme kasvuyrityksiä erottumaan ja kasvamaan verkossa.",
      en: "Strategy, design and technology — from one team. We help growth companies stand out and scale online.",
    },
    primaryCta: { label: { fi: "Aloita projekti", en: "Start a project" }, href: "#contact" },
    secondaryCta: { label: { fi: "Katso palvelut", en: "See services" }, href: "#services" },
  },

  trustStats: [
    { value: { fi: "+120", en: "+120" }, label: { fi: "projektia toimitettu", en: "projects delivered" } },
    { value: { fi: "12 v", en: "12 yrs" }, label: { fi: "kokemusta", en: "of experience" } },
    { value: { fi: "98 %", en: "98%" }, label: { fi: "asiakastyytyväisyys", en: "client satisfaction" } },
    { value: { fi: "+45", en: "+45" }, label: { fi: "asiantuntijaa", en: "specialists" } },
    { value: { fi: "8", en: "8" }, label: { fi: "maata", en: "countries" } },
    { value: { fi: "+30", en: "+30" }, label: { fi: "palkintoa", en: "awards won" } },
  ],

  services: {
    header: {
      eyebrow: { fi: "Palvelut", en: "Services" },
      heading: { fi: "Kaikki mitä kasvu vaatii.", en: "Everything your growth needs." },
      subheading: {
        fi: "Kokonaisvaltaista osaamista strategiasta toteutukseen — ilman välikäsiä.",
        en: "End-to-end expertise from strategy to execution — no middlemen.",
      },
    },
    items: [
      {
        icon: "Compass",
        title: { fi: "Brändistrategia", en: "Brand strategy" },
        description: {
          fi: "Kirkastamme tarinasi, asemointisi ja äänensävysi, jotta erotut kilpailussa.",
          en: "We sharpen your story, positioning and tone of voice so you stand apart.",
        },
      },
      {
        icon: "PenTool",
        title: { fi: "Suunnittelu & UX", en: "Design & UX" },
        description: {
          fi: "Käyttöliittymät ja brändi-ilmeet, jotka näyttävät upeilta ja konvertoivat.",
          en: "Interfaces and identities that look stunning and actually convert.",
        },
      },
      {
        icon: "Code2",
        title: { fi: "Web-kehitys", en: "Web development" },
        description: {
          fi: "Nopeita, skaalautuvia sivustoja ja sovelluksia moderneilla teknologioilla.",
          en: "Fast, scalable sites and apps built on modern technology.",
        },
      },
      {
        icon: "LineChart",
        title: { fi: "Kasvumarkkinointi", en: "Growth marketing" },
        description: {
          fi: "Dataohjattua markkinointia, joka tuo mitattavaa kasvua kuukausi toisensa jälkeen.",
          en: "Data-driven marketing that delivers measurable growth month over month.",
        },
      },
      {
        icon: "Sparkles",
        title: { fi: "Sisältö & motion", en: "Content & motion" },
        description: {
          fi: "Tarinankerrontaa, kuvaa ja liikettä, joka saa yleisösi pysähtymään.",
          en: "Storytelling, visuals and motion that make your audience stop scrolling.",
        },
      },
      {
        icon: "ShieldCheck",
        title: { fi: "Ylläpito & tuki", en: "Support & care" },
        description: {
          fi: "Jatkuvaa kehitystä ja huolenpitoa, jotta tuloksesi paranevat ajan myötä.",
          en: "Continuous improvement and care so your results keep compounding.",
        },
      },
    ],
  },

  process: {
    header: {
      eyebrow: { fi: "Prosessi", en: "Process" },
      heading: { fi: "Selkeä polku ideasta tuloksiin.", en: "A clear path from idea to impact." },
      subheading: {
        fi: "Läpinäkyvä prosessi, jossa tiedät aina missä mennään.",
        en: "A transparent process where you always know where things stand.",
      },
    },
    steps: [
      {
        step: "01",
        title: { fi: "Kartoitus", en: "Discovery" },
        description: {
          fi: "Sukellamme liiketoimintaasi, tavoitteisiisi ja asiakkaisiisi. Määrittelemme onnistumisen mittarit.",
          en: "We dive into your business, goals and customers, and define what success looks like.",
        },
      },
      {
        step: "02",
        title: { fi: "Strategia", en: "Strategy" },
        description: {
          fi: "Rakennamme selkeän suunnitelman ja tiekartan, joka ohjaa kaikkia päätöksiä.",
          en: "We craft a sharp plan and roadmap that guides every decision ahead.",
        },
      },
      {
        step: "03",
        title: { fi: "Toteutus", en: "Build" },
        description: {
          fi: "Suunnittelemme ja kehitämme tiiviissä sykleissä — näet edistymisen joka viikko.",
          en: "We design and build in tight cycles — you see progress every single week.",
        },
      },
      {
        step: "04",
        title: { fi: "Kasvu", en: "Grow" },
        description: {
          fi: "Julkaisemme, mittaamme ja optimoimme jatkuvasti parempien tulosten saavuttamiseksi.",
          en: "We launch, measure and keep optimising to push results even further.",
        },
      },
    ],
  },

  whyUs: {
    header: {
      eyebrow: { fi: "Miksi me", en: "Why us" },
      heading: { fi: "Kumppani, ei alihankkija.", en: "A partner, not a vendor." },
      subheading: {
        fi: "Toimimme kuin osa omaa tiimiäsi — sitoutuneesti ja tuloksista välittäen.",
        en: "We work like an extension of your team — invested and outcome-obsessed.",
      },
    },
    cards: [
      {
        icon: "Users",
        title: { fi: "Yksi tiimi, ei siiloja", en: "One team, no silos" },
        description: {
          fi: "Strategit, suunnittelijat ja kehittäjät istuvat samassa pöydässä alusta loppuun. Ei käännöshäviöitä, ei syyttelyä.",
          en: "Strategists, designers and engineers sit at the same table start to finish. No handoff loss, no finger-pointing.",
        },
      },
      {
        icon: "Gauge",
        title: { fi: "Nopeus on ominaisuus", en: "Speed is a feature" },
        description: {
          fi: "Toimitamme viikkojen, emme kuukausien sykleissä. Pääset markkinoille ennen kilpailijoitasi.",
          en: "We ship in weeks, not months. You reach the market before your competitors do.",
        },
      },
      {
        icon: "Target",
        title: { fi: "Tuloksia, ei tuotoksia", en: "Outcomes, not output" },
        description: {
          fi: "Emme mittaa onnistumista pikseleillä vaan liiketoimintatuloksilla, joista sovimme yhdessä.",
          en: "We measure success in business results we agree on together, not in pixels shipped.",
        },
      },
      {
        icon: "HeartHandshake",
        title: { fi: "Pitkät suhteet", en: "Relationships that last" },
        description: {
          fi: "Suurin osa asiakkaistamme on ollut kanssamme yli kolme vuotta. Kumppanuus on tärkein KPI:mme.",
          en: "Most of our clients have stayed with us for over three years. Partnership is our most important KPI.",
        },
      },
    ],
  },

  testimonials: {
    header: {
      eyebrow: { fi: "Asiakkaat", en: "Clients" },
      heading: { fi: "Sanat puhukoot puolestamme.", en: "Let the work speak for itself." },
      subheading: {
        fi: "Mitä kasvuyritysten johtajat sanovat yhteistyöstä kanssamme.",
        en: "What leaders of growth companies say about working with us.",
      },
    },
    items: [
      {
        quote: {
          fi: "Aurora muutti tapamme ajatella brändiä. Konversiomme tuplaantui kuudessa kuukaudessa.",
          en: "Aurora changed the way we think about our brand. Our conversion doubled in six months.",
        },
        author: "Sofia Lehtinen",
        role: { fi: "Toimitusjohtaja, Nordia", en: "CEO, Nordia" },
      },
      {
        quote: {
          fi: "Harvinaisen sujuva tiimi. He ymmärsivät liiketoimintamme nopeammin kuin uskoin mahdolliseksi.",
          en: "A remarkably smooth team. They understood our business faster than I thought possible.",
        },
        author: "Markus Virtanen",
        role: { fi: "Markkinointijohtaja, Velo", en: "CMO, Velo" },
      },
      {
        quote: {
          fi: "Paras kumppani jonka kanssa olen työskennellyt. Suosittelen varauksetta.",
          en: "The best partner I've worked with. I recommend them without reservation.",
        },
        author: "Elina Korhonen",
        role: { fi: "Perustaja, Kaiku", en: "Founder, Kaiku" },
      },
      {
        quote: {
          fi: "He eivät vain toteuttaneet visiotamme — he tekivät siitä paremman.",
          en: "They didn't just execute our vision — they made it better.",
        },
        author: "Tomas Niemi",
        role: { fi: "Tuotejohtaja, Hila", en: "Head of Product, Hila" },
      },
    ],
  },

  pricing: {
    enabled: true,
    eyebrow: { fi: "Hinnoittelu", en: "Pricing" },
    heading: { fi: "Selkeät paketit, ei yllätyksiä.", en: "Clear packages, no surprises." },
    subheading: {
      fi: "Valitse lähtökohta — räätälöimme aina tarpeisiisi sopivaksi.",
      en: "Pick a starting point — we always tailor it to your needs.",
    },
    tiers: [
      {
        name: { fi: "Startti", en: "Starter" },
        price: { fi: "5 000 €", en: "€5,000" },
        period: { fi: "/ projekti", en: "/ project" },
        description: {
          fi: "Nopea startti uudelle brändille tai sivustolle.",
          en: "A fast start for a new brand or website.",
        },
        features: [
          { fi: "Brändin perusilme", en: "Core brand identity" },
          { fi: "Yksisivuinen sivusto", en: "One-page website" },
          { fi: "2 viikon toimitus", en: "2-week delivery" },
          { fi: "Sähköpostituki", en: "Email support" },
        ],
        cta: { label: { fi: "Aloita", en: "Get started" }, href: "#contact" },
      },
      {
        name: { fi: "Kasvu", en: "Growth" },
        price: { fi: "15 000 €", en: "€15,000" },
        period: { fi: "/ projekti", en: "/ project" },
        description: {
          fi: "Täysi paketti kasvuhakuiselle yritykselle.",
          en: "The full package for a growth-minded company.",
        },
        features: [
          { fi: "Kaikki Startti-paketista", en: "Everything in Starter" },
          { fi: "Monisivuinen sivusto", en: "Multi-page website" },
          { fi: "Markkinointistrategia", en: "Marketing strategy" },
          { fi: "Jatkuva optimointi", en: "Ongoing optimisation" },
          { fi: "Oma yhteyshenkilö", en: "Dedicated contact" },
        ],
        cta: { label: { fi: "Valitse Kasvu", en: "Choose Growth" }, href: "#contact" },
        featured: true,
      },
      {
        name: { fi: "Skaala", en: "Scale" },
        price: { fi: "Räätälöity", en: "Custom" },
        period: { fi: "", en: "" },
        description: {
          fi: "Pitkäjänteinen kumppanuus vaativiin tarpeisiin.",
          en: "A long-term partnership for demanding needs.",
        },
        features: [
          { fi: "Kaikki Kasvu-paketista", en: "Everything in Growth" },
          { fi: "Oma tiimi käytössäsi", en: "A dedicated team" },
          { fi: "Kuukausittainen kehitys", en: "Monthly development" },
          { fi: "Prioriteettituki 24/7", en: "Priority 24/7 support" },
        ],
        cta: { label: { fi: "Keskustellaan", en: "Let's talk" }, href: "#contact" },
      },
    ],
  },

  faq: {
    header: {
      eyebrow: { fi: "UKK", en: "FAQ" },
      heading: { fi: "Usein kysyttyä.", en: "Frequently asked." },
      subheading: {
        fi: "Etkö löydä vastausta? Ota yhteyttä, vastaamme mielellämme.",
        en: "Can't find an answer? Reach out — we're happy to help.",
      },
    },
    items: [
      {
        question: { fi: "Kuinka kauan projekti kestää?", en: "How long does a project take?" },
        answer: {
          fi: "Tyypillinen projekti kestää 2–8 viikkoa laajuudesta riippuen. Sovimme aikataulun aina yhdessä kartoituksen jälkeen.",
          en: "A typical project takes 2–8 weeks depending on scope. We always agree on a timeline together after discovery.",
        },
      },
      {
        question: { fi: "Mitä yhteistyö maksaa?", en: "What does it cost to work together?" },
        answer: {
          fi: "Projektit alkavat 5 000 €:sta. Annamme aina kiinteän tarjouksen ennen aloitusta — ei piilokuluja.",
          en: "Projects start from €5,000. We always give a fixed quote before we begin — no hidden costs.",
        },
      },
      {
        question: { fi: "Työskentelettekö etänä?", en: "Do you work remotely?" },
        answer: {
          fi: "Kyllä. Tiimimme toimii ympäri Eurooppaa ja teemme yhteistyötä asiakkaiden kanssa maailmanlaajuisesti.",
          en: "Yes. Our team works across Europe and we collaborate with clients worldwide.",
        },
      },
      {
        question: { fi: "Mitä tapahtuu julkaisun jälkeen?", en: "What happens after launch?" },
        answer: {
          fi: "Tarjoamme jatkuvaa ylläpitoa ja kehitystä. Suurin osa asiakkaistamme jatkaa kanssamme julkaisun jälkeen.",
          en: "We offer ongoing care and development. Most of our clients continue with us long after launch.",
        },
      },
      {
        question: { fi: "Omistanko työn tulokset?", en: "Do I own the final work?" },
        answer: {
          fi: "Ehdottomasti. Saat täydet oikeudet kaikkeen luomaamme materiaaliin projektin päätyttyä.",
          en: "Absolutely. You receive full rights to everything we create once the project is complete.",
        },
      },
    ],
  },

  ctaBand: {
    heading: { fi: "Valmis kasvattamaan liiketoimintaasi?", en: "Ready to grow your business?" },
    subheading: {
      fi: "Varaa maksuton 30 minuutin keskustelu — katsotaan miten voimme auttaa.",
      en: "Book a free 30-minute call — let's see how we can help.",
    },
    cta: { label: { fi: "Varaa keskustelu", en: "Book a call" }, href: "#contact" },
  },

  contact: {
    eyebrow: { fi: "Yhteystiedot", en: "Contact" },
    heading: { fi: "Aloitetaan yhdessä.", en: "Let's start together." },
    subheading: {
      fi: "Kerro projektistasi, niin palaamme yhden arkipäivän kuluessa.",
      en: "Tell us about your project and we'll get back within one business day.",
    },
    email: "hello@aurora.demo",
    phone: "+358 40 123 4567",
    address: { fi: "Aleksanterinkatu 1, 00100 Helsinki", en: "Aleksanterinkatu 1, 00100 Helsinki" },
    form: {
      name: { fi: "Nimi", en: "Name" },
      email: { fi: "Sähköposti", en: "Email" },
      message: { fi: "Kerro projektistasi", en: "Tell us about your project" },
      submit: { fi: "Lähetä viesti", en: "Send message" },
      note: {
        fi: "Tämä on demolomake, jota ei ole kytketty palvelimeen.",
        en: "This is a demo form and is not connected to a backend.",
      },
    },
  },

  footer: {
    tagline: {
      fi: "Digitaalinen kumppani kasvuyrityksille.",
      en: "The digital partner for growth companies.",
    },
    columns: [
      {
        title: { fi: "Palvelut", en: "Services" },
        links: [
          { label: { fi: "Brändistrategia", en: "Brand strategy" }, href: "#services" },
          { label: { fi: "Suunnittelu", en: "Design" }, href: "#services" },
          { label: { fi: "Web-kehitys", en: "Web development" }, href: "#services" },
          { label: { fi: "Markkinointi", en: "Marketing" }, href: "#services" },
        ],
      },
      {
        title: { fi: "Yritys", en: "Company" },
        links: [
          { label: { fi: "Prosessi", en: "Process" }, href: "#process" },
          { label: { fi: "Miksi me", en: "Why us" }, href: "#why" },
          { label: { fi: "Asiakkaat", en: "Clients" }, href: "#testimonials" },
          { label: { fi: "UKK", en: "FAQ" }, href: "#faq" },
        ],
      },
      {
        title: { fi: "Yhteystiedot", en: "Contact" },
        links: [
          { label: { fi: "Ota yhteyttä", en: "Get in touch" }, href: "#contact" },
          { label: { fi: "hello@aurora.demo", en: "hello@aurora.demo" }, href: "mailto:hello@aurora.demo" },
          { label: { fi: "+358 40 123 4567", en: "+358 40 123 4567" }, href: "tel:+358401234567" },
        ],
      },
    ],
    legal: {
      fi: "© 2026 Aurora. Kaikki oikeudet pidätetään.",
      en: "© 2026 Aurora. All rights reserved.",
    },
  },
};
