/**
 * Copy for the landing page. Edit here, not in page.tsx.
 * Anything in [square brackets] is a placeholder waiting for the real detail; it renders as plain text, never as a link.
 * Every claim here describes something the product does today (see README "Features"). Keep it that way: no invented numbers.
 */

export type Founder = { name: string; role: string; photo: string; photoAlt: string; note: string };

/** Navigation anchors on the landing page. */
export const navLinks = [
  ["#how-it-works", "How it works"],
  ["#features", "Features"],
  ["#team", "Team"],
  ["#faq", "FAQ"],
  ["#contact", "Contact"],
] as const;

export const heroPoints = ["No installs for students", "Autosaves offline", "Results the same day"];

export const facts = [
  ["+4 / −1", "NTA-style marking built in"],
  ["3", "Exam patterns as presets"],
  ["5-state", "Question palette, like the real exam"],
  ["4 roles", "Admin, teacher, student, parent"],
] as const;

export const tickerItems = [
  "NTA-style +4 / −1 marking", "Server-run timer", "Offline autosave", "Strict full-screen mode", "Word and PDF import",
  "Ranks and percentiles", "PDF result reports", "Parent alerts", "Attendance", "Teacher feedback",
  "Practice by topic", "Syllabus tracking", "Row-level security", "Insert-only audit log",
];

/** The flow on the landing page: three things people do, then the result that follows on its own. */
export const flow = [
  {
    icon: "upload",
    title: "Upload the paper",
    body: "Drop in the Word or PDF paper you already use.",
    points: ["Virus-scanned on arrival", "Split into questions and options", "Answer keys picked up"],
  },
  {
    icon: "review",
    title: "Review and publish",
    body: "Check each question beside its source page.",
    points: ["Unsure extractions are flagged", "Marking set: +4 / −1 or your own", "Assigned to your batches"],
  },
  {
    icon: "exam",
    title: "Students sit the test",
    body: "A full-screen exam that behaves like the real one.",
    points: ["Timer runs on the server", "Answers autosave offline", "Submitted on time, every time"],
  },
] as const;

export const flowOutcome = {
  title: "Results the same day",
  body: "Graded, ranked and delivered without a spreadsheet.",
  audiences: [
    ["Students", "Score, rank and weak topics"],
    ["Parents", "Report and an alert"],
    ["Teachers", "Batch-wide analysis"],
  ],
} as const;

export const examFacts = [
  ["Server timer", "The clock lives on the server, so a refresh or a second tab cannot buy time."],
  ["Autosave offline", "Answers queue in the browser and sync the moment the connection returns."],
  ["Strict mode", "Leaving full screen is logged as an incident the teacher can review."],
] as const;

export const sealed = [
  ["Row-level security", "Every tenant table is filtered by the database itself, not by application code."],
  ["Insert-only audit log", "Changes are recorded by triggers that nobody can edit or delete."],
  ["Attacked in every build", "A test calls every endpoint as another institute and expects to be refused."],
] as const;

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
    name: "Aayushi Thutheja",
    role: "Founder",
    photo: "/team/founder-1.webp",
    photoAlt: "Aayushi Thutheja, founder of Sankaalp",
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
  signOff: "Aayushi Thutheja",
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
  email: "aayushithutheja@sankaalp.in",
  phone: "+91 93712 76111",
  /** Digits only, with country code, for the wa.me link. Leave empty to hide WhatsApp. */
  whatsapp: "",
  city: "Nagpur, Maharashtra, India",
  hours: "Monday to Saturday, 10:00 to 19:00 IST",
};

/**
 * The thin offer bar above the header. Keep it to the pilot terms you actually offer (for example add "free" or a
 * duration here only once that is decided). Set `show: false` to hide it.
 */
export const pilotOffer = {
  show: true,
  label: "Pilot",
  text: "Try Sankaalp with your own batches. Tell us about your exams and we will set up the pilot with you.",
  cta: "Book a pilot",
};
