/**
 * Copy for the landing page. Edit here, not in page.tsx.
 * Anything in [square brackets] is a placeholder waiting for the real detail; it renders as plain text, never as a link.
 * Every claim here describes something the product does today (see README "Features"). Keep it that way: no invented numbers.
 */

export type Founder = { name: string; role: string; photo: string; photoAlt: string; note: string };

/** Exam patterns the CBT engine ships as presets (packages/contracts/src/exams.ts). */
export const examPatterns = ["NTA-style: JEE Main and NEET pattern, +4 / −1", "Private-university MCQ", "Practice sets by topic"];

export const steps = [
  {
    title: "Upload the paper",
    body: "Drop in the Word or PDF question paper you already have. It is virus-scanned and split into questions, options and answer keys.",
  },
  {
    title: "Review and publish",
    body: "Check each question beside its source page, fix anything flagged, then set the marking and assign the test to your batches.",
  },
  {
    title: "Results follow on their own",
    body: "Students sit a timed test on an exam-style screen. Scores, ranks, topic analysis and PDF reports arrive automatically, and parents are told.",
  },
];

export const features = [
  { icon: "trophy", title: "Ranks and percentiles", body: "Test and batch ranks with percentiles the moment results are released." },
  { icon: "file", title: "PDF result reports", body: "Section-wise marks, topic strengths and the next topics to revise, ready to share." },
  { icon: "calendar", title: "Attendance", body: "Mark present, absent or late per batch. Absences notify the student and parents." },
  { icon: "message", title: "Teacher feedback", body: "Write a note to a student; they and their linked parents can read it straight away." },
  { icon: "target", title: "Practice by topic", body: "Students practise their weak topics. Answers are checked on the server, so keys never leak." },
  { icon: "book", title: "Syllabus tracking", body: "Exam, subject, unit, chapter and topic, with progress for every batch." },
] as const;

export const vision = {
  title: "A sankalp for every student.",
  body: "Tests that feel like the real exam, results the same evening, and a clear next step for every child.",
};

export const founders: Founder[] = [
  {
    name: "Aayushi Thuteja",
    role: "Founder",
    photo: "/team/founder-1.webp",
    photoAlt: "Aayushi Thuteja, founder of Sankaalp",
    note: "Building real exam practice for every coaching institute.",
  },
];

/** The founder's letter on the landing page. Draft wording: confirm with Aayushi before it goes live. */
export const founderMessage = {
  heading: "A note from our founder",
  paragraphs: [
    "Students give up months of evenings for a few hours in an exam hall, yet many walk in without ever sitting a test that feels like the real one.",
    "I started Sankaalp so every coaching institute can give its students that practice, with an honest result the same day. A sankalp is a promise you make to yourself. Our work is to help you keep it.",
  ],
  signOff: "Aayushi Thuteja",
  signOffRole: "Founder, Sankaalp",
};

export const faqs = [
  {
    q: "What kind of question papers can we upload?",
    a: "Word (.docx) and PDF papers, including ones with equations. Each question is extracted with a confidence mark, and a paper cannot be approved while it has an open flag or a missing answer key.",
  },
  {
    q: "What happens if the internet drops during a test?",
    a: "Nothing is lost. Answers are saved in the browser and sync the moment the connection returns. The timer runs on the server, so a refresh or a second tab cannot add time.",
  },
  {
    q: "Which exam patterns and marking schemes are supported?",
    a: "An NTA-style pattern with +4 / −1 marking for JEE Main and NEET preparation, a private-university MCQ pattern, and practice sets. Numeric answers with tolerance and multi-correct questions are supported too.",
  },
  {
    q: "Do students need to install anything?",
    a: "No. Students, teachers, parents and admins all use Sankaalp in a web browser with their own login.",
  },
  {
    q: "Can parents follow their child's progress?",
    a: "Yes. A linked parent sees results, attendance, teacher feedback and syllabus progress, and is notified when results are released.",
  },
  {
    q: "Is our institute's data kept private?",
    a: "Every institute's data is sealed off by the database itself, every change is written to an audit log nobody can edit, and each build is tested by attacking every endpoint as another institute.",
  },
  {
    q: "How do we get started?",
    a: "Register your institute and our team approves it. Then add your batches, import students from a CSV file, and upload your first paper.",
  },
];

export const contact = {
  title: "Talk to us.",
  body: "Run a coaching institute and want to try Sankaalp with your own batches? Tell us about your students and exams, and we will set up a pilot.",
  email: "[hello@sankaalp.in]",
  phone: "[+91 00000 00000]",
  /** Digits only, with country code, for the wa.me link. Leave empty to hide WhatsApp. */
  whatsapp: "",
  city: "[City, India]",
  hours: "Monday to Saturday, 10:00 to 19:00 IST",
};
