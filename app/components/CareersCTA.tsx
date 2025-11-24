import Image from "next/image";
import Link from "next/link";

export default function CareersCTA() {
  return (
    <section className="black-background">
      <div className="top-cta-wrapper no-negative-space">
        <div className="w-layout-blockcontainer base-container w-container">
          <div className="top-cta-content-wrapper">
            
            <div className="top-cta-content-wrapper-left center">
              <h2
                className="gradient-title title-bottom-space"
                data-scroll-animate="fade-up"
              >
                Get started with Athenic
              </h2>

              <p
                className="margin-bottom-medium"
                data-scroll-animate="fade-up"
                style={{ transitionDelay: "0.1s" }}
              >
                Add long-term accounts to your app and unlock a new layer of
                retention, engagement, and user value.
              </p>

              <div
                data-scroll-animate="fade-up"
                style={{ transitionDelay: "0.2s" }}
              >
                <Link
                  href="/get-started"
                  className="primary-button w-button"
                >
                  Get started
                </Link>
              </div>
            </div>

            <div className="top-cta-right-wrapper">
              <div className="top-cta-images-holder no-negative-space">
                <Image
                  src="/assets/original/young-man-laptop.webp"
                  alt="young man worker using laptop"
                  width={200}
                  height={300}
                  className="carrer-image"
                  data-scroll-animate="fade-up"
                />
                <Image
                  src="/assets/original/woman-image.webp"
                  alt="woman image"
                  width={200}
                  height={300}
                  className="carrer-image xlarge-height"
                  data-scroll-animate="fade-up"
                  style={{ transitionDelay: "0.1s" }}
                />
              </div>

              <div className="bottom-cta-images-holder">
                <Image
                  src="/assets/original/office-image.webp"
                  alt="office image"
                  width={200}
                  height={200}
                  className="carrer-image medium-width"
                  data-scroll-animate="fade-up"
                  style={{ transitionDelay: "0.2s" }}
                />
                <Image
                  src="/assets/original/man-image.webp"
                  alt="man image"
                  width={200}
                  height={200}
                  className="carrer-image medium-height"
                  data-scroll-animate="fade-up"
                  style={{ transitionDelay: "0.3s" }}
                />
                <Image
                  src="/assets/original/banner-video-image.webp"
                  alt="banner video image"
                  width={200}
                  height={200}
                  className="carrer-image medium-width"
                  data-scroll-animate="fade-up"
                  style={{ transitionDelay: "0.4s" }}
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}