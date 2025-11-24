import Image from "next/image";

export default function ValuesSection() {
  return (
    <section className="section black-background">
      <div className="w-layout-blockcontainer base-container w-container">
        <div className="display-flex-horizontal align-start-xlarge-gap">

          {/* Left side */}
          <div className="image-block-holder">
            <h2
              className="text-color-white margin-bottom-medium"
              data-scroll-animate="fade-up"
            >
              How it works
            </h2>

            <div
              className="image-block-wrapper-small"
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.1s" }}
            >
              <h4 className="text-color-white line-height-medium">
                “Integrating Athenic takes days, not quarters — we designed it
                to feel like adding a single feature, not building a new
                product.”
              </h4>

              <div className="author-wrapper">
                <Image
                  src="/assets/original/author-image.webp"
                  alt="author image"
                  width={64}
                  height={64}
                  className="author-image"
                />
                <div className="author-info-wrapper">
                  <h4 className="line-height-medium text-color-white">
                    Athenic Team
                  </h4>
                  <p className="text-color-white">Integration Success</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="values-wrapper-large">

            <div
              className="values-item rows-gap-small"
              data-scroll-animate="fade-up"
            >
              <div className="values-top-block">
                <p className="values-number">01.</p>
                <h2 className="text-color-white">Add an IRA entry point</h2>
              </div>
              <p className="text-color-white">
                Add a “Open IRA” button or surface in your existing UX —
                no redesign required.
              </p>
            </div>

            <div
              className="values-item rows-gap-small"
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="values-top-block">
                <p className="values-number">02.</p>
                <h2 className="text-color-white">We handle onboarding</h2>
              </div>
              <p className="text-color-white">
                Athenic manages KYC, entity creation, compliance, and custody —
                all inside a clean, guided flow.
              </p>
            </div>

            <div
              className="values-item rows-gap-small"
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.2s" }}
            >
              <div className="values-top-block">
                <p className="values-number">03.</p>
                <h2 className="text-color-white">User connects or funds</h2>
              </div>
              <p className="text-color-white">
                Users deposit, connect wallets, or roll over existing IRAs —
                everything is automated end-to-end.
              </p>
            </div>

            <div
              className="values-item rows-gap-small"
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.3s" }}
            >
              <div className="values-top-block">
                <p className="values-number">04.</p>
                <h2 className="text-color-white">You get long-term retention</h2>
              </div>
              <p className="text-color-white">
                IRAs anchor users in your product, creating lasting engagement,
                recurring contributions, and higher LTV.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}