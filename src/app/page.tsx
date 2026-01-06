"use client";

import Link from "next/link";
import { useState } from "react";

const content = {
  en: {
    nav: {
      howItWorks: "How It Works",
      safety: "Safety",
      membership: "Membership",
      signIn: "Sign In"
    },
    hero: {
      eyebrow: "Invite-only · Verified · Confidential",
      title: "Private. Verified. Discreet.",
      subtitle: "The members-only platform for verified adults seeking tasteful social companionship for dinners, events, and lifestyle experiences.",
      memberLogin: "Member Login",
      requestInvite: "Request Invitation",
      badge1: "✓ 100% ID Verified",
      badge2: "✓ Escrow Protected",
      badge3: "✓ 24/7 Safety Team"
    },
    liveCard: {
      title: "Live Engagement",
      tonight: "Tonight",
      event: "Private gallery viewing · Milan",
      monitoring: "Safety officer monitoring",
      status: "Discreet Mode Active"
    },
    howItWorks: {
      title: "How It Works",
      step1Title: "Invitation & Verification",
      step1Desc: "Private onboarding with identity verification and NDA-secured membership.",
      step2Title: "Browse Companions",
      step2Desc: "View tasteful profiles with interests, availability, and approved venues.",
      step3Title: "Book & Connect",
      step3Desc: "Escrow-protected payments with live safety monitoring throughout."
    },
    safety: {
      title: "Safety & Trust",
      feature1Title: "Safety Command",
      feature1Desc: "Dedicated officers monitor engagements and respond to alerts instantly.",
      feature2Title: "Verified Venues",
      feature2Desc: "Only platform-approved locations meeting strict privacy standards.",
      feature3Title: "Encrypted Chat",
      feature3Desc: "End-to-end encryption with optional disappearing messages.",
      feature4Title: "Escrow Payments",
      feature4Desc: "Funds held securely until engagement completion."
    },
    tiers: {
      title: "Membership Tiers",
      obsidian: "Obsidian",
      obsidianDesc: "Evening engagements and concierge access.",
      obsidianF1: "Identity verification",
      obsidianF2: "Escrow payments",
      obsidianF3: "Basic support",
      gilded: "Gilded",
      gildedDesc: "Half-day bookings with priority approvals.",
      gildedF1: "Private venue curation",
      gildedF2: "Safety officer concierge",
      gildedF3: "Encrypted dossiers",
      imperial: "Imperial",
      imperialDesc: "Full-day itineraries with dedicated liaison.",
      imperialF1: "Global scheduling",
      imperialF2: "Travel coordination",
      imperialF3: "Legal advisory"
    },
    cta: {
      title: "Confidential membership by invitation only.",
      subtitle: "Begin your discreet onboarding process today.",
      button: "Request an Invitation"
    },
    footer: {
      copyright: "Private Social Companions",
      hotline: "Safety hotline available 24/7 for all active engagements"
    }
  },
  am: {
    nav: {
      howItWorks: "እንዴት እንደሚሰራ",
      safety: "ደህንነት",
      membership: "አባልነት",
      signIn: "ግባ"
    },
    hero: {
      eyebrow: "በግብዣ ብቻ · የተረጋገጠ · ሚስጥራዊ",
      title: "ግላዊ። \u00A0\u00A0 የተረጋገጠ። \u00A0 ጥንቃቄ የተሞላበት።",
      subtitle: "ለእራት፣ ለዝግጅቶች እና ለአኗኗር ልምዶች ጥሩ ማህበራዊ ጓደኝነት ለሚፈልጉ የተረጋገጡ አዋቂዎች የአባላት ብቻ መድረክ።",
      memberLogin: "የአባል መግቢያ",
      requestInvite: "ግብዣ ጠይቅ",
      badge1: "✓ 100% መታወቂያ የተረጋገጠ",
      badge2: "✓ በኤስክሮ የተጠበቀ",
      badge3: "✓ 24/7 የደህንነት ቡድን"
    },
    liveCard: {
      title: "በቀጥታ ተሳትፎ",
      tonight: "ዛሬ ማታ",
      event: "የግል ጋለሪ እይታ · ሚላን",
      monitoring: "የደህንነት መኮንን ክትትል",
      status: "ጥንቃቄ ሁነታ ንቁ"
    },
    howItWorks: {
      title: "እንዴት እንደሚሰራ",
      step1Title: "ግብዣ እና ማረጋገጫ",
      step1Desc: "በማንነት ማረጋገጫ እና በNDA የተጠበቀ አባልነት የግል ማስተዋወቅ።",
      step2Title: "ጓደኞችን ያስሱ",
      step2Desc: "ፍላጎቶች፣ ተገኝነት እና የጸደቁ ቦታዎች ያላቸውን ጥሩ መገለጫዎች ይመልከቱ።",
      step3Title: "ያስይዙ እና ይገናኙ",
      step3Desc: "በኤስክሮ የተጠበቁ ክፍያዎች በቀጥታ የደህንነት ክትትል።"
    },
    safety: {
      title: "ደህንነት እና እምነት",
      feature1Title: "የደህንነት ትዕዛዝ",
      feature1Desc: "የተወሰኑ መኮንኖች ተሳትፎዎችን ይከታተላሉ እና ለማንቂያዎች ወዲያውኑ ምላሽ ይሰጣሉ።",
      feature2Title: "የተረጋገጡ ቦታዎች",
      feature2Desc: "ጥብቅ የግላዊነት ደረጃዎችን የሚያሟሉ በመድረክ የጸደቁ ቦታዎች ብቻ።",
      feature3Title: "የተመሰጠረ ውይይት",
      feature3Desc: "ከጫፍ እስከ ጫፍ ምስጠራ ከአማራጭ የሚጠፉ መልዕክቶች ጋር።",
      feature4Title: "የኤስክሮ ክፍያዎች",
      feature4Desc: "ገንዘቦች እስከ ተሳትፎ ማጠናቀቂያ ድረስ በአስተማማኝ ሁኔታ ይያዛሉ።"
    },
    tiers: {
      title: "የአባልነት ደረጃዎች",
      obsidian: "ኦብሲዲያን",
      obsidianDesc: "የምሽት ተሳትፎዎች እና የኮንሲየርጅ መዳረሻ።",
      obsidianF1: "የማንነት ማረጋገጫ",
      obsidianF2: "የኤስክሮ ክፍያዎች",
      obsidianF3: "መሰረታዊ ድጋፍ",
      gilded: "ጊልድድ",
      gildedDesc: "የግማሽ ቀን ቦታ ማስያዝ ከቅድሚያ ማጽደቅ ጋር።",
      gildedF1: "የግል ቦታ ማዘጋጀት",
      gildedF2: "የደህንነት መኮንን ኮንሲየርጅ",
      gildedF3: "የተመሰጠሩ ዶሴዎች",
      imperial: "ኢምፔሪያል",
      imperialDesc: "ሙሉ ቀን የጉዞ መርሃ ግብሮች ከተወሰነ አገናኝ ጋር።",
      imperialF1: "ዓለም አቀፍ መርሃ ግብር",
      imperialF2: "የጉዞ ማስተባበር",
      imperialF3: "የህግ አማካሪ"
    },
    cta: {
      title: "ሚስጥራዊ አባልነት በግብዣ ብቻ።",
      subtitle: "ዛሬ ጥንቃቄ የተሞላበት የማስተዋወቅ ሂደትዎን ይጀምሩ።",
      button: "ግብዣ ጠይቅ"
    },
    footer: {
      copyright: "የግል ማህበራዊ ጓደኞች",
      hotline: "የደህንነት የስልክ መስመር ለሁሉም ንቁ ተሳትፎዎች 24/7 ይገኛል"
    }
  }
};

export default function Home() {
  const [lang, setLang] = useState<"en" | "am">("en");
  const t = content[lang];

  const toggleLanguage = () => {
    setLang(lang === "en" ? "am" : "en");
  };
  return (
    <div className="landing">
      <div className="grain" />
      
      <header className="nav">
        <div className="logo">Shark Tank</div>
        <nav>
          <a href="#how">{t.nav.howItWorks}</a>
          <a href="#safety">{t.nav.safety}</a>
          <a href="#tiers">{t.nav.membership}</a>
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <button 
            className="btn-ghost" 
            style={{ padding: "0.5rem 0.75rem", fontSize: "0.85rem" }}
            onClick={toggleLanguage}
            title={lang === "en" ? "Switch to Amharic" : "Switch to English"}
          >
            {lang === "en" ? "🇪🇹 አማ" : "🇺🇸 EN"}
          </button>
          <Link href="/login" className="btn-ghost">
            {t.nav.signIn}
          </Link>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className="lede">{t.hero.subtitle}</p>
            <div className="hero-actions">
              <Link href="/login" className="btn-solid">
                {t.hero.memberLogin}
              </Link>
              <Link href="/request-invite" className="btn-ghost">
                {t.hero.requestInvite}
              </Link>
            </div>
            <div className="trust-badges">
              <span>{t.hero.badge1}</span>
              <span>{t.hero.badge2}</span>
              <span>{t.hero.badge3}</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card">
              <div className="card-header">{t.liveCard.title}</div>
              <div className="card-body">
                <p><strong>{t.liveCard.tonight}</strong></p>
                <p>{t.liveCard.event}</p>
                <p className="muted">{t.liveCard.monitoring}</p>
              </div>
              <div className="card-status">
                <span className="status-dot"></span>
                {t.liveCard.status}
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="section">
          <h2>{t.howItWorks.title}</h2>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-num">01</span>
              <h3>{t.howItWorks.step1Title}</h3>
              <p>{t.howItWorks.step1Desc}</p>
            </article>
            <article className="step-card">
              <span className="step-num">02</span>
              <h3>{t.howItWorks.step2Title}</h3>
              <p>{t.howItWorks.step2Desc}</p>
            </article>
            <article className="step-card">
              <span className="step-num">03</span>
              <h3>{t.howItWorks.step3Title}</h3>
              <p>{t.howItWorks.step3Desc}</p>
            </article>
          </div>
        </section>

        <section id="safety" className="section">
          <h2>{t.safety.title}</h2>
          <div className="features-grid">
            <div className="feature">
              <h4>{t.safety.feature1Title}</h4>
              <p>{t.safety.feature1Desc}</p>
            </div>
            <div className="feature">
              <h4>{t.safety.feature2Title}</h4>
              <p>{t.safety.feature2Desc}</p>
            </div>
            <div className="feature">
              <h4>{t.safety.feature3Title}</h4>
              <p>{t.safety.feature3Desc}</p>
            </div>
            <div className="feature">
              <h4>{t.safety.feature4Title}</h4>
              <p>{t.safety.feature4Desc}</p>
            </div>
          </div>
        </section>

        <section id="tiers" className="section">
          <h2>{t.tiers.title}</h2>
          <div className="tiers-grid">
            <article className="tier-card">
              <h3>{t.tiers.obsidian}</h3>
              <p>{t.tiers.obsidianDesc}</p>
              <ul>
                <li>{t.tiers.obsidianF1}</li>
                <li>{t.tiers.obsidianF2}</li>
                <li>{t.tiers.obsidianF3}</li>
              </ul>
            </article>
            <article className="tier-card featured">
              <h3>{t.tiers.gilded}</h3>
              <p>{t.tiers.gildedDesc}</p>
              <ul>
                <li>{t.tiers.gildedF1}</li>
                <li>{t.tiers.gildedF2}</li>
                <li>{t.tiers.gildedF3}</li>
              </ul>
            </article>
            <article className="tier-card">
              <h3>{t.tiers.imperial}</h3>
              <p>{t.tiers.imperialDesc}</p>
              <ul>
                <li>{t.tiers.imperialF1}</li>
                <li>{t.tiers.imperialF2}</li>
                <li>{t.tiers.imperialF3}</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section cta-section">
          <h2>{t.cta.title}</h2>
          <p>{t.cta.subtitle}</p>
          <Link href="/request-invite" className="btn-solid">
            {t.cta.button}
          </Link>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Shark Tank · {t.footer.copyright}</p>
        <p className="muted">{t.footer.hotline}</p>
      </footer>
    </div>
  );
}
