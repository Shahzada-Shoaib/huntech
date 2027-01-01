import Image from "next/image";
import { WhoWeAre } from "./components/who-we-are";
import { OurServices } from "./components/our-services";
import { Testimonials } from "./components/testimonials";

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Huntech home">
      <Image src="/logo.png" width={100} height={50} alt="Huntech" unoptimized />
    </a>
  );
}

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="wrap header">
          <Brand />
          <nav aria-label="Primary">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#testimonials">Testimonials</a>
          </nav>

        </div>
      </header>
      <section className="hero dark">
        <div className="sculpture" aria-hidden="true">
          <div className="plate plate-left" />
          <div className="plate plate-right" />
        </div>
        <div className="wrap section hero-content">
          <p className="label"><span className="signal" /> Software agency</p>
          <h1>Built with<br />precision.</h1>
          <p className="intro">Custom software, product design and applied AI.</p>
          <a className="button" href="#contact">Start a project <Arrow /></a>
        </div>
        <div className="wrap hero-end"><a href="#about">Meet Huntech <span aria-hidden="true">↓</span></a></div>
      </section>

      <WhoWeAre />
      <OurServices />
      <Testimonials />

      <footer id="contact">
        <div className="wrap footer-content">
          <address>
            Office 98 A/B, Second floor MM Alam Road,<br />
            Gulberg 3, Lahore, Pakistan
          </address>
          <a href="mailto:contact@huntec.pk">contact@huntec.pk</a>
        </div>
        <div className="wrap footer-base"><Brand /><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
