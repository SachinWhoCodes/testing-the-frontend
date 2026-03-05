import HeroBanner from "@/components/shared/HeroBanner";
import React from "react";

const Page = () => {
  // definitions
  const definitions = [
    {
      term: "Talkfever",
      desc: "Refers to Talkfever Social Media Limited, the company providing the Portal and services.",
    },
    {
      term: "Portal",
      desc: "Means the Investors Portal provided by Talkfever, where you can access information and services related to your investment.",
    },
    {
      term: "You",
      desc: "Refers to the investor/financial consultants/merchant bankers/individual accessing and using the Portal.",
    },
    {
      term: "Investments",
      desc: "Means shares, securities, or other financial instruments issued by Talkfever.",
    },
  ];

  const investmentTerms = [
    "Eligibility: You must meet the eligibility criteria as per applicable laws to invest in Talkfever.",
    "Reward: Strong and rich experienced founding team has built strong and scalable vision to expand globally, having trending business model, global market size, larger scope of opportunity and diversified revenue model in a unified multi-platform ecosystem for balancing the strategically risk and reward ratio for consistent growth and keeping our investors satisfied more than they expect post investment.",
    "Real Time Tracking: Post investment, investors can monitor company performance, decision making and latest updates on day-to-day basis on the investor dashboard to boost the investors’ confidence.",
    "Risks: Investing in Talkfever may also involves risks and Investments in Talkfever are subject to market risks. You should not invest more than your affordable limits.",
    "No Guarantee: Talkfever does not guarantee returns or profits on investments. The value of your investment may fluctuate, and you may not receive returns as expected.",
  ];

  const riskDisclosure = [
    "Investment Risks: Investments in Talkfever are subject to market risks. Your investment objectives, financial situation, and risk tolerance should be considered before investing. You should be aware that market fluctuations can impact the value of your investment.",
    "No Regulatory Approval: Talkfever's investments are not approved or endorsed by any regulatory authority. This means that regulatory bodies have not reviewed or approved the investment, and you should conduct your own due diligence.",
  ];

  const portalUse = [
    "Access: The Portal is for registered investors only. You must maintain the confidentiality of your login credentials to prevent unauthorized access.",
    "Purpose: The Portal provides information and services related to your investment in Talkfever, such as viewing your investment portfolio, accessing documents, and communicating with Talkfever.",
  ];

  const intellectualProperty = [
    "All content on the Portal, including text, images, and software, is the property of Talkfever.",
    "You are not allowed to reproduce, distribute, or modify any content from the Portal without explicit permission from Talkfever.",
  ];

  const disclaimers = [
    'Portal Provided "As-Is": The Portal is provided without warranties of any kind, either express or implied.',
    "Limitation of Liability: Talkfever is not liable for any damages arising from the use of the Portal or investments, including but not limited to direct, indirect, or consequential damages.",
  ];

  const governing = [
    "Governing Law: These Terms are governed by and construed in accordance with the laws of India.",
    "Dispute Resolution: Disputes will be resolved through arbitration in accordance with the Indian Arbitration Act. This means any disputes will be handled through arbitration rather than court proceedings.",
  ];

  const changesPolicy = [
    "Talkfever reserves the right to update these Terms, and changes will be posted on the Portal. It's your responsibility to review the Terms periodically to stay informed of any changes.",
  ];

  const contact = [
    "If you have questions about these Terms, you can contact Talkfever at the provided Investor Relations Email investor@talkfever.com",
  ];

  return (
    <div>
      <HeroBanner
        title="Term & Conditions"
        backgroundUrl="/images/banners/about.avif"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />
      <section className="bg-light py-10">
        <div className="layout-px prose prose-h2:text-2xl prose-h2:font-medium prose-h2:mb-2 prose-h2:mt-4 prose-hr:my-6 prose-li:text-black prose-li:space-y-1 prose-p:leading-snug prose-li:leading-snug prose-a:text-blue-500 prose-a:no-underline">
          <h2>TERMS OF USE FOR INVESTORS PORTAL</h2>

          <h2>Definitions</h2>
          <ul className="list-disc pl-5">
            {definitions.map((d, idx) => (
              <li key={idx}>
                <strong>{d.term}:</strong> {d.desc}
              </li>
            ))}
          </ul>

          <p>
            These definitions set the context for understanding the agreement
            between you and Talkfever, ensuring clarity on the terms used.
          </p>

          <h2>Investment Terms</h2>
          <ul className="list-disc pl-5">
            {investmentTerms.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h2>Risk Disclosure</h2>
          <ul className="list-disc pl-5">
            {riskDisclosure.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <hr />

          <h2>Portal Use</h2>
          <ul className="list-disc pl-5">
            {portalUse.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h2>Intellectual Property</h2>
          <ul className="list-disc pl-5">
            {intellectualProperty.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h2>Disclaimers and Limitation of Liability</h2>
          <ul className="list-disc pl-5">
            {disclaimers.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h2>Governing Law and Jurisdiction</h2>
          <ul className="list-disc pl-5">
            {governing.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h2>Changes to Terms</h2>
          <ul className="list-disc pl-5">
            {changesPolicy.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <hr />

          <h2>Contact Us</h2>
          <ul className="list-disc pl-5">
            {contact.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Page;
