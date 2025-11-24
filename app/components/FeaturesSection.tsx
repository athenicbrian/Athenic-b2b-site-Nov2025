import Image from "next/image";
import Link from "next/link";

export default function FeaturesSection() {
  return (
    <section className="section overflow-hidden">
      <div className="w-layout-blockcontainer base-container w-container">
        <div className="display-flex-horizontal align-start-large-gap">
          <div className="text-wrapper-right-xlarge-width medium-width">
            <h2
              className="gradient-title-top title-bottom-space"
              data-scroll-animate="fade-up"
            >
              Your product doesn’t have a growth problem. It has a retention
              problem.
            </h2>
            <p
              className="margin-bottom-medium"
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.1s" }}
            >
              Most wallets and DeFi products lose users because they’re built
              around short-term, transactional behavior. IRAs flip that model —
              users deposit, stay put, and return regularly.
            </p>
            <div
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.2s" }}
            >
              <Link href="/unused/solutions-1" className="secondary-button w-button">
                Book retention demo
              </Link>
            </div>
          </div>

          <div className="block-right-wrapper">
            <div
              className="cards-item line-full-width"
              data-scroll-animate="fade-up"
            >
              <div className="cards-icon-holder">
                <Image
                  src="/assets/original/arrows-icon.svg"
                  alt="arrows icon"
                  width={34}
                  height={34}
                  className="cards-icon"
                />
              </div>
              <div className="cards-info-wrapper">
                <h4>Retirement accounts built for crypto</h4>
                <p className="paragraph-small">
                  Institutional-grade IRA and LLC setup your users complete
                  directly inside your existing UI.
                </p>
              </div>
            </div>

            <div
              className="cards-item line-full-width"
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="cards-icon-holder">
                <Image
                  src="/assets/original/pie-chart-icon.svg"
                  alt="pie chart icon"
                  width={34}
                  height={34}
                  className="cards-icon"
                />
              </div>
              <div className="cards-info-wrapper">
                <h4>Retention-driven user behavior</h4>
                <p className="paragraph-small">
                  IRAs create predictable, long-term patterns that
                  dramatically reduce churn and improve unit economics.
                </p>
              </div>
            </div>

            <div
              className="cards-item line-full-width"
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.2s" }}
            >
              <div className="cards-icon-holder">
                <Image
                  src="/assets/original/shield-icon.svg"
                  alt="shield icon"
                  width={34}
                  height={34}
                  className="cards-icon"
                />
              </div>
              <div className="cards-info-wrapper">
                <h4>Compliance without engineering pain</h4>
                <p className="paragraph-small">
                  We handle KYC, custody, tax rules, reporting, and entity
                  setup so your team can focus on shipping product.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}