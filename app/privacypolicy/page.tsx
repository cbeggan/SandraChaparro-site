import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

const Mail = () => <a href={`mailto:${site.email}`} className="text-teal-dark underline">{site.email}</a>;

export default function Privacy() {
  return (
    <section className="py-20">
      <div className="container-x max-w-3xl space-y-5 text-ink/85">
        <h1 className="text-4xl md:text-5xl">Privacy Policy</h1>
        <p>We receive, collect and store any information you enter on our website or provide us in any other way. In addition, we collect the Internet protocol (IP) address used to connect your computer to the Internet; login; e-mail address; password; computer and connection information and purchase history. We may use software tools to measure and collect session information, including page response times, length of visits to certain pages, page interaction information, and methods used to browse away from the page. We also collect personally identifiable information (including name, email, password, communications); payment details (including credit card information), comments, feedback, product reviews, recommendations, and personal profile.</p>
        <p>When you conduct a transaction on our website, as part of the process, we collect personal information you give us such as your name, address and email address. Your personal information will be used for the specific reasons stated above only.</p>
        <p>We collect such Non-personal and Personal Information for the following purposes:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>To provide and operate the Services;</li>
          <li>To provide our Users with ongoing customer assistance and technical support;</li>
          <li>To be able to contact our Visitors and Users with general or personalized service-related notices and promotional messages;</li>
          <li>To create aggregated statistical data and other aggregated and/or inferred Non-personal Information, which we or our business partners may use to provide and improve our respective services;</li>
          <li>To comply with any applicable laws and regulations.</li>
        </ul>
        {/* Updated from the Wix version: the site is no longer hosted on Wix. */}
        <p>Our website is hosted on Vercel. Messages sent through our contact form are delivered to us by email through Web3Forms, and appointment bookings are handled by Calendly. These providers process your data on secure servers on our behalf.</p>
        <p>We may contact you to notify you regarding your account, to troubleshoot problems with your account, to resolve a dispute, to collect fees or monies owed, to poll your opinions through surveys or questionnaires, to send updates about our company, or as otherwise necessary to contact you to enforce our User Agreement, applicable national laws, and any agreement we may have with you. For these purposes we may contact you via email, telephone, text messages, and postal mail.</p>
        <p>If you don’t want us to process your data anymore, please send us an email to: <Mail /></p>
        <p>We reserve the right to modify this privacy policy at any time, so please review it frequently. Changes and clarifications will take effect immediately upon their posting on the website. If we make material changes to this policy, we will notify you here that it has been updated, so that you are aware of what information we collect, how we use it, and under what circumstances, if any, we use and/or disclose it.</p>
        <p>If you would like to: access, correct, amend or delete any personal information we have about you, you are invited to contact us at <Mail /></p>
      </div>
    </section>
  );
}
