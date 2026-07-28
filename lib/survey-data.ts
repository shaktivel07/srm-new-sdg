export const surveyLevels = [
  {
    id: 1,
    title: "SOFA SUPERSTAR",
    subtitle: "Things you can do from the couch",
    description: "Which of these are you willing to try without even getting up?",
    color: "from-blue-500 to-blue-600",
    actions: [
      "Plug my devices into a power strip and switch it off completely when not in use.",
      "Switch to paperless bank/college statements.",
      "Turn off lights I don't need while my screen is on.",
      "Research a company before buying and choose sustainable brands.",
      "Speak up online Report bullying or harassment I see online instead of scrolling past.",
      "Calculate my carbon footprint and look into offsetting it.",
    ],
  },
  {
    id: 2,
    title: "HOSTEL / HOUSEHOLD HERO",
    subtitle: "Things you can do at home or in your hostel",
    description: "Which everyday habits will you commit to?",
    color: "from-green-500 to-green-600",
    actions: [
      "Air dry my hair and clothes instead of always using a machine.",
      "Take shorter showers (5–10 minutes).",
      "Eat less meat, poultry, and fish at least a few times a week.",
      "Start composting food scraps.",
      "Recycle paper, plastic, glass, and aluminium properly.",
      "Choose minimally packaged products when I shop.",
      "Help plug air leaks around windows/doors at home or in my hostel room.",
      "Adjust the thermostat/fan instead of over-heating or over-cooling rooms.",
    ],
  },
  {
    id: 3,
    title: "NEIGHBOURHOOD NICE GUY",
    subtitle: "Things you can do in your neighbourhood or city",
    description: "Which local, community-minded actions will you pledge to?",
    color: "from-amber-500 to-amber-600",
    actions: [
      "Shop local and support neighbourhood businesses.",
      "Choose sustainable seafood when eating out.",
      "Bike, walk, or take public transport instead of driving when I can.",
      "Carry a refillable water bottle and coffee cup.",
      "Bring my own reusable bag when shopping.",
      "Take only the napkins/utensils I actually need with takeout.",
      "Shop vintage or second-hand before buying new.",
      "Donate clothes, books, or furniture I no longer use.",
      "Register to vote (or learn how, when eligible) and stay involved locally.",
    ],
  },
  {
    id: 4,
    title: "EXCEPTIONAL STUDENT",
    subtitle: "Things you can do on campus",
    description: "Which actions will you take to make college a fairer, greener place?",
    color: "from-red-500 to-red-600",
    actions: [
      "Share food or snacks with a classmate who needs them.",
      "Speak up for equal access to resources for every student.",
      "Mentor or help a junior student.",
      "Stand up against discrimination of any kind on campus.",
      "Encourage the college to use energy-efficient heating/cooling.",
      "Bike, walk, or take public/college transport instead of a car or bike ride when possible.",
      "Join or help organize a No Impact Week at college.",
    ],
  },
];

export interface SurveyResponse {
  name: string;
  institution: string;
  photo?: string;
  selectedActions: {
    [levelId: number]: string[];
  };
  timestamp: string;
}
