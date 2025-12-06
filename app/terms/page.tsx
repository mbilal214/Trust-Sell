"use client";

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Terms of Use</h1>
        <p className="text-xl text-gray-600">
          Last Updated: June 1, 2025
        </p>
      </div>

      <div className="prose max-w-none">
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="mb-4">
             {`By accessing or using the Trust Sell platform ("Service"), you agree to be bound by these Terms of Use ("Terms"). If you do not agree to all of these Terms, do not use our Service.`}
          </p>

          <p>
            We may modify these Terms at any time, and such modifications shall be effective immediately upon posting. 
            Your continued use of the Service after modifications constitutes your acceptance of the modified Terms.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
          <p className="mb-4">
            Trust Sell provides an online marketplace that allows users to buy and sell various goods and services in Pakistan. 
            We are not directly involved in transactions between buyers and sellers and have no control over the quality, 
            safety, or legality of items advertised.
          </p>
          <p>
            The Service is available only to individuals who can form legally binding contracts under Pakistani law.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">3. User Responsibilities</h2>
          <h3 className="text-xl font-semibold mb-2">3.1 General Conduct</h3>
          <p className="mb-4">
            You agree not to use the Service to:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Post false, inaccurate, misleading, defamatory, or libelous content</li>
            <li>Violate any Pakistani laws or regulations</li>
            <li>Infringe upon any third partys rights</li>
            <li>Distribute viruses or any other technologies that may harm Trust Sell or users</li>
            <li>Sell prohibited items as per Pakistani law</li>
          </ul>

          <h3 className="text-xl font-semibold mb-2">3.2 Buying and Selling</h3>
          <p className="mb-4">
            As a seller, you are responsible for the accuracy of your listings and for fulfilling transactions according to Pakistani consumer protection laws. 
            As a buyer, you are responsible for reading the full item listing before making a purchase.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">4. Fees and Payments</h2>
          <p className="mb-4">
            Joining and browsing Trust Sell is free. We charge fees for certain services, such as when you list an item for sale. 
            All fees are stated in Pakistani Rupees (PKR) and are exclusive of applicable taxes.
          </p>
          <p>
            You are responsible for paying all applicable taxes under Pakistani law associated with using our Service.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">5. Privacy</h2>
          <p>
            Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your personal information in compliance with Pakistans data protection regulations.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">6. Limitation of Liability</h2>
          <p className="mb-4">
            Trust Sell will not be liable for any lost profits or any consequential, exemplary, incidental, indirect, 
            or special damages arising from:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Your use or inability to use our Service</li>
            <li>Unauthorized access to or alteration of your transmissions</li>
            <li>Statements or conduct of any third party on the Service</li>
            <li>Any other matter relating to the Service</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">7. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of Pakistan. Any disputes arising 
            under these Terms shall be subject to the exclusive jurisdiction of the courts of Karachi.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">8. Contact Information</h2>
          <p>
            If you have any questions about these Terms, please contact us at help@trustsell.com or at our registered office:
            Trust Sell Pakistan, 123 Main Commercial Area, Block 6, Gulshan-e-Iqbal, Karachi, Pakistan.
          </p>
        </section>
      </div>
    </div>
  );
}