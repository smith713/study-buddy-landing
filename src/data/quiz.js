/** The try-it quiz at the top of the page. `answer` is the index of the right choice. */
export const quiz = [
  {
    course: "Security+",
    question: "A text says your bank account is locked and to tap a link. What kind of attack is this?",
    choices: ["Smishing", "Tailgating", "Shoulder surfing"],
    answer: 0,
    why: "Smishing is phishing sent by text message. Skip the link and contact your bank yourself.",
  },
  {
    course: "A+",
    question: "Your laptop needs more memory. Which stick fits?",
    choices: ["DIMM", "SO-DIMM", "SATA"],
    answer: 1,
    why: "SO-DIMM is the small memory module made for laptops. Full-size DIMMs go in desktops.",
  },
  {
    course: "Network+",
    question: "You join the Wi-Fi at school. What gives your phone its IP address?",
    choices: ["DNS", "HTTP", "DHCP"],
    answer: 2,
    why: "DHCP hands out addresses. DNS finds names. Now you know two for the exam.",
  },
];
