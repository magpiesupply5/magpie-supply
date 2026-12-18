import { useEffect } from "react";
import { Link } from "react-router-dom";
import { EMAIL } from "./App.jsx";

// QR landing page (magpiesupply.kr/start). 트라이폴드 QR이 여기로 연결됨.
// 버튼을 빼거나 순서를 바꾸려면 아래 links 배열만 고치면 됨.
const WHATSAPP = "821090722381";

const StartPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="start">
      <div className="start-inner">
        <img className="start-logo" src="/logo-white.svg" alt="Magpie Supply" />
        <h1>GWP, makeup &amp; beauty tools for brands.</h1>
        <p className="sub">Bring your idea and logo. We'll do the rest.</p>

        <div className="start-links">
          <Link to="/#products">
            <span>See our products<small>Tools, makeup &amp; GWP</small></span>
            <span className="go">→</span>
          </Link>
          <a href={`mailto:${EMAIL}`}>
            <span>Email us<small>{EMAIL}</small></span>
            <span className="go">→</span>
          </a>
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
            <span>Chat on WhatsApp<small>+82 10 9072 2381</small></span>
            <span className="go">→</span>
          </a>
          <Link to="/#contact">
            <span>Send us your idea<small>Tell us about your project</small></span>
            <span className="go">→</span>
          </Link>
          <a href="/magpie-supply.vcf" download>
            <span>Save our contact<small>Add Steve Jang to your phone</small></span>
            <span className="go">↓</span>
          </a>
          <Link className="alt" to="/">
            <span>About Magpie Supply<small>How we work, MOQ and lead times</small></span>
            <span className="go">→</span>
          </Link>
        </div>

        <div className="start-foot">
          <b>Trusted by beauty brands for over 60 years.</b>
          Seoul · Tianjin
        </div>
      </div>
    </main>
  );
};

export default StartPage;
