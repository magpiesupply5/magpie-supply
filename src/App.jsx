import { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "react-router-dom";

// Home page. Copy and look follow the 2027 trifold.
// 사진은 /public/site/ 폴더, 갤러리 사진은 /public/gallery/ 폴더 (넣으면 자동 반영).

export const EMAIL = "stevejang@magpiesupply.kr";

// Auto-scan all images from /public/gallery/ (파일명 알파벳순)
const galleryImagesMap = import.meta.glob(
  "/public/gallery/*.{jpg,jpeg,png,JPG,JPEG,PNG}",
  { eager: true, query: "?url", import: "default" }
);
const galleryImages = Object.entries(galleryImagesMap)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url);

// 전시회 안내 (메인 화면 2번째 슬라이드). SHOW.until 이 지나면 자동으로 사라짐.
// 배경은 주최 측 공식 배너: /public/site/cosmoprof-miami-desktop.jpg (2200x500), -mobile.jpg (800x400)
const SHOW = {
  name: "Cosmoprof North America Miami",
  exhibitingAs: "Magpie Supply Korea",
  booth: "235",
  url: "https://cosmoprofnorthamerica.com/miami/", // 배너 누르면 주최 측 공식 홈페이지 (새 창)
  until: "2027-01-29T05:00:00Z", // Jan 28 자정 (마이애미 시간)
};
const showActive = () => Date.now() < new Date(SHOW.until).getTime();

const navItems = [
  { id: "products", label: "Products" },
  { id: "process", label: "Process" },
  { id: "glance", label: "At a glance" },
  { id: "work", label: "Our work" },
];

const bigTools = [
  { src: "/site/sponges.jpg", label: "Sponges", alt: "Makeup sponges in four shades" },
  { src: "/site/puffs.jpg", label: "Puffs", alt: "Makeup puff", pos: "50% 67%" },
];

const smallTools = [
  { src: "/site/mirror.png", label: "Mirrors" },
  { src: "/site/pouch.png", label: "Pouches" },
  { src: "/site/skincare.png", label: "Skincare" },
  { src: "/site/hair.png", label: "Hair" },
  { src: "/site/led-mirror.png", label: "LED mirrors" },
  { src: "/site/massager.png", label: "Face massagers" },
  { src: "/site/gua-sha.png", label: "Gua sha" },
  { src: "/site/hair-clip.png", label: "Hair clips" },
];

const steps = [
  { title: "Develop", desc: "Your idea, drawn and specified." },
  { title: "Sample", desc: "A real sample with your logo." },
  { title: "Produce", desc: "Our factory or our supplier network." },
  { title: "QC", desc: "Checked by our own team." },
  { title: "Pack", desc: "Packed by our own team." },
  { title: "Deliver", desc: "DDP or FOB." },
  { title: "Next launch", desc: "New product ideas, every season." },
];

const glance = [
  ["Heritage", "3 generations, since 1964"],
  ["We make", "Tools, makeup & GWP"],
  ["Made in", "Korea & China"],
  ["Own factory", "Tianjin, China"],
  ["QC & packing", "Our own team"],
  ["MOQ", "2,000 to 5,000 pcs"],
  ["Sample", "2 to 3 weeks"],
  ["Production", "40 to 50 days after approval"],
  ["Shipping", "DDP or FOB"],
];

const logoWays = [
  ["Silk screen", "Sharp, solid ink in a wide range of colors."],
  ["Hot stamping", "Metallic foil finish."],
  ["Laser engraving", "Permanent mark, no ink."],
  ["And more", "We match the method to each material."],
];

const MagpieSupply = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle"); // idle | sending | success | error

  // Hero slides: 5초마다 자동 전환 (전시회 기간에만 2장). 화살표로도 넘김.
  const slideCount = showActive() ? 2 : 1;
  const [slide, setSlide] = useState(0);
  const touchX = useRef(0); // 모바일: 좌우로 밀어서 넘김
  useEffect(() => {
    if (slideCount < 2) return;
    const id = setInterval(() => setSlide((n) => (n + 1) % slideCount), 5000);
    return () => clearInterval(id);
  }, [slideCount, slide]);

  const carouselRef = useRef(null);
  const scrollCarousel = (dir) => {
    const el = carouselRef.current;
    if (el) el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Scroll to a section when arriving with a hash (e.g. /#contact from /start or /gallery)
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
    }, 80);
    return () => clearTimeout(t);
  }, [location.hash, location.key]);

  const handleFormChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFormSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus("error");
      return;
    }
    setFormStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xqejkypr", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", company: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <div>
      {/* NAV */}
      <nav className="nav">
        <div className="wrap">
          <img className="nav-logo" src="/logo-navy.svg" alt="Magpie Supply" onClick={() => scrollTo("home")} />
          <div className="nav-links">
            {navItems.map((item) => (
              <button key={item.id} className="link" onClick={() => scrollTo(item.id)}>
                {item.label}
              </button>
            ))}
            <button className="btn" onClick={() => scrollTo("contact")}>Contact</button>
          </div>
          <button className="burger" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="mobile-menu">
          {[...navItems, { id: "contact", label: "Contact" }].map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); scrollTo(item.id); }}>
              {item.label}
            </a>
          ))}
        </div>
      )}

      {/* HERO */}
      <section
        id="home"
        className="hero-wrap"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (slideCount > 1 && Math.abs(dx) > 45) setSlide((n) => (n + 1) % slideCount);
        }}
      >
       <div className={"hslide hero" + (slide === 0 ? " on" : "")}>
        <div className="hero-text">
          <h1>GWP, makeup &amp; beauty tools for brands.</h1>
          <p className="sub">
            From gift sets to finished color cosmetics. Made with your logo, checked by our own team, at a fair price.
          </p>
          <div className="hero-cta">
            <button className="btn light" onClick={() => scrollTo("products")}>See what we make</button>
            <button className="btn ghost-light" onClick={() => scrollTo("contact")}>Send us your idea</button>
          </div>
          <div className="hero-trust">Trusted by beauty brands for over 60 years.</div>
        </div>
        <div className="hero-photo">
          <img src="/site/cover.jpg" alt="Lipsticks and keyring on towels" />
        </div>
       </div>

        {slideCount > 1 && (
          <div className={"hslide miami" + (slide === 1 ? " on" : "")}>
            <a className="miami-banner" href={SHOW.url} target="_blank" rel="noopener noreferrer" aria-label="Cosmoprof North America Miami official website">
              <picture>
                <source media="(max-width: 860px)" srcSet="/site/cosmoprof-miami-mobile.jpg" />
                <img src="/site/cosmoprof-miami-desktop.jpg" alt="Cosmoprof North America Miami, Miami Beach Convention Center, January 26 to 28, 2027" />
              </picture>
            </a>
            <div className="miami-info">
              <div className="miami-text">
                <div className="miami-eyebrow">Meet us in Miami</div>
                <h2>{SHOW.exhibitingAs}</h2>
                <div className="miami-booth">
                  <span>Booth</span>
                  <b>#{SHOW.booth}</b>
                </div>
              </div>
              <button className="btn" onClick={() => scrollTo("contact")}>Book a meeting</button>
            </div>
          </div>
        )}

        {slideCount > 1 && (
          <>
            {slide === 0 ? (
              <button className="harrow r" aria-label="Next: Cosmoprof Miami" onClick={() => setSlide(1)}>›</button>
            ) : (
              <button className="harrow l" aria-label="Back" onClick={() => setSlide(0)}>‹</button>
            )}
            <div className="hdots">
              {[0, 1].map((i) => (
                <button key={i} className={slide === i ? "on" : ""} aria-label={`Show slide ${i + 1}`} onClick={() => setSlide(i)} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* PRODUCTS */}
      <section id="products" className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Beauty tools</div>
            <h2 className="h2">Tools that carry your logo.</h2>
            <div className="tools-big">
              {bigTools.map((t) => (
                <figure className="tile" key={t.label}>
                  <div className="ph"><img src={t.src} alt={t.alt} style={{ objectPosition: t.pos }} loading="lazy" /></div>
                  <figcaption>{t.label}</figcaption>
                </figure>
              ))}
              <figure className="tile tall">
                <div className="ph"><img src="/site/brushes.jpg" alt="Makeup brushes" loading="lazy" /></div>
                <figcaption>Brushes</figcaption>
              </figure>
            </div>
            <div className="tools-small">
              {smallTools.map((t) => (
                <figure className="tile" key={t.label}>
                  <div className="ph"><img src={t.src} alt={t.label} loading="lazy" /></div>
                  <figcaption>{t.label}</figcaption>
                </figure>
              ))}
            </div>
            <p className="note">
              Don't see what you need? Many of our customers start with just a photo or a sample. Send us yours, and
              we'll make it or source it for you.
            </p>
          </div>

          <div>
            <div className="eyebrow">Makeup &amp; GWP</div>
            <h2 className="h2">Makeup too, made in Korea.</h2>
            <div className="makeup-hero">
              <img src="/site/blushers.jpg" alt="Blushers and brush" loading="lazy" />
            </div>
            <div className="color-row">
              <div className="ph"><img src="/site/tints.jpg" alt="Lip tints" loading="lazy" /></div>
              <div>
                <h3>Color cosmetics</h3>
                <p>Blushers, tints, lipsticks and more, including filling.</p>
              </div>
            </div>
            <hr className="rule" />
            <div className="eyebrow">GWP sets</div>
            <div className="gwp-photo">
              <img src="/site/gwp.jpg" alt="GWP gift box packed with our logo" loading="lazy" />
            </div>
            <p className="note">
              We've run GWP programs for premium beauty brands shipped worldwide. Your logo printed, foil stamped or
              engraved. Every set carefully checked and packed by our own team, ready to give.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section ivory">
        <div className="wrap split">
          <div>
            <div className="process-photo">
              <img src="/site/team.jpg" alt="Our team developing and checking samples" loading="lazy" />
            </div>
            <p className="caption">Our team at work: developing and checking samples.</p>
          </div>
          <div>
            <div className="eyebrow">One team, start to finish</div>
            <h2 className="h2">From first sample to your next launch.</h2>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="num">{i + 1}</span>
                  <div>
                    <b>{s.title}</b>
                    <span className="d">{s.desc}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* AT A GLANCE */}
      <section id="glance" className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">At a glance</div>
            <h2 className="h2">What buyers ask us first.</h2>
            <dl className="glance">
              {glance.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <div className="eyebrow">Your logo, your way</div>
            <div className="logo-ways">
              {logoWays.map(([k, v]) => (
                <div key={k}>
                  <h3>{k}</h3>
                  <p>{v}</p>
                </div>
              ))}
            </div>
            <div className="factory">
              <img src="/site/factory.jpg" alt="Injection molding line at our Tianjin factory" loading="lazy" />
            </div>
            <p className="caption">Our injection molding factory, Tianjin.</p>
          </div>
        </div>
      </section>

      {/* OUR WORK */}
      {galleryImages.length > 0 && (
        <section id="work" className="section ivory">
          <div className="wrap work-head">
            <div>
              <div className="eyebrow">Selected work</div>
              <h2 className="h2">Our work.</h2>
            </div>
            <Link className="btn ghost" to="/gallery">View all work</Link>
          </div>
          <div className="carousel-wrap">
            <button className="arrow l" aria-label="Previous images" onClick={() => scrollCarousel(-1)}>‹</button>
            <button className="arrow r" aria-label="Next images" onClick={() => scrollCarousel(1)}>›</button>
            <div className="carousel" ref={carouselRef}>
              {galleryImages.slice(0, 12).map((src, i) => (
                <Link key={i} to="/gallery" aria-label="View full gallery">
                  <img src={src} alt={`Magpie Supply product sample ${i + 1}`} loading="lazy" />
                </Link>
              ))}
            </div>
          </div>
          <div className="wrap">
            <p className="fine">Selected samples. Full catalog available on request.</p>
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section id="contact" className="section" style={{ background: "#f6f3ec" }}>
        <div className="wrap split">
          <div>
            <div className="eyebrow">Contact</div>
            <h2 className="h2">Bring your idea and logo. We'll do the rest.</h2>
            <p className="lead" style={{ marginTop: 20 }}>
              Many of our customers start with just a photo or a sample. Send us yours.
            </p>
            <div className="contact-lines">
              <div>
                <div className="k">Email</div>
                <a className="v big" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
              <div>
                <div className="k">Headquarters</div>
                <div className="v">Seoul, Korea</div>
              </div>
              <div>
                <div className="k">Own factory</div>
                <div className="v">Tianjin, China</div>
              </div>
            </div>
          </div>

          <div className="form">
            {[
              { label: "Your name", placeholder: "Jane Smith", type: "text", name: "name" },
              { label: "Email", placeholder: "jane@company.com", type: "email", name: "email" },
              { label: "Company", placeholder: "Your company name", type: "text", name: "company" },
            ].map((f) => (
              <div key={f.name}>
                <label htmlFor={f.name}>{f.label}</label>
                <input id={f.name} type={f.type} name={f.name} value={formData[f.name]} onChange={handleFormChange} placeholder={f.placeholder} />
              </div>
            ))}
            <label htmlFor="message">Message</label>
            <textarea id="message" rows={4} name="message" value={formData.message} onChange={handleFormChange} placeholder="Tell us about your project..." />
            <button className="btn" onClick={handleFormSubmit} disabled={formStatus === "sending"}>
              {formStatus === "sending" ? "Sending..." : "Send inquiry"}
            </button>
            {formStatus === "success" && (
              <p className="msg">
                메시지가 무사히 둥지에 도착했습니다.
                <br />
                Your message has landed safely in our nest.
              </p>
            )}
            {formStatus === "error" && (
              <p className="msg">
                이름, 이메일, 메시지를 모두 입력해 주세요.
                <br />
                Please fill in your name, email, and message.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="wrap">
          <img src="/logo-white.svg" alt="Magpie Supply" />
          <div>© 2026 Magpie Supply Co., Ltd. · (주)매그파이서플라이</div>
          <div>Seoul · Tianjin</div>
        </div>
      </footer>
    </div>
  );
};

export default MagpieSupply;
