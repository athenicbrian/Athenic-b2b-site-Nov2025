import Image from "next/image";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="cta-section">
      <div className="w-layout-blockcontainer base-container w-container">
        <div className="cta-wrapper">
          <div className="cta-text-wrapper">
            <h2
              className="text-color-white title-bottom-space"
              data-scroll-animate="fade-up"
            >
              Ready to add long-term accounts to your product?
            </h2>

            <p
              className="text-color-white margin-bottom-medium"
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.1s" }}
            >
              Integrate Athenic and give your users a reason to stay, contribute,
              and grow inside your app — not somewhere else.
            </p>

            <div
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.2s" }}
            >
              <Link
                href="/get-started"
                className="secondary-button with-shadow w-button"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Image
        className="cta-image"
        src="/assets/original/cta-map-image.webp"
        width={1154}
        height={603}
        alt="cta map image"
      />
    </section>
  );
}