"use client";

import { useState, FormEvent } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function GetStartedPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Basic client-side validation
    const fullName = formData.get("full_name") as string;
    const workEmail = formData.get("work_email") as string;
    const companyName = formData.get("company_name") as string;
    const websiteUrl = formData.get("website_url") as string;
    const productType = formData.get("product_type") as string;
    const goals = formData.get("goals") as string;

    // Validate required fields
    if (!fullName || !workEmail || !companyName || !websiteUrl || !productType || !goals) {
      setSubmitStatus({
        type: "error",
        message: "Please fill in all required fields.",
      });
      setIsSubmitting(false);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(workEmail)) {
      setSubmitStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus({
          type: "success",
          message: "Thanks — we'll reach out shortly with next steps.",
        });
        form.reset();
      } else {
        setSubmitStatus({
          type: "error",
          message: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="athenic-original">
      <Navbar />
      <section className="section">
        <div className="w-layout-blockcontainer base-container w-container">
          <div style={{ maxWidth: "800px", margin: "0 auto", width: "100%" }}>
            {/* Header */}
            <div
              className="banner-wrapper-center-large"
              style={{ marginBottom: "60px" }}
              data-scroll-animate="fade-up"
            >
              <h1 className="h1-style-large gradient-title" style={{ marginBottom: "20px" }}>
                Tell us about your product
              </h1>
              <p className="banner-description-medium" style={{ fontSize: "18px", lineHeight: "1.6" }}>
                We'll review your details and follow up with next steps on integrating Athenic into your app.
              </p>
            </div>

            {/* Success Message Card */}
            {submitStatus.type === "success" ? (
              <div
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "12px",
                  padding: "48px",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  border: "1px solid rgba(0, 0, 0, 0.05)",
                  textAlign: "center",
                }}
                data-scroll-animate="fade-up"
              >
                <div
                  style={{
                    padding: "24px",
                    borderRadius: "8px",
                    backgroundColor: "#d4edda",
                    color: "#155724",
                    border: "1px solid #c3e6cb",
                  }}
                >
                  <h2 style={{ marginBottom: "16px", fontSize: "24px", fontWeight: "600" }}>
                    Thank you!
                  </h2>
                  <p style={{ fontSize: "18px", lineHeight: "1.6", margin: 0 }}>
                    {submitStatus.message}
                  </p>
                </div>
              </div>
            ) : (
              /* Form Card */
              <div
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "12px",
                  padding: "48px",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  border: "1px solid rgba(0, 0, 0, 0.05)",
                }}
                data-scroll-animate="fade-up"
              >
                <form
                  method="POST"
                  action="https://api.web3forms.com/submit"
                  onSubmit={handleSubmit}
                  className="w-form"
                >
                  {/* Hidden fields for web3forms */}
                  <input type="hidden" name="access_key" value="b7254df9-8973-476e-89ca-1d84bbeff06c" />
                  <input type="hidden" name="subject" value="New Integration Request from Athenic Website" />
                  <input type="hidden" name="from_name" value="Athenic Website" />

                  {/* Error Messages */}
                  {submitStatus.type === "error" && (
                    <div
                      style={{
                        padding: "16px",
                        marginBottom: "24px",
                        borderRadius: "8px",
                        backgroundColor: "#f8d7da",
                        color: "#721c24",
                        border: "1px solid #f5c6cb",
                      }}
                    >
                      {submitStatus.message}
                    </div>
                  )}

                {/* Required Fields */}
                <div style={{ marginBottom: "24px" }}>
                  <label htmlFor="full_name" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                    Full name <span style={{ color: "#e74c3c" }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    placeholder="Jane Doe"
                    required
                    className="w-input"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      fontSize: "16px",
                      borderRadius: "8px",
                      minHeight: "48px",
                      lineHeight: "1.5",
                      boxSizing: "border-box",
                      border: "1px solid #E5E7EB",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label htmlFor="work_email" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                    Work email <span style={{ color: "#e74c3c" }}>*</span>
                  </label>
                  <input
                    type="email"
                    id="work_email"
                    name="work_email"
                    placeholder="jane@company.com"
                    required
                    className="w-input"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      fontSize: "16px",
                      borderRadius: "8px",
                      minHeight: "48px",
                      lineHeight: "1.5",
                      boxSizing: "border-box",
                      border: "1px solid #E5E7EB",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label htmlFor="company_name" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                    Company or project name <span style={{ color: "#e74c3c" }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="company_name"
                    name="company_name"
                    placeholder="Aurora Wallet"
                    required
                    className="w-input"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      fontSize: "16px",
                      borderRadius: "8px",
                      minHeight: "48px",
                      lineHeight: "1.5",
                      boxSizing: "border-box",
                      border: "1px solid #E5E7EB",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label htmlFor="website_url" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                    Website or product URL <span style={{ color: "#e74c3c" }}>*</span>
                  </label>
                  <input
                    type="url"
                    id="website_url"
                    name="website_url"
                    placeholder="https://aurorawallet.xyz"
                    required
                    className="w-input"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      fontSize: "16px",
                      borderRadius: "8px",
                      minHeight: "48px",
                      lineHeight: "1.5",
                      boxSizing: "border-box",
                      border: "1px solid #E5E7EB",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label htmlFor="product_type" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                    What best describes your product? <span style={{ color: "#e74c3c" }}>*</span>
                  </label>
                  <select
                    id="product_type"
                    name="product_type"
                    required
                    className="w-select"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      fontSize: "16px",
                      borderRadius: "8px",
                      minHeight: "48px",
                      lineHeight: "1.5",
                      boxSizing: "border-box",
                      border: "1px solid #E5E7EB",
                      backgroundColor: "#fff",
                      appearance: "none",
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 16px center",
                      paddingRight: "40px",
                    }}
                  >
                    <option value="">Select an option...</option>
                    <option value="Crypto wallet">Crypto wallet</option>
                    <option value="DeFi protocol / dApp">DeFi protocol / dApp</option>
                    <option value="Centralized exchange">Centralized exchange</option>
                    <option value="Neobank / fintech app">Neobank / fintech app</option>
                    <option value="SaaS platform">SaaS platform</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label htmlFor="goals" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                    What are you hoping to achieve with Athenic? <span style={{ color: "#e74c3c" }}>*</span>
                  </label>
                  <textarea
                    id="goals"
                    name="goals"
                    placeholder="e.g. reduce churn for new users, add an IRA option to our wallet, increase LTV for power users…"
                    required
                    rows={4}
                    className="w-input"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      fontSize: "16px",
                      borderRadius: "8px",
                      resize: "vertical",
                      minHeight: "120px",
                      lineHeight: "1.5",
                      boxSizing: "border-box",
                      border: "1px solid #E5E7EB",
                      fontFamily: "inherit",
                    }}
                  />
                </div>

                {/* Optional Fields */}
                <div style={{ marginTop: "32px", paddingTop: "32px", borderTop: "1px solid #e0e0e0" }}>
                  <h3 style={{ marginBottom: "24px", fontSize: "18px", fontWeight: "600" }}>Optional Information</h3>

                  <div style={{ marginBottom: "24px" }}>
                    <label htmlFor="role" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                      Your role
                    </label>
                    <select
                      id="role"
                      name="role"
                      className="w-select"
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        fontSize: "16px",
                        borderRadius: "8px",
                        minHeight: "48px",
                        lineHeight: "1.5",
                        boxSizing: "border-box",
                        border: "1px solid #E5E7EB",
                        backgroundColor: "#fff",
                        appearance: "none",
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 16px center",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="">Select an option...</option>
                      <option value="Founder / C-level">Founder / C-level</option>
                      <option value="Product">Product</option>
                      <option value="Growth / Marketing">Growth / Marketing</option>
                      <option value="Business Development / Partnerships">Business Development / Partnerships</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Compliance / Legal">Compliance / Legal</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: "24px" }}>
                    <label htmlFor="user_base" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                      Approximate user base
                    </label>
                    <select
                      id="user_base"
                      name="user_base"
                      className="w-select"
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        fontSize: "16px",
                        borderRadius: "8px",
                        minHeight: "48px",
                        lineHeight: "1.5",
                        boxSizing: "border-box",
                        border: "1px solid #E5E7EB",
                        backgroundColor: "#fff",
                        appearance: "none",
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 16px center",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="">Select an option...</option>
                      <option value="Pre-launch">Pre-launch</option>
                      <option value="0–1,000 users">0–1,000 users</option>
                      <option value="1,000–10,000 users">1,000–10,000 users</option>
                      <option value="10,000–100,000 users">10,000–100,000 users</option>
                      <option value="100,000+ users">100,000+ users</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: "24px" }}>
                    <label htmlFor="timeline" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                      When are you looking to go live?
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      className="w-select"
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        fontSize: "16px",
                        borderRadius: "8px",
                        minHeight: "48px",
                        lineHeight: "1.5",
                        boxSizing: "border-box",
                        border: "1px solid #E5E7EB",
                        backgroundColor: "#fff",
                        appearance: "none",
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 16px center",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="">Select an option...</option>
                      <option value="Actively exploring now">Actively exploring now</option>
                      <option value="Within 1–3 months">Within 1–3 months</option>
                      <option value="3–6 months">3–6 months</option>
                      <option value="Just researching">Just researching</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: "24px" }}>
                    <label htmlFor="additional_info" className="w-form-label" style={{ marginBottom: "8px", display: "block", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.5px", color: "#6B7280" }}>
                      Anything else we should know?
                    </label>
                    <textarea
                      id="additional_info"
                      name="additional_info"
                      placeholder="Key markets, chains you care about, current IRA/retirement setup, etc."
                      rows={4}
                      className="w-input"
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        fontSize: "16px",
                        borderRadius: "8px",
                        resize: "vertical",
                        minHeight: "120px",
                        lineHeight: "1.5",
                        boxSizing: "border-box",
                        border: "1px solid #E5E7EB",
                        fontFamily: "inherit",
                      }}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div style={{ marginTop: "32px", textAlign: "center" }}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="primary-button w-button"
                    style={{
                      opacity: isSubmitting ? 0.6 : 1,
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                      minWidth: "200px",
                    }}
                  >
                    {isSubmitting ? "Submitting..." : "Request integration"}
                  </button>
                </div>
              </form>
            </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

