export const player = {
  name: "Emma Johnson",
  initials: "EJ",
  position: "Center back",
  classYear: "Class of 2028",
  season: "Sophomore plan",
  status: "On track",
};

export const overview = {
  planProgress: 62,
  targetPrograms: 14,
  positionNote: "with a center back need",
  coachesContacted: 8,
  coachReplies: 3,
  budgetSpent: 1840,
  budgetTotal: 3000,
};

export type TimelineStatus = "done" | "current" | "upcoming";

export const timeline: {
  when: string;
  action: string;
  status: TimelineStatus;
}[] = [
  {
    when: "Week 1",
    action: "Fit profile built: level, position, academics, budget",
    status: "done",
  },
  {
    when: "Week 2",
    action: "Target list: 14 programs with a center back need",
    status: "done",
  },
  {
    when: "Month 1",
    action: "Film cut and first outreach wave to 8 coaches",
    status: "done",
  },
  {
    when: "Month 2",
    action: "One ID camp booked — two skipped, $700 saved",
    status: "current",
  },
  {
    when: "Month 3",
    action: "Follow-ups timed to each program's calendar",
    status: "upcoming",
  },
];

export type SchoolFit = "Strong" | "Match" | "Stretch" | "Watch";
export type OutreachStatus = "Replied" | "Opened" | "Film sent" | "Not contacted";

export const schools: {
  name: string;
  division: string;
  need: string;
  fit: SchoolFit;
  status: OutreachStatus;
}[] = [
  {
    name: "Westfield University",
    division: "D1",
    need: "High need · CB",
    fit: "Strong",
    status: "Replied",
  },
  {
    name: "Carleton State",
    division: "D2",
    need: "Medium need · CB",
    fit: "Strong",
    status: "Opened",
  },
  {
    name: "Bryn Hollow College",
    division: "D3",
    need: "High need · CB",
    fit: "Match",
    status: "Replied",
  },
  {
    name: "Lakeshore State",
    division: "D1",
    need: "Medium need · CB",
    fit: "Stretch",
    status: "Film sent",
  },
  {
    name: "Piedmont College",
    division: "D3",
    need: "High need · CB",
    fit: "Match",
    status: "Film sent",
  },
  {
    name: "Northgate University",
    division: "D2",
    need: "Low need · CB",
    fit: "Watch",
    status: "Not contacted",
  },
];

export const outreach: {
  coach: string;
  school: string;
  update: string;
  next: string;
  due: string;
}[] = [
  {
    coach: "Coach Alvarez",
    school: "Westfield University",
    update: "Replied — wants spring film",
    next: "Send spring highlight cut",
    due: "Jul 9",
  },
  {
    coach: "Coach Ross",
    school: "Bryn Hollow College",
    update: "Replied — invited campus visit",
    next: "Confirm a visit window",
    due: "Jul 15",
  },
  {
    coach: "Coach Whitman",
    school: "Carleton State",
    update: "Opened — no reply yet",
    next: "Follow-up email, template ready",
    due: "Jul 11",
  },
  {
    coach: "Coach Danner",
    school: "Lakeshore State",
    update: "Film sent Jul 2",
    next: "Wait, then nudge if quiet",
    due: "Jul 16",
  },
];

export const weekTasks: { text: string; due?: string; done: boolean }[] = [
  { text: "Film cut sent to Westfield staff", done: true },
  { text: "Register: Coastal ID Camp — verified worth it", due: "Jul 8", done: false },
  { text: "Send follow-up to Carleton State", due: "Jul 11", done: false },
  { text: "Update GPA and transcript on profile", due: "Jul 12", done: false },
];

export type CampVerdict = "Worth it" | "Skip";

export const camps: {
  name: string;
  price: number;
  verdict: CampVerdict;
  reason: string;
}[] = [
  {
    name: "Coastal ID Camp",
    price: 425,
    verdict: "Worth it",
    reason: "Three target-program coaches on staff, all with a 2028 CB need.",
  },
  {
    name: "Summit Elite Showcase",
    price: 475,
    verdict: "Skip",
    reason: "Revenue day — 400+ attendees, no CB need among attending programs.",
  },
  {
    name: "Metro Winter Camp",
    price: 250,
    verdict: "Skip",
    reason: "No target-program staff attending this session.",
  },
];

export const campSavings = 725;

export const budgetItems: { label: string; amount: number }[] = [
  { label: "Spring showcase travel", amount: 640 },
  { label: "Coastal ID Camp", amount: 425 },
  { label: "Club guest-play fees", amount: 340 },
  { label: "Film & editing", amount: 260 },
  { label: "Recruiting profile & misc", amount: 175 },
];
