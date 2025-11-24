import Image from "next/image";
import Link from "next/link";

export default function FeatureBlocks() {
  return (
    <div className="w-layout-blockcontainer base-container w-container">
      <div className="display-flex-horizontal desktop-wrap">
        <div className="block-half-width" data-scroll-animate="fade-up">
          <div className="block-half-width-left-content">
            <div className="display-flex-vertical align-start">
              <div className="cards-icon-holder margin-bottom-xmedium">
                <Image
                  src="/assets/original/target-icon.svg"
                  alt="target icon"
                  width={34}
                  height={34}
                  className="cards-icon"
                />
              </div>
              <h3 className="gradient-title h3-style-large">
                Fast to integrate
              </h3>
              <p className="paragraph-small title-top-space">
                Drop Athenic into your existing product with a small surface
                area of changes—no redesign, no multi-quarter project, just a
                clear path from test to production.
              </p>
            </div>
            {/* <Link href="/waitlist" className="primary-button w-button">
              Learn More
            </Link> */}
          </div>
          <Image
            src="/assets/original/woman-laptop.webp"
            alt="a woman sitting at the table using a laptop"
            width={500}
            height={500}
            className="block-image-full-width"
          />
        </div>

        <div
          className="block-half-width"
          data-scroll-animate="fade-up"
          style={{ transitionDelay: "0.1s" }}
        >
          <div className="block-half-width-left-content">
            <div className="display-flex-vertical align-start">
              <div className="cards-icon-holder margin-bottom-xmedium">
                <Image
                  src="/assets/original/user-icon.svg"
                  alt="user icon"
                  width={34}
                  height={34}
                  className="cards-icon"
                />
              </div>
              <h3 className="gradient-title h3-style-large">
                We handle the hard parts
              </h3>
              <p className="paragraph-small title-top-space">
                Compliance, custody, KYC, tax rules, and entity setup are all
                managed by Athenic so your team can stay focused on shipping
                product, not navigating regulation.
              </p>
            </div>
            {/* <Link href="/waitlist" className="primary-button w-button">
              Learn More
            </Link> */}
          </div>
          <Image
            src="/assets/original/two-women-laptop.webp"
            alt="two women sitting at a table with a laptop"
            width={500}
            height={500}
            className="block-image-full-width"
          />
        </div>

        <div
          className="block-full-width"
          data-scroll-animate="fade-up"
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="block-half-width-left-content medium-width">
            <div className="display-flex-vertical align-start">
              <div className="cards-icon-holder margin-bottom-xmedium">
                <Image
                  src="/assets/original/smile-icon.svg"
                  alt="smile icon"
                  width={34}
                  height={34}
                  className="cards-icon"
                />
              </div>
              <h3 className="gradient-title h3-style-large">
                A partner you can reach
              </h3>
              <div className="desktop-description-medium">
                <p className="paragraph-small title-top-space">
                  Dedicated support, clear documentation, and direct access to
                  our team mean you always know who to talk to and what happens
                  next.
                </p>
              </div>
            </div>
            {/* <Link href="/waitlist" className="primary-button w-button">
              Learn More
            </Link> */}
          </div>
          <Image
            src="/assets/original/solutions-image.webp"
            alt="solutions image"
            width={800}
            height={600}
            className="block-image-full-width medium-width"
          />
        </div>
      </div>
    </div>
  );
}