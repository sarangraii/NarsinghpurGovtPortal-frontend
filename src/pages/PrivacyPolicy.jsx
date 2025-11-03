import React from 'react';
import './PrivacyPolicy.css';

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "Information We Collect",
      items: [
        "Personal identification information (Name, email address, phone number, postal address)",
        "Government-issued identification numbers when required for specific services",
        "Technical information including IP address, browser type, and device information",
        "Usage data and interactions with our portal",
        "Information submitted through forms, applications, and service requests"
      ]
    },
    {
      title: "How We Use Your Information",
      items: [
        "To provide and improve government services and facilities",
        "To process applications, requests, and submissions",
        "To communicate important updates, notifications, and responses",
        "To maintain security and prevent fraudulent activities",
        "To comply with legal obligations and regulatory requirements",
        "To analyze and improve portal functionality and user experience"
      ]
    },
    {
      title: "Data Security",
      items: [
        "We implement industry-standard security measures to protect your information",
        "Data is encrypted during transmission using SSL/TLS protocols",
        "Access to personal information is restricted to authorized personnel only",
        "Regular security audits and updates are performed",
        "Secure servers and databases with multi-layer protection",
        "However, no method of transmission over the internet is 100% secure"
      ]
    },
    {
      title: "Information Sharing",
      items: [
        "We do not sell, trade, or rent your personal information to third parties",
        "Information may be shared with other government departments as required by law",
        "Data may be disclosed to comply with legal obligations or court orders",
        "Service providers working on our behalf are bound by confidentiality agreements",
        "Public information may be disclosed under Right to Information (RTI) Act"
      ]
    },
    {
      title: "Your Rights",
      items: [
        "Access your personal information held by us",
        "Request correction of inaccurate or incomplete data",
        "Request deletion of your data (subject to legal retention requirements)",
        "Opt-out of non-essential communications",
        "Withdraw consent for data processing where applicable",
        "File a complaint if you believe your privacy rights have been violated"
      ]
    }
  ];

  return (
    <div className="privacy-policy">
      {/* Header */}
      <div className="privacy-header">
        <div className="privacy-header-content">
          <div className="privacy-header-title">
            <span className="privacy-header-icon">🛡️</span>
            <div>
              <h1>Privacy Policy</h1>
              <p className="privacy-header-subtitle">Narsinghpur Government Portal</p>
            </div>
          </div>
          <p className="privacy-header-description">
            We are committed to protecting your privacy and ensuring the security of your personal information. 
            This policy outlines how we collect, use, and safeguard your data.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="privacy-content">
        {/* Last Updated */}
        <div className="last-updated-banner">
          <div className="last-updated-content">
            <span className="last-updated-icon">📅</span>
            <p className="last-updated-text">Last Updated: November 3, 2025</p>
          </div>
        </div>

        {/* Introduction */}
        <div className="privacy-card">
          <h2>Introduction</h2>
          <p>
            The Narsinghpur Government Portal ("we," "our," or "us") respects your privacy and is committed to protecting your personal information. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our portal and use our services.
          </p>
          <p>
            By accessing or using our portal, you agree to the terms outlined in this Privacy Policy. If you do not agree with our policies and practices, 
            please do not use our portal.
          </p>
        </div>

        {/* Main Sections */}
        {sections.map((section, index) => (
          <div key={index} className="section-card">
            <div className="section-header">
              <div className="section-icon-wrapper">
                <span className="section-icon">
                  {index === 0 && '🛡️'}
                  {index === 1 && '💻'}
                  {index === 2 && '🔒'}
                  {index === 3 && '👁️'}
                  {index === 4 && '✅'}
                </span>
              </div>
              <div className="section-content">
                <h2>{section.title}</h2>
                <ul className="privacy-list">
                  {section.items.map((item, i) => (
                    <li key={i}>
                      <span className="list-bullet">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}

        {/* Cookies Policy */}
        <div className="privacy-card">
          <h2>Cookies and Tracking Technologies</h2>
          <p>
            We use cookies and similar tracking technologies to enhance your experience on our portal. Cookies are small data files stored on your device. 
            We use the following types of cookies:
          </p>
          <ul className="privacy-list">
            <li>
              <span className="list-bullet">•</span>
              <span><strong>Essential Cookies:</strong> Necessary for the portal to function properly</span>
            </li>
            <li>
              <span className="list-bullet">•</span>
              <span><strong>Functional Cookies:</strong> Remember your preferences and settings</span>
            </li>
            <li>
              <span className="list-bullet">•</span>
              <span><strong>Analytics Cookies:</strong> Help us understand how visitors use our portal</span>
            </li>
          </ul>
          <p>
            You can control cookies through your browser settings, but disabling certain cookies may limit portal functionality.
          </p>
        </div>

        {/* Data Retention */}
        <div className="privacy-card">
          <h2>Data Retention</h2>
          <p>
            We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, 
            comply with legal obligations, resolve disputes, and enforce our agreements. Retention periods vary based on the type of 
            information and the purpose for which it was collected, in accordance with applicable government regulations and record-keeping requirements.
          </p>
        </div>

        {/* Children's Privacy */}
        <div className="privacy-card">
          <h2>Children's Privacy</h2>
          <p>
            Our portal is not intended for children under the age of 13. We do not knowingly collect personal information from children. 
            If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately, 
            and we will take steps to remove such information from our systems.
          </p>
        </div>

        {/* Changes to Policy */}
        <div className="privacy-card">
          <h2>Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. 
            We will notify you of any material changes by posting the updated policy on this page with a new "Last Updated" date. 
            Your continued use of the portal after such changes constitutes acceptance of the updated policy.
          </p>
        </div>

        {/* Contact Information */}
        <div className="contact-card">
          <div className="contact-header">
            <span className="contact-icon">📧</span>
            <div className="contact-content">
              <h2>Contact Us</h2>
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="contact-details">
                <p><strong>Narsinghpur District Administration</strong></p>
                <p>Email: collector@narsinghpur.gov.in</p>
                <p>Address: Collectorate, Narsinghpur, Madhya Pradesh</p>
                <p>Phone: +91-7792-222000</p>
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Note */}
        <div className="compliance-banner">
          <div className="compliance-content">
            <span className="compliance-icon">⚠️</span>
            <div className="compliance-text">
              <h3>Compliance Statement</h3>
              <p>
                This portal complies with the Information Technology Act, 2000, and its amendments, along with applicable 
                government regulations regarding data protection and privacy. We are committed to maintaining the highest standards 
                of data security and privacy protection in accordance with Indian laws and regulations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="privacy-footer">
        <div className="privacy-footer-content">
          <p>© 2025 Narsinghpur Government Portal. All rights reserved.</p>
          <p className="privacy-footer-subtitle">
            This portal is maintained by the District Administration, Narsinghpur, Madhya Pradesh
          </p>
        </div>
      </div>
    </div>
  );
}