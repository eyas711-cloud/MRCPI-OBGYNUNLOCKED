// Bump this whenever the enrolment conditions change; every active student is asked to re-accept.
export const TERMS_VERSION = "2026-12-22-r2";

export const COURSE_FEE_LABEL = "2,000 SAR (or the equivalent of 550 USD)";
export const EXTENSION_FEE_LABEL = "1,000 SAR or the equivalent of 275 USD";
export const COURSE_DURATION_LABEL = "9 to 10 weeks";

export const ENROLMENT_CONDITIONS: { title: string; body: string }[] = [
  {
    title: "Examination dates",
    body:
      "MRCPI-OBGYN Unlocked is independent of the Royal College of Physicians of Ireland (RCPI). Examination dates are set by the College and may be postponed or changed. We are not responsible for any postponement or change of an examination date by the RCPI.",
  },
  {
    title: "Course duration and extension",
    body: `The course fee is ${COURSE_FEE_LABEL}, and course access runs for ${COURSE_DURATION_LABEL} from the first live session held by Dr. Einas Diab. If you need access beyond that period, whether because of an examination delay or by your own choice, an extension fee of 50% of the total course fee (${EXTENSION_FEE_LABEL}) applies.`,
  },
  {
    title: "Refunds",
    body:
      "Course fees are non-refundable once access to course content has been granted. This includes cases where the RCPI postpones or changes an examination date, and cases where you choose not to sit, or are unable to sit, the examination.",
  },
];
