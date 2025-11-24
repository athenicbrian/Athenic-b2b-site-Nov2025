export default function StatsSection() {
  return (
    <>
      <div className="line-divider-no-space"></div>
      <section className="section-medium-spacing">
        <div className="w-layout-blockcontainer base-container w-container">
          <div className="numbers-wrapper-large">
            <p
              className="numbers-description"
              data-scroll-animate="fade-up"
            >
              Most of your growth budget is lost to one thing: <strong>churn</strong>.
            </p>
            <div className="banner-numbers-wrapper">
              <div
                className="number-item with-line"
                data-scroll-animate="fade-up"
              >
                <div className="number-text medium-size">70%</div>
                <p className="paragraph-small">Acquisition wasted</p>
              </div>
              <div
                className="number-item with-line"
                data-scroll-animate="fade-up"
                style={{ transitionDelay: "0.1s" }}
              >
                <div className="number-text medium-size">55%</div>
                <p className="paragraph-small">30-day churn</p>
              </div>
              <div
                className="number-item with-line"
                data-scroll-animate="fade-up"
                style={{ transitionDelay: "0.2s" }}
              >
                <div className="number-text medium-size">&lt;10%</div>
                <p className="paragraph-small">Second-tx rate</p>
              </div>
              <div
                className="number-item"
                data-scroll-animate="fade-up"
                style={{ transitionDelay: "0.3s" }}
              >
                <div className="number-text medium-size">3x</div>
                <p className="paragraph-small">Reacquisition cost</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="line-divider-no-space"></div>
    </>
  );
}