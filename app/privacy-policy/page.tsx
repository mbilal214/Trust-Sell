"use client";

import Footer from "../components/Dashboard/Footer";

export default function PrivacyPolicy() {
  return (
    <div>
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-xl text-gray-600">
          Effective Date: June 1, 2025
        </p>
      </div>

      <div className="prose max-w-none">
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
          <p className="mb-4">
            {`Trust Sell ("we," "us," or "our") respects your privacy and is committed to protecting it through our compliance with this Privacy Policy ("Policy") in accordance with Pakistan's data protection regulations. This Policy describes:`}
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>The types of information we may collect from you or that you may provide</li>
            <li>Our practices for collecting, using, maintaining, protecting, and disclosing that information</li>
          </ul>
          <p>
            By accessing or using our Service, you agree to this Policy. If you do not agree, please do not use our Service.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
          <h3 className="text-xl font-semibold mb-2">2.1 Personal Information</h3>
          <p className="mb-4">
            We collect several types of information from and about users in Pakistan, including:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Contact information (name, email, phone number, Pakistani address)</li>
            <li>Account credentials (username, password)</li>
            <li>Payment information (credit card details, mobile wallet information)</li>
            <li>CNIC verification for seller accounts</li>
            <li>Transaction history</li>
            <li>Communications with us</li>
          </ul>

          <h3 className="text-xl font-semibold mb-2">2.2 Non-Personal Information</h3>
          <p className="mb-4">
            We automatically collect certain information when you visit our Service:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>IP address and device information</li>
            <li>Browser type and version</li>
            <li>Pages visited and time spent</li>
            <li>Search queries</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
          <p className="mb-4">
            We use the information we collect for various purposes compliant with Pakistani laws:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>To provide and maintain our Service for Pakistani users</li>
            <li>To process transactions in Pakistani Rupees (PKR)</li>
            <li>To personalize your experience according to Pakistani market preferences</li>
            <li>To improve our Service for the Pakistani user base</li>
            <li>To communicate with you in Urdu/English as preferred</li>
            <li>To detect and prevent fraud according to Pakistani cyber laws</li>
            <li>To comply with legal obligations under Pakistani regulations</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">4. Information Sharing</h2>
          <p className="mb-4">
            We may share your information in the following circumstances:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>
              <strong>With verified Pakistani sellers/buyers:</strong> Only information necessary to complete transactions
            </li>
            <li>
              <strong>Pakistani service providers:</strong> Payment processors, hosting providers operating in Pakistan
            </li>
            <li>
              <strong>Legal requirements:</strong> When required by Pakistani law enforcement agencies
            </li>
            <li>
              <strong>Business transfers:</strong> Only to entities agreeing to comply with this Policy
            </li>
          </ul>
          <p>
            We do not sell your personal information to third parties or transfer it outside Pakistan without consent.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">5. Data Security</h2>
          <p className="mb-4">
            We implement Pakistan-compliant security measures to protect your information:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>SSL encryption for all data transmission</li>
            <li>Servers located in Pakistan with restricted access</li>
            <li>Regular security audits by Pakistani cybersecurity firms</li>
            <li>CNIC verification for sensitive transactions</li>
          </ul>
          <p>
            While we implement these measures, no Internet transmission is 100% secure. We cannot guarantee absolute security.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">6. Your Rights Under Pakistani Law</h2>
          <p className="mb-4">
            You have certain rights regarding your personal information:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>
              <strong>Access:</strong> Request a copy of your data we hold
            </li>
            <li>
              <strong>Correction:</strong> Update inaccurate information
            </li>
            <li>
              <strong>Deletion:</strong> Request deletion of your data, subject to legal requirements
            </li>
            <li>
              <strong>Opt-out:</strong> Unsubscribe from marketing communications
            </li>
            <li>
              <strong>Portability:</strong> Request transfer of your data to another service
            </li>
          </ul>
          <p>
            To exercise these rights, contact us at privacy@trustsell.pk.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">7. Cookies and Tracking</h2>
          <p className="mb-4">
            We use cookies and similar technologies to:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Remember your preferences and location settings</li>
            <li>Analyze Pakistani user traffic patterns</li>
            <li>Deliver relevant advertisements for Pakistani market</li>
          </ul>
          <p>
            You can control cookies through your browser settings. Our cookie banner allows granular control.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">8. Childrens Privacy</h2>
          <p>
            Our Service is not intended for children under 18 as per Pakistani laws. We do not knowingly collect personal information from children under 18.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">9. Changes to This Policy</h2>
          <p>
            We may update this Policy periodically. We will notify Pakistani users of significant changes through SMS/email and by posting the new Policy on our Service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
          <p>
            For questions about this Policy or our privacy practices, contact us at:
            <br />
            Privacy Officer
            <br />
            Trust Sell Pakistan
            <br />
            123 Main Commercial Area, Block 6
            <br />
            Gulshan-e-Iqbal, Karachi, Pakistan
            <br />
            Email: privacy@trustsell.pk
            <br />
            Phone: +92 307 2263208
            <br />
            UAN: 111-787-873 (TRUST-SELL)
          </p>
        </section>
      </div>
    </div>
    <Footer/>
    </div>
  );
}