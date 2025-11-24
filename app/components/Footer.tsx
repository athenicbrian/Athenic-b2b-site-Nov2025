import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <div className="footer">
      <div className="base-container w-container">
        <div className="footer-line-divider"></div>
        <div className="footer-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div className="footer-brand-wrapper">
            <div className="footer-logo-wrapper">
              <Link href="/" className="footer-brand w-nav-brand">
                <Image
                  src="/assets/original/athenic-logo-white.svg"
                  alt="Athenic Logo"
                  height={50}
                  width={150}
                  className="footer-logo"
                />
              </Link>
            </div>
          </div>
          <div style={{ width: '1px', height: '60px', backgroundColor: 'rgba(255, 255, 255, 0.2)', flexShrink: 0 }}></div>
          <div style={{ flex: 1 }}>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
              Integrate tax-advantaged crypto retirement accounts into your platform. 
              Turn your users into long-term customers with DeFi retirement products.
            </p>
          </div>
        </div>
        <div className="disclaimer">
          Disclaimer: Athenic LLC (&quot;Athenic&quot;) is not an exchange, funding portal, custodian, trust company, licensed broker, dealer, broker-dealer, investment advisor, investment manager, or adviser in the United States or elsewhere. Athenic is not affiliated with and does not endorse any particular cryptocurrency, blockchain token, or investment strategy. Athenic is solely a technology platform providing access to cryptocurrency and other investments.Cryptocurrencies are speculative investments with risk of loss. Staking involves considerable risk. <br />‍<br />
          Cryptocurrency is not legal tender backed by the United States government. Athenic makes no guarantee or representation regarding investors&apos; ability to profit from any transaction or the tax implications of any transaction. Athenic does not provide legal, investment, or tax advice. Consult a legal, investment, or tax professional.<br /><br />
          Information contained on this website is for information purposes only. It is not tailored to any specific user. It does not constitute investment advice in any way, nor does it constitute an offer to sell of solicitation of an offer to buy or sell any cryptocurrency or security or to to participate in any investment strategy. Athenic makes no representation or warranty as to the accuracy or completeness of this information and shall not have any liability for any representations (expressed or implied) or omissions from the information contained herein. Athenic disclaims any and all liability to any party for any direct, indirect, implied, punitive, special, incidental, or other consequential damages arising directly or indirectly from any use of this information, which is provided as is, without warranties.<br />‍
        </div>
        <div className="footer-bottom-wrapper">
          <div className="footer-copyright">
            © Athenic. All Rights Reserved 2024.
          </div>
        </div>
      </div>
    </div>
  );
}

