import React from "react";
import { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy details for ${SITE_NAME}. Read about how we collect, process, and protect your information.`,
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "May 21, 2026";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-20 relative">
      {/* Background decorations */}
      <div className="absolute top-[15%] left-[10%] w-72 h-72 rounded-full bg-accent-purple/5 blur-3xl -z-10" />

      {/* Page Header */}
      <div className="mb-12 border-b border-border-default/45 pb-8">
        <h1 className="font-heading font-bold text-4xl md:text-5xl text-text-primary tracking-tight mb-4">
          Privacy <span className="gradient-text">Policy</span>
        </h1>
        <p className="text-text-secondary text-sm md:text-base">
          Last Updated: <span className="text-accent-purple font-semibold">{lastUpdated}</span>
        </p>
      </div>

      {/* Policy Details wrapped in custom prose classes */}
      <div className="prose-dark leading-relaxed font-body">
        <p>
          At <strong>{SITE_NAME}</strong>, accessible from <a href={SITE_URL}>{SITE_URL}</a>, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by {SITE_NAME} and how we use it.
        </p>

        <p>
          If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at <a href="mailto:hello@exploretooltech.com">hello@exploretooltech.com</a>.
        </p>

        <h2>1. Consent</h2>
        <p>
          By using our website, you hereby consent to our Privacy Policy and agree to its terms.
        </p>

        <h2>2. Information We Collect</h2>
        <p>
          The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
        </p>
        <ul>
          <li>
            <strong>Contact Form:</strong> If you contact us directly via our form or email, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.
          </li>
          <li>
            <strong>Server Logs:</strong> Like other websites, {SITE_NAME} follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.
          </li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <p>
          We use the information we collect in various ways, including to:
        </p>
        <ol>
          <li>Provide, operate, and maintain our website</li>
          <li>Improve, personalize, and expand our website columns</li>
          <li>Understand and analyze how you use our website</li>
          <li>Develop new products, services, features, and functionality</li>
          <li>Communicate with you, either directly or through one of our partners, for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes</li>
          <li>Process contact form requests and review submissions</li>
          <li>Find and prevent fraud</li>
        </ol>

        <h2>4. Cookies and Web Beacons</h2>
        <p>
          Like any other website, {SITE_NAME} uses "cookies". These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
        </p>

        <h2>5. Third-Party Privacy Policies</h2>
        <p>
          {SITE_NAME}'s Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options.
        </p>
        <p>
          You can choose to disable cookies through your individual browser options. To know more detailed information about cookie management with specific web browsers, it can be found at the browsers' respective websites.
        </p>

        <h2>6. GDPR Data Protection Rights</h2>
        <p>
          We want to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:
        </p>
        <ul>
          <li><strong>The right to access</strong> – You have the right to request copies of your personal data.</li>
          <li><strong>The right to rectification</strong> – You have the right to request that we correct any information you believe is inaccurate.</li>
          <li><strong>The right to erasure</strong> – You have the right to request that we erase your personal data, under certain conditions.</li>
          <li><strong>The right to restrict processing</strong> – You have the right to request that we restrict the processing of your personal data, under certain conditions.</li>
          <li><strong>The right to object to processing</strong> – You have the right to object to our processing of your personal data, under certain conditions.</li>
          <li><strong>The right to data portability</strong> – You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.</li>
        </ul>

        <h2>7. Children's Information</h2>
        <p>
          Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.
        </p>
        <p>
          {SITE_NAME} does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.
        </p>

        <h2>8. Contact Us</h2>
        <p>
          If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us at:
        </p>
        <p className="text-accent-cyan font-bold select-all">
          hello@exploretooltech.com
        </p>
      </div>
    </div>
  );
}
