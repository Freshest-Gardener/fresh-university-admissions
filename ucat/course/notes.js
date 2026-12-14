/* Original Fresh teaching material; not lecture transcripts or commercial notes. */
window.FRESH_UCAT_LESSONS=[
  {
    "id": "VR01",
    "section": "VR",
    "title": "Evidence before intuition",
    "concept": "Treat the passage as a closed evidence set. Your task is to test a claim against that set, not to decide whether it sounds plausible.",
    "method": "Identify the subject, action and qualification in the claim. Find the supporting sentence, then decide whether the complete claim follows.",
    "example": "A park extended weekend opening hours during July. This supports longer weekend hours in July, but tells us nothing about August.",
    "trap": "A true fact from outside the passage is not necessarily supported by the passage.",
    "question": "A report says 12 of 20 participants completed a trial. Did the remaining eight withdraw because of travel costs?",
    "options": [
      "Yes",
      "No",
      "Not established"
    ],
    "answer": 2,
    "why": "Their reasons are not provided.",
    "topic": "True / False / Can't tell"
  },
  {
    "id": "VR02",
    "section": "VR",
    "title": "Contradiction versus missing evidence",
    "concept": "A contradiction establishes the opposite of a claim. Missing evidence establishes neither the claim nor its opposite.",
    "method": "Look for direct conflict first. If there is no conflict, ask whether the text is sufficient to prove the statement.",
    "example": "A museum closes at 5 pm on Mondays. A claim that it closes at 7 pm on Mondays contradicts this. Its Sunday closing time is unknown.",
    "trap": "Do not choose false merely because a detail is absent.",
    "question": "A fictional report says every invited researcher attended. Claim: One invited researcher was absent.",
    "options": [
      "True",
      "False",
      "Can't tell"
    ],
    "answer": 1,
    "why": "Every invited researcher attended, so absence is contradicted.",
    "topic": "True / False / Can't tell"
  },
  {
    "id": "VR03",
    "section": "VR",
    "title": "Qualifiers and scope",
    "concept": "Words such as all, some, only, usually and at least change how much evidence a statement needs.",
    "method": "Underline scope words mentally. Check whether the claim changes a group, timeframe or degree of certainty.",
    "example": "Some residents cycle to work does not imply that most residents cycle to work. It also does not rule out most.",
    "trap": "A stronger claim can be unsupported even when a weaker claim is true.",
    "question": "The text says at least 30 applicants passed. Which conclusion follows?",
    "options": [
      "Exactly 30 passed",
      "No more than 30 passed",
      "30 or more passed"
    ],
    "answer": 2,
    "why": "At least specifies a lower bound.",
    "topic": "all"
  },
  {
    "id": "VR04",
    "section": "VR",
    "title": "Inference and competing explanations",
    "concept": "An inference must follow from the stated facts. A relationship between two events does not automatically identify its cause.",
    "method": "Separate observation from explanation. Eliminate answers requiring a new assumption; choose the conclusion most directly supported.",
    "example": "A shop introduced online ordering and sales rose that month. The rise is observed; online ordering may not be its sole cause.",
    "trap": "Do not promote a possible explanation into a proven causal claim.",
    "question": "After a timetable change, recorded lateness fell. No other factors were studied. What is established?",
    "options": [
      "The timetable caused the fall",
      "Recorded lateness fell after the change",
      "No other factor mattered"
    ],
    "answer": 1,
    "why": "Only the observed sequence is established.",
    "topic": "Inference"
  },
  {
    "id": "VR05",
    "section": "VR",
    "title": "Author's position and negative stems",
    "concept": "Distinguish the writer's conclusion from viewpoints they report. For negative stems, identify the requested exception.",
    "method": "Locate the conclusion and contrast words. For NOT or EXCEPT questions, test each option against the text and select the exception.",
    "example": "A council report describes a popular proposal but recommends a trial rather than permanent adoption. Popularity and endorsement are different.",
    "trap": "Answering the positive version of a negative question reverses the task.",
    "question": "A writer reports that supporters want a permanent scheme but recommends a pilot. What does the writer favour?",
    "options": [
      "Immediate permanent adoption",
      "A pilot scheme",
      "Cancelling every scheme"
    ],
    "answer": 1,
    "why": "The writer's own recommendation is the pilot.",
    "topic": "all"
  },
  {
    "id": "DM01",
    "section": "DM",
    "title": "Sets and syllogisms",
    "concept": "A universal statement sets a constraint, while an existential statement guarantees at least one member.",
    "method": "Translate all A are B to A ⊆ B. Draw disjoint sets for no A are B. Try a counterexample to each proposed conclusion.",
    "example": "All poets are writers; no writers are robots. Therefore no poets are robots. This does not establish that any poet exists.",
    "trap": "Do not reverse a subset relationship.",
    "question": "All P are Q. Some Q are R. Must some P be R?",
    "options": [
      "Yes",
      "No"
    ],
    "answer": 1,
    "why": "The Q members in R may lie outside P.",
    "topic": "Syllogisms"
  },
  {
    "id": "DM02",
    "section": "DM",
    "title": "Constraint puzzles",
    "concept": "A small table or ordered slots can record possibilities without relying on memory.",
    "method": "Place fixed positions first; combine adjacent items into blocks. Use exclusions to remove impossible assignments, then test remaining cases.",
    "example": "Three speakers A, B, C present in order. B is immediately after A; C is not first. Only A-B-C works.",
    "trap": "Finding one possible arrangement does not prove it is the only one.",
    "question": "A, B, C occupy three slots. B is immediately before C. A is not last. Who is first?",
    "options": [
      "A",
      "B",
      "C"
    ],
    "answer": 0,
    "why": "B-C cannot occupy slots 1–2 because that would put A last.",
    "topic": "Logical puzzles"
  },
  {
    "id": "DM03",
    "section": "DM",
    "title": "Overlapping groups",
    "concept": "Counting members of two groups separately counts shared members twice.",
    "method": "Compute the union from the total minus neither. Subtract the union from the sum of the group counts to obtain the overlap.",
    "example": "Of 50 people, 28 read fiction, 23 read nonfiction and 9 read neither. Both = 28 + 23 − 41 = 10.",
    "trap": "Check that the overlap does not exceed either group total.",
    "question": "Of 70 students, 40 play tennis, 25 swim and 15 do neither. How many do both?",
    "options": [
      "5",
      "10",
      "15"
    ],
    "answer": 1,
    "why": "40 + 25 − (70 − 15) = 10.",
    "topic": "Venn diagrams"
  },
  {
    "id": "DM04",
    "section": "DM",
    "title": "Conditional probability",
    "concept": "A condition changes the sample space. Count only outcomes that satisfy the condition in the denominator.",
    "method": "State the condition B, then count outcomes satisfying A and B. Divide by the count of outcomes satisfying B, when outcomes are equally likely.",
    "example": "A fair die is known to show an even number. The chance it shows 6 is 1/3 because the possible values are 2, 4 and 6.",
    "trap": "Without replacement, the second draw has a different sample space.",
    "question": "Two fair coins are tossed. Given at least one head, what is the probability of two heads?",
    "options": [
      "1/4",
      "1/3",
      "1/2"
    ],
    "answer": 1,
    "why": "The equally likely eligible outcomes are HH, HT, TH.",
    "topic": "Probability"
  },
  {
    "id": "DM05",
    "section": "DM",
    "title": "Evaluating arguments and data",
    "concept": "A useful argument addresses the precise proposal with relevant reasons and evidence.",
    "method": "Identify the stated objective; test relevance, assumptions and whether the evidence distinguishes between alternatives.",
    "example": "To decide whether extended bus hours improve access, demand from people unable to travel during existing hours is directly relevant.",
    "trap": "An emotionally appealing statement may not support the specific policy.",
    "question": "Which evidence most directly supports adding a second study room to reduce waiting?",
    "options": [
      "The building is old",
      "Students often wait for seats and would use another room",
      "The current room has blue walls"
    ],
    "answer": 1,
    "why": "The evidence connects the proposal to its intended outcome.",
    "topic": "Argument evaluation"
  },
  {
    "id": "DM06",
    "section": "DM",
    "title": "Interpreting information: guaranteed conclusions",
    "concept": "A conclusion is guaranteed only if it holds for every arrangement consistent with the data. Separate known counts, possible values and missing information.",
    "method": "Identify the population and the exact subgroup measured. Represent unknown counts as variables or intervals. Construct an extreme admissible case to test each proposed conclusion. Reject any statement that fails in even one admissible case.",
    "example": "A survey of 90 people finds that 54 use a train. Of the train users, 30 also cycle. The other 36 people were not asked about cycling. The total number of cyclists can be any integer from 30 to 66, inclusive. At least 30 cycle, but exactly 30 is not guaranteed.",
    "trap": "Do not treat an unmeasured subgroup as zero. A count in a subgroup is not automatically the count in the whole population.",
    "question": "Of 100 people, 65 read online news. Of those 65, 25 also read print news. No data on print reading among the other 35 people were collected. What is the greatest possible number of print readers?",
    "options": [
      "25",
      "35",
      "60",
      "65"
    ],
    "answer": 2,
    "why": "The 25 known print readers and all 35 unmeasured people could read print news, giving 60.",
    "topic": "Interpreting information"
  },
  {
    "id": "QR01",
    "section": "QR",
    "title": "Percentages and changing bases",
    "concept": "Percentage change uses the original value as its denominator. Repeated changes multiply factors.",
    "method": "Convert a percentage to a multiplier; keep the original reference value visible. Use reverse division to undo a change.",
    "example": "£80 increased by 25% becomes £100. A subsequent 20% reduction returns to £80.",
    "trap": "Adding percentage changes can be wrong because the bases differ.",
    "question": "A price of £200 falls by 10% then rises by 10%. What is the final price?",
    "options": [
      "£198",
      "£200",
      "£202"
    ],
    "answer": 0,
    "why": "200 × 0.9 × 1.1 = 198.",
    "topic": "Percentage change"
  },
  {
    "id": "QR02",
    "section": "QR",
    "title": "Rates and unit consistency",
    "concept": "A rate compares quantities with units. Convert to a shared unit before substituting.",
    "method": "Write units beside intermediate numbers. For speed, divide distance by time in hours if the answer uses km/h.",
    "example": "A 15 km trip in 25 minutes has speed 15 ÷ (25/60) = 36 km/h.",
    "trap": "A 30-minute journey is 0.5 hours, not 0.3.",
    "question": "A shuttle covers 28 km in 35 minutes. What is its speed?",
    "options": [
      "42 km/h",
      "48 km/h",
      "56 km/h"
    ],
    "answer": 1,
    "why": "28 × 60/35 = 48 km/h.",
    "topic": "Speed and rates"
  },
  {
    "id": "QR03",
    "section": "QR",
    "title": "Weighted means",
    "concept": "When groups have different sizes, their means contribute in proportion to their sizes.",
    "method": "Multiply each group mean by its group size. Add those totals and divide by total size.",
    "example": "Ten items average £4 and thirty average £6. Overall average = (40 + 180)/40 = £5.50.",
    "trap": "A simple mean of group means is valid only when group sizes match or other special conditions hold.",
    "question": "20 purchases average £12 and 30 average £17. What is the combined mean?",
    "options": [
      "£14.50",
      "£15",
      "£15.50"
    ],
    "answer": 1,
    "why": "(240 + 510)/50 = 15.",
    "topic": "Weighted averages"
  },
  {
    "id": "QR04",
    "section": "QR",
    "title": "Reading tables efficiently",
    "concept": "Locate only the rows and columns required, but check every header and unit before calculating.",
    "method": "Identify the requested statistic. Write a compact expression using the relevant cells, then estimate the expected magnitude.",
    "example": "A table reports attendance in thousands. A value of 2.4 represents 2,400 people, not 2.4 people.",
    "trap": "Do not confuse totals, per-person figures and percentages.",
    "question": "A table lists revenue £900 and 60 customers. What is revenue per customer?",
    "options": [
      "£6",
      "£15",
      "£54"
    ],
    "answer": 1,
    "why": "900/60 = 15.",
    "topic": "all"
  },
  {
    "id": "QR05",
    "section": "QR",
    "title": "Ratios and reverse calculations",
    "concept": "A ratio gives relative parts. A known total or one known part fixes the scale.",
    "method": "Add ratio parts when splitting a total; divide the known amount by its corresponding parts to find the unit share.",
    "example": "If A:B = 3:5 and B = 40, one part is 8, so A = 24.",
    "trap": "A ratio such as 3:5 does not mean A is three fifths of the combined total.",
    "question": "A:B = 4:7 and their sum is 99. What is B?",
    "options": [
      "36",
      "56",
      "63"
    ],
    "answer": 2,
    "why": "99/11 = 9 per part; B = 7 × 9 = 63.",
    "topic": "Ratios"
  },
  {
    "id": "SJT01",
    "section": "SJT",
    "title": "Safety and seeking support",
    "concept": "For training scenarios, recognise limits of competence and raise safety concerns appropriately.",
    "method": "Identify the immediate risk, who is responsible, and what support is available. Prefer proportionate escalation rather than concealment.",
    "example": "A student is uncertain about a task. Asking a supervisor for help is more responsible than pretending to know how to do it.",
    "trap": "Do not assume a student has authority or training the scenario does not establish.",
    "question": "A student is unsure whether a task is within their competence. What is the best first response?",
    "options": [
      "Seek clarification and appropriate supervision",
      "Pretend to be trained",
      "Ignore the concern"
    ],
    "answer": 0,
    "why": "Clarification and supervision address the uncertainty safely.",
    "topic": "Working within competence"
  },
  {
    "id": "SJT02",
    "section": "SJT",
    "title": "Confidentiality and appropriate channels",
    "concept": "Personal information should be handled carefully and shared only through appropriate channels for legitimate purposes.",
    "method": "Identify whether information is identifiable, whether sharing is necessary, and who is authorised to receive it.",
    "example": "A presentation can use an anonymised example instead of unnecessarily including an identifiable name.",
    "trap": "A private group chat is not automatically an appropriate place for confidential information.",
    "question": "A peer wants to post identifiable placement information publicly. What is most appropriate?",
    "options": [
      "Share it first",
      "Raise the confidentiality concern and seek guidance",
      "Ignore it because the peer wrote it"
    ],
    "answer": 1,
    "why": "Address the concern through appropriate channels before disclosure.",
    "topic": "Confidentiality"
  },
  {
    "id": "SJT03",
    "section": "SJT",
    "title": "Integrity and accountability",
    "concept": "Professional integrity includes being truthful about mistakes, uncertainty and limitations.",
    "method": "Choose actions that address the issue and involve appropriate support. Avoid hiding problems or making unsupported accusations.",
    "example": "A student notices an error in their own submitted work. Acknowledging it and seeking guidance is preferable to hiding it.",
    "trap": "Good intentions do not justify falsifying a record.",
    "question": "A student discovers an error in their placement record. What is the best response?",
    "options": [
      "Alter it secretly",
      "Inform the appropriate supervisor and seek correction",
      "Blame another student without evidence"
    ],
    "answer": 1,
    "why": "Transparent correction supports accountability.",
    "topic": "Professionalism"
  },
  {
    "id": "SJT04",
    "section": "SJT",
    "title": "Teamwork and respectful communication",
    "concept": "Disagreements are best addressed constructively, with attention to safety, respect and the relevant responsibilities.",
    "method": "Clarify the concern, listen to the other person, and seek appropriate help if it remains unresolved or urgent.",
    "example": "A teammate misses a routine meeting. A private conversation can establish the reason before conclusions are drawn.",
    "trap": "Public criticism may be disproportionate when a respectful discussion would resolve the issue.",
    "question": "A peer appears upset after feedback. What is most constructive?",
    "options": [
      "Mock their reaction",
      "Listen respectfully and suggest appropriate support",
      "Share their reaction with unrelated classmates"
    ],
    "answer": 1,
    "why": "Respect and appropriate support address the situation constructively.",
    "topic": "all"
  },
  {
    "id": "SJT05",
    "section": "SJT",
    "title": "Importance versus appropriateness",
    "concept": "Importance asks how much a factor should influence a decision. Appropriateness asks how suitable a proposed action is.",
    "method": "Identify which task the stem requests. Evaluate each factor or action on its own merits rather than forcing a ranking across separate items.",
    "example": "Whether an untrained student has supervision is important. Whether they seek supervision is an action whose appropriateness can be assessed.",
    "trap": "An important concern does not make every action taken in response appropriate.",
    "question": "A student is asked to do an unfamiliar task. Which factor matters most to deciding whether to proceed?",
    "options": [
      "How impressive the task sounds",
      "Whether adequate training or supervision is available",
      "Whether classmates will admire them"
    ],
    "answer": 1,
    "why": "Competence and support are directly relevant to safety.",
    "topic": "Patient safety"
  }
];
