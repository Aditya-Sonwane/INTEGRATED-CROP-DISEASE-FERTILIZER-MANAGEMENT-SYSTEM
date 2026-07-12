import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-green-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8 md:p-12">
        <h1 className="text-4xl font-extrabold text-green-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8 border-b pb-4">Last Updated: April 30, 2026</p>

        <section className="space-y-8 text-gray-700 leading-relaxed">
          <p>
            At <strong>AgroAI</strong>, we are committed to protecting your privacy. This policy explains how we collect, use, and safeguard your information when you use our smart farming services.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-3">Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-3">
              <li><strong>Account Information:</strong> When you sign up, we collect your name, email address, and login credentials.</li>
              <li><strong>Agricultural Data:</strong> To provide recommendations, we process data you provide regarding crop types, soil conditions, and fertilizer usage.</li>
              <li><strong>Image Data:</strong> For our Disease Detection feature, we process the images you upload to identify plant pathologies.</li>
              <li><strong>Usage Data:</strong> We may collect information on how you interact with our dashboard to improve our AI models.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-3">How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To provide personalized crop and fertilizer recommendations.</li>
              <li>To analyze uploaded images for disease detection.</li>
              <li>To maintain and improve the performance of the AgroAI platform.</li>
              <li>To communicate important updates or provide support.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-3">Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your data from unauthorized access. Your uploaded images are used specifically for analysis and model training to improve accuracy for all users.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-3">Third-Party Sharing</h2>
            <p>
              We do not sell your personal data. We only share information with third-party services necessary for website hosting or analytics, provided they agree to keep this information confidential.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}