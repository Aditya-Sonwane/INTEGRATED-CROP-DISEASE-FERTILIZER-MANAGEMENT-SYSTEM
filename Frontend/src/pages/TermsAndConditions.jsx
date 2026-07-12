import React from "react";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-green-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8 md:p-12">
        <h1 className="text-4xl font-extrabold text-green-900 mb-2">Terms & Conditions</h1>
        <p className="text-sm text-gray-500 mb-8 border-b pb-4">Effective Date: April 30, 2026</p>

        <section className="space-y-8 text-gray-700 leading-relaxed">
          <p>
            Welcome to <strong>AgroAI</strong>. By accessing our website and using our dashboard, you agree to comply with the following terms.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-3">Use of Service</h2>
            <ul className="list-disc pl-5 space-y-3">
              <li>AgroAI provides AI-driven suggestions for farming. These recommendations are based on data models and should be used as a supportive tool, not as a replacement for professional agronomic advice.</li>
              <li>You agree to provide accurate information when using the Crop, Fertilizer, and Disease detection features.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-3">User Accounts</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>You are responsible for maintaining the confidentiality of your account and password.</li>
              <li>You must notify us immediately of any unauthorized use of your account.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-3">Intellectual Property</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>All content, logos, and AI algorithms on this site are the property of AgroAI.</li>
              <li>You retain ownership of the specific images you upload, but grant AgroAI a license to use them to provide and improve our services.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-3">Limitation of Liability</h2>
            <p>
              AgroAI is provided "as is." While we strive for high accuracy in disease detection and crop recommendations, we are not liable for any crop loss, financial loss, or damages resulting from the use of our suggestions. Farming involves natural variables beyond the control of AI.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-3">Termination</h2>
            <p>
              We reserve the right to terminate or suspend access to our dashboard immediately, without prior notice, for conduct that we believe violates these Terms.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}