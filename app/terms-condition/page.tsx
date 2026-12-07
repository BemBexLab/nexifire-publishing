import PageHero from "@/components/PageHero";
import { PageStructuredData } from "@/components/StructuredData";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms & Conditions | NexiFire Publishing",
  description:
    "Review the Terms & Conditions for using the NexiFire Publishing website, services, content, and related publishing solutions.",
  path: "/terms-condition",
});

const page = () => {
  return (
    <section className="overflow-x-hidden">
      <PageStructuredData path="/terms-condition" />
      <PageHero eyebrow="Nexifire Publishing" title="Terms & Condition" />
      <main className="relative isolate overflow-hidden bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-24">
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-[-120px] -z-10 h-[420px] w-[420px] rounded-full bg-[#ff5b01]/10 blur-3xl"
        /> */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[460px] w-[460px] rounded-full bg-[#b24002]/[0.07] blur-3xl"
        />

        <div className="mx-auto w-full max-w-[1120px]">
          <article className="relative overflow-hidden rounded-[28px] border border-[#eaded4] bg-white px-6 py-8 shadow-[0_18px_50px_rgba(77,42,15,0.08)] sm:px-10 sm:py-12 lg:px-16 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-90px] top-[-90px] h-[240px] w-[240px] rounded-full border-[28px] border-[#ff5b01]/[0.07]"
            />

            <div className="relative space-y-10 text-base leading-[1.8] text-[#625d59] sm:text-lg">
              <p className="text-sm font-medium text-[#8a817a] sm:text-base">
                Last revised: <time dateTime="2026-12-07">December 7, 2026</time>
              </p>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  1. Agreeing to These Terms
                </h2>
                <p>
                  By using this website or engaging NexiFire Publishing
                  (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;) for any
                  service, you&apos;re agreeing to these Terms &amp; Conditions.
                  If something here doesn&apos;t work for you, please don&apos;t
                  use our Services, and feel free to reach out with questions
                  before you commit to anything.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  2. Updates to These Terms
                </h2>
                <p>
                  We may revise these Terms occasionally as our services or
                  legal obligations evolve. Any update will be reflected in the
                  &quot;Last Updated&quot; date above. Continuing to use our
                  Services after a change means you accept the revised Terms, so
                  it&apos;s worth checking back periodically.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  3. What We Offer
                </h2>
                <p>
                  NexiFire Publishing provides book publishing, ghostwriting,
                  editing, cover design, illustration, formatting, audiobook
                  production, translation, distribution, and marketing services.
                  References to &quot;Services&quot; throughout this document
                  cover everything we offer through our website and any related
                  platforms used to deliver your project.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  4. Text Messaging (SMS) Terms
                </h2>
                <p>
                  If you provide your phone number, you&apos;re consenting to
                  receive service-related SMS/MMS messages from NexiFire
                  Publishing, such as booking confirmations, reminders, and
                  support responses. Standard message and data rates from your
                  carrier may apply.
                </p>
                <p>
                  You can opt out anytime by replying &quot;STOP&quot; to any
                  message; we&apos;ll confirm the opt-out via SMS. To resume,
                  reply &quot;UNSTOP.&quot; Need help? Reply &quot;HELP&quot; or
                  email contact@nexifirepublishing.com.
                </p>
                <p>
                  We&apos;re not responsible for messages delayed or lost due to
                  carrier issues.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  5. Ownership &amp; Intellectual Property
                </h2>
                <p>
                  Everything on our website, text, graphics, logos, and
                  branding, belongs to NexiFire Publishing or our licensors and
                  is protected under copyright and trademark law. You may not
                  copy, redistribute, or otherwise use this content without our
                  written permission.
                </p>
                <p>
                  Ownership of your project&apos;s deliverables: Once a project
                  is paid in full, ownership of the final deliverables transfers
                  entirely to you, the client, unless we&apos;ve agreed to
                  something different in writing. Until payment is complete,
                  NexiFire Publishing retains ownership of the work produced.
                </p>
                <p>
                  You&apos;re responsible for making sure your use of anything
                  we deliver complies with applicable copyright, IP, and privacy
                  laws. NexiFire Publishing isn&apos;t liable for claims of
                  infringement, defamation, or other legal issues arising from
                  how you use the final deliverables.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  6. Content You Share With Us
                </h2>
                <p>
                  If you send us content, manuscripts, photos, testimonials, or
                  anything else, through our website, email, SMS, or any other
                  channel, you&apos;re granting NexiFire Publishing a worldwide,
                  non-exclusive, royalty-free license to use, reproduce, and
                  reference that content in connection with delivering your
                  Services and, where relevant, our own marketing (we&apos;ll
                  always seek your consent before featuring your specific
                  project publicly).
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  7. Privacy
                </h2>
                <p>
                  Our Privacy Policy explains how we collect and handle your
                  personal information. Using our Services means you&apos;ve
                  read it and agree to it.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  8. No Guarantee of Information Accuracy
                </h2>
                <p>
                  We do their best to keep the information on our website and in
                  communications accurate and current, but we don&apos;t
                  guarantee it&apos;s complete or error-free. Any decisions you
                  make based on that information are at your own risk.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  9. Limits on Our Liability
                </h2>
                <p>
                  Creative work, ghostwriting, editing, design, and publishing
                  are inherently subjective, so we can&apos;t promise specific
                  outcomes like book sales, search rankings, or audience
                  reception. Results depend heavily on factors outside our
                  control.
                </p>
                <p>
                  By using our Services, you agree that NexiFire Publishing is
                  not liable for:
                </p>
                <ul className="list-disc space-y-3 pl-6 marker:text-[#ff5b01]">
                  <li>
                    Financial outcomes tied to your project (book sales,
                    royalties, marketing performance, etc.)
                  </li>
                  <li>
                    Any indirect, incidental, or consequential damages related
                    to your use of our Services, including lost profits or
                    opportunities
                  </li>
                </ul>
                <p>
                  To the fullest extent the law allows, NexiFire Publishing and
                  its team, officers, and partners won&apos;t be liable for
                  indirect, special, or punitive damages arising from your use
                  of our Services. Our total liability in any circumstance is
                  capped at the amount you actually paid us for the relevant
                  Service.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  10. Refunds
                </h2>
                <p>
                  We want you to be genuinely satisfied with your project, and
                  refunds are considered under these circumstances:
                </p>
                <p>
                  Unresolved dissatisfaction after revisions. If you&apos;ve
                  clearly communicated specific concerns during the revision
                  process and they weren&apos;t addressed, a partial refund may
                  be appropriate.
                </p>
                <p>
                  Repeated missed deadlines. If we miss agreed deadlines
                  multiple times without notice or a revised agreement, a
                  partial or full refund may be considered depending on the
                  impact.
                </p>
                <p>
                  Timely communication matters. Refund requests tied to quality
                  concerns need to be raised during the project, while
                  there&apos;s still a chance to fix them. A refund request that
                  arrives only after the project&apos;s been cancelled, with no
                  earlier mention of concerns, generally won&apos;t be approved.
                </p>
                <p>Refunds are not issued for:</p>
                <ul className="list-disc space-y-3 pl-6 marker:text-[#ff5b01]">
                  <li>
                    Scope or direction changes requested after work has already
                    begun
                  </li>
                  <li>Delays or indecision on the client&apos;s side</li>
                  <li>
                    Subjective preference changes that weren&apos;t part of the
                    original agreement
                  </li>
                  <li>
                    Reasons unrelated to actual quality or timeliness issues
                  </li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  11. Payments &amp; Disputes
                </h2>
                <p>
                  Payments are due according to the schedule agreed at project
                  start. If a payment dispute or chargeback arises, we&apos;ll
                  ask that you contact us directly so we can try to resolve it.
                  A chargeback alone does not automatically transfer ownership
                  of delivered work back to NexiFire Publishing. Ownership of
                  deliverables remains governed by Section 5 and any applicable
                  written project agreement. We reserve the right to pursue
                  remedies available under the agreement and applicable law for
                  unresolved payment disputes.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  12. No Return-on-Investment Promises
                </h2>
                <p>
                  We don&apos;t guarantee any specific return on investment.
                  Book sales, visibility, and audience response depend on market
                  conditions, reader behavior, and platform algorithms, none of
                  which we control.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  13. Governing Law
                </h2>
                <p>
                  These Terms are governed by the laws of the State of Florida,
                  without regard to conflict-of-law rules. Any disputes will
                  first go through mediation before either party pursues
                  litigation, and any legal proceedings will take place in the
                  state or federal courts of Florida. The prevailing party in
                  any dispute is entitled to recover reasonable attorneys&apos;
                  fees and costs.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  14. Contact Us
                </h2>
                <p>Questions about these Terms? Reach out:</p>
                <div className="space-y-2">
                  <p>Email: contact@nexifirepublishing.com</p>
                  <p>Number: (786) 530-5254</p>
                  <p>
                    Address: USA Office: 1221 Brickell Ave, Miami, FL 33131,
                    United States
                  </p>
                </div>
                <p>
                  By continuing to use our website and Services, you confirm
                  that you&apos;ve read, understood, and agree to these Terms
                  &amp; Conditions.
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>
    </section>
  );
};

export default page;
