'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function TC() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-36 bg-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            href="/sanskriti"
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors duration-300 group"
          >
            <svg
              className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="font-satoshi-medium">Back to Sanskriti</span>
          </Link>
        </div>

        <h1 className="text-4xl md:text-5xl font-marcellus text-heading text-center mb-12">
          Terms and Conditions
        </h1>

        <p className="text-lg text-primary-text font-satoshi-regular mb-8 leading-relaxed">
          I am over the age of 18 and I hereby certify the following consent as parent and/or guardian:
        </p>

        <ul className="space-y-4 mb-8">
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            My children/wards are physically fit and have received medical clearance to participate in Sanskriti.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            In consideration of my children&apos;s application to participate in Sanskriti being accepted, I, on behalf of
            myself, my children, heirs and assigns, and my estate, hereby waive and forever discharge
            Bal-Mukund/Sanskriti/JKYog, its parent&apos;s organization, sponsors, organizers, affiliates, as well as all
            their agents and employees from any and all claims that may accrue as a result of my and my children&apos;s
            participation.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            Organizers reserve the right to deny the registration if there are any scheduling conflicts. In case denied
            participants will be notified and the registration fee will be refunded completely.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            Organizers reserve the right to cancel a planned contest; decisions will be made based on the number of
            registrations. In case an event is canceled, registrants will be notified and the registration fee will be
            refunded completely.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            Apart from the above 2 terms, the registration fee for contests is non-refundable and non-transferable.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            The final schedule for all the contests will be notified by the third week of Jan 2026.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            All ONSTAGE participants should check-in for their onstage contests at least 1 hour prior to the start time
            of their contest.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            All OFFSTAGE participants should check in for their offstage contests 30 mins prior to the start time of
            their contest.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            We reserve the right to refuse if there is a late check-in for the onstage & offstage contests.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            We reserve the right to change the timing of the contests.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            You grant the Bal-Mukund/Sanskriti/JKYog permission to reproduce, publish, circulate copyright or otherwise
            use any and all photographs and/or videotape of me and/or my family, taken at Sanskriti, for its use in
            social media, marketing materials, etc.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            For all group contests, the winning group(s) will get one trophy per group and medals for each participant
            in the group.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            Age-appropriate groups may vary based on the actual number of registrations. Groups (age-appropriate) will
            be finalized after Jan 10th 2026 for on-stage and off-stage contests.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            Winners are dependent on the number of entries in each contest category.
          </li>
          <li className="text-primary-text font-satoshi-regular leading-relaxed">
            The organization reserves the right to disqualify an entry if it does not comply with the organization&apos;s
            mission and principles.
          </li>
          <li className="leading-relaxed font-satoshi-regular text-primary-text">
            The Judge&apos;s and/or Organizers decision is final and is irrevocable in all contests conducted during
            Sanskriti.
          </li>
        </ul>

        <p className="text-lg text-primary-text font-satoshi-regular leading-relaxed pt-8 border-t border-primary/10">
          By registering, you are agreeing to the terms mentioned above and agree to the rules of the contest as
          mentioned on the website.
        </p>
      </div>
    </div>
  );
}

