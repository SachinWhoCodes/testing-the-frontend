import HeroBanner from "@/components/shared/HeroBanner";
import React from "react";

const Page = () => {
  // sections for policy
  const infoWeCollect = [
    "Personal information (e.g., name, email, contact details) provided during registration or communication",
    "Login credentials and access logs",
    "Usage data and analytics",
  ];

  const howWeUse = [
    "Provide access to the Investors Portal and its features",
    "Communicate with you about updates, announcements, and investor relations",
    "Improve the Portal's functionality and user experience",
    "Comply with legal and regulatory requirements",
  ];

  const infoSharing = [
    "Legal Requirements: We may disclose your information if required by law, regulation, or legal process, such as a court order or any investigating bodies.",
    "Regulatory Authorities: We may share your information with regulatory authorities, such as the Securities and Exchange Board of India (SEBI) or the Ministry of Corporate Affairs (MCA), as required by law.",
    "Service Providers and Advisors: We may share your information with our service providers and advisors, including Depositories (NSDL and CDSL), Registrar and Transfer Agents (RTA), Stock holding partners, Chartered Accountants (CA) and Company Secretaries (CS), Other professional advisors for operational purposes, such as maintaining your demat account, processing transactions, and ensuring compliance with regulatory requirements.",
    "Business Transfers: In the event of a merger, acquisition, or business transfer, your information may be shared with the acquiring entity.",
  ];

  const securityTips = [
    "Regularly update your password and use strong, unique passwords.",
    "Be cautious of phishing attempts and never click on suspicious links or provide your credentials to unknown parties.",
    "Keep your device and browser up-to-date with the latest security patches.",
  ];

  const userRights = [
    "Access: You can request access to your personal information held by us.",
    "Modification and Correction: If your information is inaccurate or incomplete, you can request corrections or you may edit your information in the particular permissible fields.",
    "Deletion: You can request deletion of your personal information, subject to applicable laws and regulations.",
    "Opt-out: You can opt-out of receiving non-essential communications, such as promotional emails or notifications.",
  ];

  return (
    <div>
      <HeroBanner
        title="Privacy Policy"
        backgroundUrl="/images/banners/about.avif"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />
      <section className="bg-light py-10">
          <div className="layout-px prose prose-h2:text-2xl prose-h2:font-medium prose-h2:mb-2 prose-h2:mt-4 prose-hr:my-6 prose-li:text-black prose-li:space-y-1 prose-p:leading-snug prose-li:leading-snug prose-a:text-blue-500 prose-a:no-underline">
          <h2>PRIVACY POLICY FOR INVESTORS PORTAL</h2>
          <p>
            <strong>Talkfever Social Media Limited</strong> (&quot;Talkfever&quot; or &quot;we&quot;) is committed to
            protecting the privacy of our investors. This Privacy Policy
            outlines how we collect, use, and protect your personal information
            when you access and use the Investors Portal.
          </p>

          <hr />

          <h2>Information We Collect</h2>
          <ul className="list-disc pl-5">
            {infoWeCollect.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h2>How We Use Your Information</h2>
          <ul className="list-disc pl-5">
            {howWeUse.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h2>Information Sharing</h2>
          <ul className="list-disc pl-5">
            {infoSharing.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <hr />

          <h2>Data Security</h2>
          <p>
            We take the security of your personal information seriously and
            implement reasonable measures to protect it. These measures include
            encryption, secure servers, and access controls. You also play a
            crucial role – keep credentials confidential, enable 2FA, and watch
            for phishing.
          </p>

          <h2>Additional Security Tips</h2>
          <ul className="list-disc pl-5">
            {securityTips.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <hr />

          <h2>Data Retention</h2>
          <p>
            We retain your personal information for as long as necessary to
            fulfill the purposes outlined in this Privacy Policy, or as required
            by law. When your information is no longer needed, we will securely
            delete or anonymize it.
          </p>

          <h2>Your Rights</h2>
          <ul className="list-disc pl-5">
            {userRights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h2>Changes to this Policy</h2>
          <p>
            We may update this Privacy Policy; changes will be posted on the
            Portal.
          </p>

          <hr />

          <h2>Contact Us</h2>
          <p>
            For questions or concerns about this Privacy Policy, please contact
            us at{" "}
            <a href="mailto:investor@talkfever.com">investor@talkfever.com</a>.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Page;
