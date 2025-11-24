import Link from "next/link";

export default function CollaborationSection() {
  return (
    <section className="section no-top-space">
      <div className="w-layout-blockcontainer base-container w-container">
        <div className="map-holder">
          <h2
            className="title-width-small negative-margin-top gradient-title"
            data-scroll-animate="fade-up"
          >
            Success hinges on a partner who’s easy to build with
          </h2>

          <div className="display-flex-horizontal space-betweeen-align-end-medium">
            <div data-scroll-animate="fade-up" style={{ transitionDelay: "0.1s" }}>
              <Link href="/get-started" className="primary-button w-button">
                Get Started
              </Link>
            </div>

            <div className="numbers-wrapper">

              <div
                className="number-item"
                data-scroll-animate="fade-up"
                style={{ transitionDelay: "0.2s" }}
              >
                <div className="number-text">72h</div>
                <p>To go live</p>
              </div>

              <div
                className="number-item"
                data-scroll-animate="fade-up"
                style={{ transitionDelay: "0.3s" }}
              >
                <div className="number-text">Zero</div>
                <p>Compliance burden</p>
              </div>

              <div
                className="number-item"
                data-scroll-animate="fade-up"
                style={{ transitionDelay: "0.4s" }}
              >
                <div className="number-text">Full</div>
                <p>Lifecycle support</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}