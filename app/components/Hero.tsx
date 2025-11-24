import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="section banner-transparent">
      <div className="w-layout-blockcontainer base-container w-container">
        <div className="banner-wrapper-center-large">
          <p className="uppercase-subtitle" data-scroll-animate="fade-up">
            DeFi retirement accounts
          </p>

          <div
            className="banner-title-wrapper-small"
            data-scroll-animate="fade-up"
            style={{ transitionDelay: "0.1s" }}
          >
            <h1 className="h1-style-large gradient-title">
            Turn your users into long-term customers.
            </h1>
          </div>

          <p
            className="banner-description-medium margin-bottom-medium"
            data-scroll-animate="fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            Embed a tax-advantaged IRA directly inside your app and convert high-churn traders into long-term depositors who stay, contribute, and grow with you.
          </p>

          <div data-scroll-animate="fade-up" style={{ transitionDelay: "0.3s" }}>
            <Link href="/get-started" className="primary-button w-button">
              Get Started
            </Link>
          </div>

          <Image
            src="/assets/original/stars-image-large.svg"
            alt="stars image large"
            height={405}
            width={405}
            className="stars-image full-height"
          />
        </div>
      </div>

      <Image
        src="/assets/original/banner-gradient.svg"
        alt="banner gradient"
        width={1781}
        height={911}
        className="banner-gradient"
      />
      <Image
        src="/assets/original/circle-group.svg"
        alt="circle group"
        width={1662}
        height={1193}
        className="banner-circle-bg"
      />

      <div className="w-layout-blockcontainer base-container margin-top-medium w-container">
        <p className="numbers-description text" data-scroll-animate="fade-up">
          Built on{" "}
          <strong>regulated custodians</strong> and infrastructure used by millions.
        </p>
      </div>
    </section>
  );
}