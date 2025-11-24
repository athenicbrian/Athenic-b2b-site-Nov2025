import Link from "next/link";

export default function SolutionsSection() {
  return (
    <div className="section-top-space full-width">
      <div className="box-shadows position-02"></div>
      <div className="box-shadows position-03"></div>
      <div className="base-container">
        <div className="full-width">
          <div className="text-wrapper-right-large-width">
            <h2
              className="gradient-title-top title-bottom-space"
              data-scroll-animate="fade-up"
            >
              How we can help you
            </h2>

            <p
              className="margin-bottom-medium space"
              data-scroll-animate="fade-up"
              style={{ transitionDelay: "0.1s" }}
            >
              Athenic adds long-term financial accounts directly inside your app,
              giving users a reason to stay, contribute, and grow with you.
              Each account type you offer becomes an anchor for deeper retention,
              stronger engagement, and more predictable unit economics.
            </p>
          </div>
        </div>
      </div>

      <div className="solution-slider-horizontal">
        <div
          className="slider-solutions w-slider"
          role="region"
          aria-label="carousel"
        >
          <div className="solution-slider-horizontal-mask w-slider-mask">
            <div className="solution-horizontal-slide w-slide" role="group">
              <div className="solutions-list-wrapper w-dyn-list">
                <div role="list" className="solutions-list grid-slide w-dyn-items">

                  <div role="listitem" className="solutions-item w-dyn-item">
                    <div className="solutions-info-wrapper">
                      <h4 className="title-hover top">Crypto Traditional IRA</h4>
                      <p className="description-height-medium top">
                        Offer a long-term, tax-advantaged account that keeps users
                        engaged and reduces churn by anchoring their assets in your ecosystem.
                      </p>
                      <div className="primary-bg-hover"></div>
                    </div>
                  </div>

                  <div role="listitem" className="solutions-item w-dyn-item">
                    <div className="solutions-info-wrapper">
                      <h4 className="title-hover top">Crypto Roth IRA</h4>
                      <p className="description-height-medium top">
                        Let users grow long-term holdings tax-free inside your app,
                        creating recurring contributions and deeper financial stickiness.
                      </p>
                      <div className="primary-bg-hover"></div>
                    </div>
                  </div>

                  <div role="listitem" className="solutions-item w-dyn-item">
                    <div className="solutions-info-wrapper">
                      <h4 className="title-hover top">Crypto 401(k) - coming soon</h4>
                      <p className="description-height-medium top">
                        Add employer-backed retirement accounts that bring long-term
                        capital, stable user behavior, and high-retention financial activity.
                      </p>
                      <div className="primary-bg-hover"></div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}