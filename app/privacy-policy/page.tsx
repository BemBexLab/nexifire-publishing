import PageHero from "@/components/PageHero";
import { PageStructuredData } from "@/components/StructuredData";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy | NexiFire Publishing",
  description:
    "Read NexiFire Publishing’s Privacy Policy to learn how we collect, use, protect, and manage information when you use our website and services.",
  path: "/privacy-policy",
});

const page = () => {
  return (
    <section className="overflow-x-hidden">
      <PageStructuredData path="/privacy-policy" />
      <PageHero eyebrow="Nexifire Publishing" title="Privacy Policy" />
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

              <div className="space-y-5">
                <p>
                  At NexiFire Publishing, we handle a lot of personal and
                  creative material, manuscripts, project details, and contact
                  information, and we take that responsibility seriously. This
                  page explains what we collect, why we collect it, and how you
                  can control it.
                </p>
                <p>
                  By using our website or services, you&apos;re agreeing to the
                  practices outlined below.
                </p>
              </div>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  What We Collect
                </h2>
                <ul className="list-disc space-y-3 pl-6 marker:text-[#ff5b01]">
                  <li>
                    Basic contact details: your name, email address, and phone
                    number
                  </li>
                  <li>
                    Project details: information about your manuscript, book, or
                    the publishing service you&apos;re working with us on
                  </li>
                  <li>
                    Payment information: if you&apos;re a paying client, we
                    collect what&apos;s needed to process billing
                  </li>
                  <li>
                    Correspondence: messages, emails, or calls exchanged between
                    you and our team
                  </li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  How We Collect It
                </h2>
                <p>
                  Most of what we know about you, you&apos;ve told us directly,
                  through a quote request, an intake form, an email, or a phone
                  call. We may also collect some information automatically
                  through cookies when you browse our website, and naturally
                  through the course of working on your project together.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  Why We Collect It
                </h2>
                <p>We use your information to:</p>
                <ul className="list-disc space-y-3 pl-6 marker:text-[#ff5b01]">
                  <li>
                    Deliver the publishing, editing, ghostwriting, design, or
                    marketing service you&apos;ve engaged us for
                  </li>
                  <li>Keep you updated on your project&apos;s progress</li>
                  <li>Respond to questions and provide support</li>
                  <li>Meet our legal and regulatory obligations</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  How We Protect It
                </h2>
                <p>
                  We take reasonable administrative, technical, and physical
                  steps to keep your information secure, including working
                  through secure servers, limiting internal access to only the
                  team members who need it, and using encryption where
                  appropriate. No system is perfectly immune to risk, but we
                  treat your data the way we&apos;d want ours treated.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  Who We Share It With
                </h2>
                <p>
                  We don&apos;t sell or rent your information to anyone. The
                  only times your information may be shared are:
                </p>
                <ul className="list-disc space-y-3 pl-6 marker:text-[#ff5b01]">
                  <li>
                    With service providers who help us operate, like payment
                    processors, and only under confidentiality obligations
                  </li>
                  <li>
                    When required by law, or to protect our legal rights or
                    someone&apos;s safety
                  </li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  Your Rights
                </h2>
                <p>Depending on where you live, you may be able to:</p>
                <ul className="list-disc space-y-3 pl-6 marker:text-[#ff5b01]">
                  <li>
                    Ask to see or correct the information we hold about you
                  </li>
                  <li>Request that we delete it</li>
                  <li>Opt out of certain uses of your data</li>
                  <li>
                    File a complaint with a relevant data protection authority
                    if you feel your rights weren&apos;t respected
                  </li>
                </ul>
                <p>
                  To do any of the above, just reach out using the contact
                  details below.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  Contact Us
                </h2>
                <div className="space-y-2">
                  <p>Email: contact@nexifirepublishing.com</p>
                  <p>
                    Address: 1221 Brickell Ave, Miami, FL 33131, United States
                  </p>
                </div>
                <p>
                  We aim to respond to any privacy-related questions promptly.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.035em] text-[#2f2b28] sm:text-3xl">
                  Text Messages (SMS)
                </h2>
                <p>
                  If you give us your phone number, you&apos;re opting in to
                  receive service-related texts from NexiFire Publishing, things
                  like booking confirmations, reminders, and support replies.
                  Standard message and data rates from your carrier may apply.
                </p>
                <p>
                  You can opt out anytime by texting &quot;STOP&quot; to any
                  message we send, and we&apos;ll confirm your opt-out. To opt
                  back in later, text &quot;UNSTOP.&quot; Need help? Text
                  &quot;HELP&quot; or email us at
                  contact@nexifirepublishing.com.
                </p>
                <p>
                  We are not responsible for messages delayed or undelivered due
                  to carrier issues.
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
