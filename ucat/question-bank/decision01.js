/* Edited and checked Decision Making intake. */
window.FRESH_UCAT_BANK.push(...[
  {
    "id": "DM-SYL01",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All phase-3 trials require ethics approval.\nAt least one phase-3 trial exists.\nSome observational studies require ethics approval.\nNo observational study is phase-3.\nEvery biomarker study is observational.",
    "prompt": "Does each conclusion necessarily follow? Use only the premises.",
    "statements": [
      "No biomarker study is phase-3.",
      "Some biomarker studies require approval.",
      "Some approved studies are not observational.",
      "Every approved study is phase-3 or observational.",
      "No unapproved study investigates a biomarker."
    ],
    "answer": [
      0,
      1,
      0,
      1,
      1
    ],
    "explanation": "1. Yes — Biomarker studies are observational, disjoint from phase-3.\n2. No — The biomarker subset need not intersect approved studies.\n3. Yes — An existing phase-3 trial is approved and not observational.\n4. No — Other study types are possible.\n5. No — An unapproved observational study could investigate biomarkers.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-SYL02",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Most consultants supervise students (more than half, with at least one consultant).\nOnly specialist-trained doctors are consultants.\nNo student supervisor is a locum.\nSome specialist-trained doctors are locums.",
    "prompt": "Does each conclusion necessarily follow? Use only the premises.",
    "statements": [
      "Some specialist-trained doctors are not consultants.",
      "No consultant is a locum.",
      "Some specialist-trained doctors supervise students.",
      "All student supervisors are specialist-trained.",
      "Some locums lack specialist training."
    ],
    "answer": [
      1,
      1,
      0,
      1,
      1
    ],
    "explanation": "1. No — All trained doctors could be consultants, with locums among the non-supervising minority.\n2. No — That minority could include locums.\n3. Yes — Most consultants supervise and all consultants are trained.\n4. No — Only consultants are restricted.\n5. No — All locums could be trained.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-SYL03",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Not all members of group A have property G.\nAll B are A.\nAll P are B.\nNo member with G belongs to S.",
    "prompt": "Does each conclusion necessarily follow? Use only the premises.",
    "statements": [
      "Some A lack G.",
      "Some B lack G.",
      "No P is in S.",
      "Some A are outside S.",
      "Every S lacks G."
    ],
    "answer": [
      0,
      1,
      1,
      1,
      0
    ],
    "explanation": "1. Yes — Not all A have G entails an A without G.\n2. No — Such A members could be outside B.\n3. No — P is not known to have G.\n4. No — All A could lack G and belong to S.\n5. Yes — G and S are disjoint.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-SYL04",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Every merit scholar scores above threshold T.\nAt least one merit scholar exists.\nSome applicants above T did not pass the interview.\nOnly interview-passers receive unconditional offers.\nEvery merit scholar receives an unconditional offer.",
    "prompt": "Does each conclusion necessarily follow? Use only the premises.",
    "statements": [
      "All merit scholars passed the interview.",
      "Some above-T applicants received unconditional offers.",
      "No applicant who did not pass received a merit scholarship.",
      "Some above-T applicants did not receive a merit scholarship.",
      "Every above-T interview-passer received an unconditional offer."
    ],
    "answer": [
      0,
      0,
      0,
      0,
      1
    ],
    "explanation": "1. Yes — Scholarship implies offer, then interview pass.\n2. Yes — An existing scholar is above T and has an offer.\n3. Yes — Contrapositive of conclusion 1.\n4. Yes — Above-T non-passers cannot be scholars.\n5. No — Passing is necessary, not sufficient.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG01",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Tasks A–E occupy slots 1–5. B precedes C, which precedes A. D is in an odd slot other than 1. E is fifth. Staff K,L,N,O,P each take one slot. L handles D. K immediately precedes N. O does not handle B. P does not handle E. K is not fourth.",
    "prompt": "Which task is second?",
    "options": [
      "A",
      "B",
      "D",
      "C"
    ],
    "answer": 3,
    "explanation": "D is third; B,C,A fill slots 1,2,4.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG02",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Tasks A–E occupy slots 1–5. B precedes C, which precedes A. D is in an odd slot other than 1. E is fifth. Staff K,L,N,O,P each take one slot. L handles D. K immediately precedes N. O does not handle B. P does not handle E. K is not fourth.",
    "prompt": "Who handles B?",
    "options": [
      "N",
      "P",
      "K",
      "L"
    ],
    "answer": 2,
    "explanation": "K–N must fill slots 1–2; B is first.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG03",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Tasks A–E occupy slots 1–5. B precedes C, which precedes A. D is in an odd slot other than 1. E is fifth. Staff K,L,N,O,P each take one slot. L handles D. K immediately precedes N. O does not handle B. P does not handle E. K is not fourth.",
    "prompt": "Who handles C?",
    "options": [
      "P",
      "N",
      "K",
      "O"
    ],
    "answer": 1,
    "explanation": "C and N are both second.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG04",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Mei, Priya, Sarah and Zainab each have a different ward (Cardiology, Neurology, Oncology, Paediatrics), colour (Blue, Green, Red, White) and shift (Early, Late, Night, Twilight). Mei is Night, neither Red nor White, not Oncology. Paediatrics is Red and Early. Priya is White and Neurology. Zainab is neither Late nor Oncology.",
    "prompt": "Where does Mei work?",
    "options": [
      "Cardiology",
      "Neurology",
      "Oncology",
      "Paediatrics"
    ],
    "answer": 0,
    "explanation": "The other three wards are ruled out.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG05",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Mei, Priya, Sarah and Zainab each have a different ward (Cardiology, Neurology, Oncology, Paediatrics), colour (Blue, Green, Red, White) and shift (Early, Late, Night, Twilight). Mei is Night, neither Red nor White, not Oncology. Paediatrics is Red and Early. Priya is White and Neurology. Zainab is neither Late nor Oncology.",
    "prompt": "What colour and shift does Zainab have?",
    "options": [
      "Blue, Twilight",
      "Green, Late",
      "Red, Twilight",
      "Red, Early"
    ],
    "answer": 3,
    "explanation": "Zainab must take Paediatrics, which is Red and Early.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG06",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Mei, Priya, Sarah and Zainab each have a different ward (Cardiology, Neurology, Oncology, Paediatrics), colour (Blue, Green, Red, White) and shift (Early, Late, Night, Twilight). Mei is Night, neither Red nor White, not Oncology. Paediatrics is Red and Early. Priya is White and Neurology. Zainab is neither Late nor Oncology.",
    "prompt": "Where does Sarah work?",
    "options": [
      "Neurology",
      "Paediatrics",
      "Oncology",
      "Cardiology"
    ],
    "answer": 2,
    "explanation": "The other three wards are assigned to Mei, Priya and Zainab.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG07",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Select four candidates: surgeons Chen, Das, Goh; physicians Tan, Raj, Lee, Yap. At least two surgeons. Chen excludes Lee. Goh requires Tan and Raj. Das serves only if Yap is absent.",
    "prompt": "If Goh serves, who can be the other surgeon?",
    "options": [
      "Neither",
      "Either Chen or Das",
      "Chen only",
      "Das only"
    ],
    "answer": 1,
    "explanation": "Goh, Tan and Raj take three places; either surgeon can fill the fourth.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG08",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Select four candidates: surgeons Chen, Das, Goh; physicians Tan, Raj, Lee, Yap. At least two surgeons. Chen excludes Lee. Goh requires Tan and Raj. Das serves only if Yap is absent.",
    "prompt": "Can Yap serve?",
    "options": [
      "No",
      "Yes, with Goh only",
      "Yes, with Das only",
      "Yes, with Lee and Chen"
    ],
    "answer": 0,
    "explanation": "Yap excludes Das. Chen and Goh would be required, but Goh also requires Tan and Raj, exceeding capacity.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG09",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Select four candidates: surgeons Chen, Das, Goh; physicians Tan, Raj, Lee, Yap. At least two surgeons. Chen excludes Lee. Goh requires Tan and Raj. Das serves only if Yap is absent.",
    "prompt": "How many committees exclude Goh?",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "answer": 3,
    "explanation": "Chen and Das are necessary; Lee and Yap are excluded; Tan and Raj fill the vacancies.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG10",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Five fictional participants P,Q,R,S,T receive two X, two Y and one placebo. P,Q receive different active treatments. X implies symptom D; Y implies N. Placebo implies neither. For these five, D and N are mutually exclusive. R has N, S has D, T has neither, P lacks N.",
    "prompt": "Which treatment did Q receive?",
    "options": [
      "Placebo",
      "Either X or Y",
      "Y",
      "X"
    ],
    "answer": 2,
    "explanation": "P cannot receive Y or placebo, so P receives X and Q receives Y.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG11",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Five fictional participants P,Q,R,S,T receive two X, two Y and one placebo. P,Q receive different active treatments. X implies symptom D; Y implies N. Placebo implies neither. For these five, D and N are mutually exclusive. R has N, S has D, T has neither, P lacks N.",
    "prompt": "Which pair received X?",
    "options": [
      "R and S",
      "P and S",
      "P and Q",
      "Q and R"
    ],
    "answer": 1,
    "explanation": "P and S receive X; Q and R receive Y; T receives placebo.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG12",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Five fictional participants P,Q,R,S,T receive two X, two Y and one placebo. P,Q receive different active treatments. X implies symptom D; Y implies N. Placebo implies neither. For these five, D and N are mutually exclusive. R has N, S has D, T has neither, P lacks N.",
    "prompt": "A new participant has D and N. Assume only the treatment-to-symptom implications apply. What follows?",
    "options": [
      "Not placebo",
      "Both treatments",
      "X only",
      "Y only"
    ],
    "answer": 0,
    "explanation": "Placebo implies neither. Active-treatment implications cannot be reversed.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG13",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Six people A–F sit in a circle. Number seats clockwise from A in seat 1. D is opposite A. B is one seat clockwise from A. E is one seat clockwise from D. C is not adjacent to A.",
    "prompt": "Who is opposite B?",
    "options": [
      "C",
      "D",
      "F",
      "E"
    ],
    "answer": 3,
    "explanation": "B is seat 2 and E seat 5.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG14",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Six people A–F sit in a circle. Number seats clockwise from A in seat 1. D is opposite A. B is one seat clockwise from A. E is one seat clockwise from D. C is not adjacent to A.",
    "prompt": "Who is one seat clockwise from C?",
    "options": [
      "B",
      "F",
      "D",
      "A"
    ],
    "answer": 2,
    "explanation": "C occupies seat 3, followed by D.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG15",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Six people A–F sit in a circle. Number seats clockwise from A in seat 1. D is opposite A. B is one seat clockwise from A. E is one seat clockwise from D. C is not adjacent to A.",
    "prompt": "After F and E swap, who is one seat anticlockwise from B?",
    "options": [
      "E",
      "A",
      "C",
      "D"
    ],
    "answer": 1,
    "explanation": "A and B remain seats 1 and 2.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG16",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Arjun, Bella and Chloe have distinct roles: truth-teller (two true statements), liar (two false), alternator (one true, one false). Exactly one misplaced a file.\nArjun: I misplaced it; Bella is the liar.\nBella: Arjun misplaced it; Chloe is the truth-teller.\nChloe: Bella did not misplace it; I misplaced it.",
    "prompt": "Who misplaced the file?",
    "options": [
      "Chloe",
      "Arjun",
      "Bella",
      "Cannot determine"
    ],
    "answer": 0,
    "explanation": "Checking all 18 culprit/role combinations gives Chloe misplaced it; Arjun = Liar, Bella = Alternator, Chloe = Truth-teller.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG17",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Arjun, Bella and Chloe have distinct roles: truth-teller (two true statements), liar (two false), alternator (one true, one false). Exactly one misplaced a file.\nArjun: I misplaced it; Bella is the liar.\nBella: Arjun misplaced it; Chloe is the truth-teller.\nChloe: Bella did not misplace it; I misplaced it.",
    "prompt": "Who alternates?",
    "options": [
      "Arjun",
      "Chloe",
      "Cannot determine",
      "Bella"
    ],
    "answer": 3,
    "explanation": "Checking all 18 culprit/role combinations gives Chloe misplaced it; Arjun = Liar, Bella = Alternator, Chloe = Truth-teller.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG18",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "Arjun, Bella and Chloe have distinct roles: truth-teller (two true statements), liar (two false), alternator (one true, one false). Exactly one misplaced a file.\nArjun: I misplaced it; Bella is the liar.\nBella: Arjun misplaced it; Chloe is the truth-teller.\nChloe: Bella did not misplace it; I misplaced it.",
    "prompt": "Who tells the truth twice?",
    "options": [
      "Bella",
      "Cannot determine",
      "Chloe",
      "Arjun"
    ],
    "answer": 2,
    "explanation": "Checking all 18 culprit/role combinations gives Chloe misplaced it; Arjun = Liar, Bella = Alternator, Chloe = Truth-teller.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG19",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "An abstract routing system: F and R together imply route I. Route I excludes bays 1 and 2. Every record in bay 3 has property C. No record with C has R.",
    "prompt": "A record has F and C. What follows?",
    "options": [
      "It is not in bay 1",
      "It lacks R",
      "It goes to I",
      "It is in bay 3"
    ],
    "answer": 1,
    "explanation": "C excludes R. The other route conditions are undetermined.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-LOG20",
    "section": "DM",
    "topic": "Logical deduction",
    "stimulus": "An abstract routing system: F and R together imply route I. Route I excludes bays 1 and 2. Every record in bay 3 has property C. No record with C has R.",
    "prompt": "A record is not in bays 1 or 2 and lacks C. Every record goes to bay 1, 2, 3 or I. Where is it?",
    "options": [
      "I",
      "Bay 1",
      "Bay 2",
      "Bay 3"
    ],
    "answer": 0,
    "explanation": "Lacking C rules out bay 3; I remains.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD01",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "A–F fill six half-hour appointments from 09:00. B immediately precedes E. C precedes A with at least two appointments between them. F is neither first nor last. D immediately follows A. Neither B nor E is fourth.",
    "prompt": "Who is first?",
    "options": [
      "A",
      "B",
      "D",
      "C"
    ],
    "answer": 3,
    "explanation": "The valid order is C–B–E–F–A–D.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD02",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "A–F fill six half-hour appointments from 09:00. B immediately precedes E. C precedes A with at least two appointments between them. F is neither first nor last. D immediately follows A. Neither B nor E is fourth.",
    "prompt": "When is F?",
    "options": [
      "10:00",
      "11:00",
      "10:30",
      "09:30"
    ],
    "answer": 2,
    "explanation": "F is fourth.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD03",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "A–F fill six half-hour appointments from 09:00. B immediately precedes E. C precedes A with at least two appointments between them. F is neither first nor last. D immediately follows A. Neither B nor E is fourth.",
    "prompt": "How many appointments lie between B and D?",
    "options": [
      "2",
      "3",
      "0",
      "1"
    ],
    "answer": 1,
    "explanation": "B second, D sixth, so three are between.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD04",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "A–F fill six half-hour appointments from 09:00. B immediately precedes E. C precedes A with at least two appointments between them. F is neither first nor last. D immediately follows A. Neither B nor E is fourth.",
    "prompt": "If B and D swap, who follows F?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "answer": 0,
    "explanation": "F and A remain fourth and fifth.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD05",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "L,M,N,O,P cover Monday–Friday, one each. Each has a distinct task: Cardio, Gastro, Neuro, Renal, Trauma. N is Wednesday and Neuro. Trauma is Monday, not L. P works immediately after L. M covers Renal before N. Cardio is Friday.",
    "prompt": "Who works Monday?",
    "options": [
      "L",
      "M",
      "P",
      "O"
    ],
    "answer": 3,
    "explanation": "M Tuesday, N Wednesday, L Thursday, P Friday, leaving O.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD06",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "L,M,N,O,P cover Monday–Friday, one each. Each has a distinct task: Cardio, Gastro, Neuro, Renal, Trauma. N is Wednesday and Neuro. Trauma is Monday, not L. P works immediately after L. M covers Renal before N. Cardio is Friday.",
    "prompt": "Which task does L cover?",
    "options": [
      "Renal",
      "Trauma",
      "Gastro",
      "Cardio"
    ],
    "answer": 2,
    "explanation": "Thursday is Gastro.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD07",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "L,M,N,O,P cover Monday–Friday, one each. Each has a distinct task: Cardio, Gastro, Neuro, Renal, Trauma. N is Wednesday and Neuro. Trauma is Monday, not L. P works immediately after L. M covers Renal before N. Cardio is Friday.",
    "prompt": "When and what task does P cover?",
    "options": [
      "Friday, Renal",
      "Friday, Cardio",
      "Tuesday, Gastro",
      "Thursday, Cardio"
    ],
    "answer": 1,
    "explanation": "Friday is Cardio.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD08",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "L,M,N,O,P cover Monday–Friday, one each. Each has a distinct task: Cardio, Gastro, Neuro, Renal, Trauma. N is Wednesday and Neuro. Trauma is Monday, not L. P works immediately after L. M covers Renal before N. Cardio is Friday.",
    "prompt": "Which statement is false?",
    "options": [
      "P covers Gastro",
      "O works Monday",
      "M works Tuesday",
      "L works Thursday"
    ],
    "answer": 0,
    "explanation": "P covers Cardio.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD09",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "Seven talks G,H,I,M,N,O,P occupy positions 1–7. G before O before P. H first or last. Exactly one talk between I and M. N immediately after O. I before G.",
    "prompt": "If H is seventh, which talk can be first?",
    "options": [
      "G",
      "O",
      "N",
      "I"
    ],
    "answer": 3,
    "explanation": "Feasible orders with H seventh: I–G–M–O–N–P–H.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD10",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "Seven talks G,H,I,M,N,O,P occupy positions 1–7. G before O before P. H first or last. Exactly one talk between I and M. N immediately after O. I before G.",
    "prompt": "Which set lists all of G,I,M,N,O that cannot be fourth?",
    "options": [
      "I, M",
      "N, O",
      "G, I, N",
      "G, O"
    ],
    "answer": 2,
    "explanation": "Possible fourth positions: M, O.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD11",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "Seven talks G,H,I,M,N,O,P occupy positions 1–7. G before O before P. H first or last. Exactly one talk between I and M. N immediately after O. I before G.",
    "prompt": "If M is second, earliest possible position of N?",
    "options": [
      "6",
      "No valid order",
      "4",
      "5"
    ],
    "answer": 1,
    "explanation": "No order satisfies all constraints with M second.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD12",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "Seven talks G,H,I,M,N,O,P occupy positions 1–7. G before O before P. H first or last. Exactly one talk between I and M. N immediately after O. I before G.",
    "prompt": "How many valid orders put H first and M sixth?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": 0,
    "explanation": "Complete feasible orders: H–I–G–M–O–N–P; I–G–M–O–N–P–H. None has H first and M sixth.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD13",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "Two rows of four seats face each other. Row 1 seats 1–4 and row 2 seats 5–8, both west to east. Q,R,S,T in row 1; W,X,Y,Z in row 2. Q opposite W. S at an end, not adjacent to Q. Y immediately east of W. T in seat 2. Z neither opposite T nor at an end.",
    "prompt": "Where is Q?",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "answer": 3,
    "explanation": "The rows must be Q,T,R,S and W,Y,Z,X.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD14",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "Two rows of four seats face each other. Row 1 seats 1–4 and row 2 seats 5–8, both west to east. Q,R,S,T in row 1; W,X,Y,Z in row 2. Q opposite W. S at an end, not adjacent to Q. Y immediately east of W. T in seat 2. Z neither opposite T nor at an end.",
    "prompt": "Who is opposite T?",
    "options": [
      "X",
      "Z",
      "Y",
      "W"
    ],
    "answer": 2,
    "explanation": "Y is seat 6 opposite seat 2.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD15",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "Two rows of four seats face each other. Row 1 seats 1–4 and row 2 seats 5–8, both west to east. Q,R,S,T in row 1; W,X,Y,Z in row 2. Q opposite W. S at an end, not adjacent to Q. Y immediately east of W. T in seat 2. Z neither opposite T nor at an end.",
    "prompt": "Who is in seat 8?",
    "options": [
      "Z",
      "X",
      "W",
      "Y"
    ],
    "answer": 1,
    "explanation": "X is easternmost.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD16",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "Two rows of four seats face each other. Row 1 seats 1–4 and row 2 seats 5–8, both west to east. Q,R,S,T in row 1; W,X,Y,Z in row 2. Q opposite W. S at an end, not adjacent to Q. Y immediately east of W. T in seat 2. Z neither opposite T nor at an end.",
    "prompt": "Who is opposite R?",
    "options": [
      "Z",
      "W",
      "X",
      "Y"
    ],
    "answer": 0,
    "explanation": "R and Z occupy the third seats.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD17",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "P1–P6 fill three days, each with AM and PM. P1 is day 2 AM. P3 is on an earlier day than P4, which is on an earlier day than P6. P2 is PM on P3's day. P5 is on day 3.",
    "prompt": "When is P4?",
    "options": [
      "Day 1 PM",
      "Day 2 AM",
      "Day 3 AM",
      "Day 2 PM"
    ],
    "answer": 3,
    "explanation": "P4 is day 2; AM is taken by P1.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD18",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "P1–P6 fill three days, each with AM and PM. P1 is day 2 AM. P3 is on an earlier day than P4, which is on an earlier day than P6. P2 is PM on P3's day. P5 is on day 3.",
    "prompt": "Who could occupy day 3 AM?",
    "options": [
      "P4 only",
      "P6 only",
      "P5 or P6",
      "P2 or P4"
    ],
    "answer": 2,
    "explanation": "P5 and P6 fill day 3 in either order.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD19",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "P1–P6 fill three days, each with AM and PM. P1 is day 2 AM. P3 is on an earlier day than P4, which is on an earlier day than P6. P2 is PM on P3's day. P5 is on day 3.",
    "prompt": "Who fills day 1 AM, day 1 PM, day 2 PM?",
    "options": [
      "P3, P2, P5",
      "P3, P2, P4",
      "P5, P2, P4",
      "P3, P5, P4"
    ],
    "answer": 1,
    "explanation": "P3 and P2 share day 1; P4 is day 2 PM.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ORD20",
    "section": "DM",
    "topic": "Scheduling & ordering",
    "stimulus": "P1–P6 fill three days, each with AM and PM. P1 is day 2 AM. P3 is on an earlier day than P4, which is on an earlier day than P6. P2 is PM on P3's day. P5 is on day 3.",
    "prompt": "If P6 is day 3 PM, who is day 3 AM?",
    "options": [
      "P5",
      "P2",
      "P3",
      "P4"
    ],
    "answer": 0,
    "explanation": "P5 is the other day 3 task.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL01",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Nine people A–I join three labelled crews, three per crew. A and B together; C and D apart; E and F apart; G apart from A and C; H in crew 1; I not in crew 3.",
    "prompt": "If A is crew 2, which crews could G join?",
    "options": [
      "1 only",
      "2 only",
      "3 only",
      "3"
    ],
    "answer": 3,
    "explanation": "G cannot be with A; both crews 1 and 3 are feasible.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL02",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Nine people A–I join three labelled crews, three per crew. A and B together; C and D apart; E and F apart; G apart from A and C; H in crew 1; I not in crew 3.",
    "prompt": "If A is crew 2 and C is crew 3, which crew 1 is possible?",
    "options": [
      "C, G, H",
      "B, H, I",
      "undefined",
      "A, G, H"
    ],
    "answer": 2,
    "explanation": "G must join H. Feasible crew 1 compositions: .",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL03",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Nine people A–I join three labelled crews, three per crew. A and B together; C and D apart; E and F apart; G apart from A and C; H in crew 1; I not in crew 3.",
    "prompt": "Which pair can share crew 3?",
    "options": [
      "E and F",
      "B and D",
      "A and I",
      "C and D"
    ],
    "answer": 1,
    "explanation": "I is excluded from crew 3, and the other prohibited pairs cannot share.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL04",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Nine people A–I join three labelled crews, three per crew. A and B together; C and D apart; E and F apart; G apart from A and C; H in crew 1; I not in crew 3.",
    "prompt": "If C is crew 1 and A is crew 3, how many assignments are possible?",
    "options": [
      "6",
      "2",
      "4",
      "8"
    ],
    "answer": 0,
    "explanation": "Fix A,B in crew 3, H,C in crew 1 and G in crew 2. Enumerating remaining placements gives 6.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL05",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Budget £50,000. At most one of each: U £18k, V £16k, D £12k, E £10k, P £8k, O £6k. Buy at least four. U excludes E; V excludes D; P requires O.",
    "prompt": "Maximum number of items?",
    "options": [
      "3",
      "5",
      "6",
      "4"
    ],
    "answer": 3,
    "explanation": "At most one from each excluded pair plus P and O; four is feasible.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL06",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Budget £50,000. At most one of each: U £18k, V £16k, D £12k, E £10k, P £8k, O £6k. Buy at least four. U excludes E; V excludes D; P requires O.",
    "prompt": "If U is bought, maximum spend?",
    "options": [
      "£46,000",
      "£50,000",
      "£48,000",
      "£44,000"
    ],
    "answer": 2,
    "explanation": "U,V,P,O cost £48,000, the largest valid U bundle.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL07",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Budget £50,000. At most one of each: U £18k, V £16k, D £12k, E £10k, P £8k, O £6k. Buy at least four. U excludes E; V excludes D; P requires O.",
    "prompt": "Can a valid plan exclude P?",
    "options": [
      "Yes, with only three items",
      "No",
      "Yes, with U and E",
      "Yes, with V and D"
    ],
    "answer": 1,
    "explanation": "Without P there are at most three compatible items.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL08",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Budget £50,000. At most one of each: U £18k, V £16k, D £12k, E £10k, P £8k, O £6k. Buy at least four. U excludes E; V excludes D; P requires O.",
    "prompt": "Which pair is mandatory?",
    "options": [
      "P and O",
      "U and V",
      "D and E",
      "E and O"
    ],
    "answer": 0,
    "explanation": "Four items forces P, and P requires O.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL09",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Six objects P–U go into four rooms, one or two per room. P and Q share. R and S cannot share. T is alone. U cannot go in rooms 1 or 2 and cannot share with S.",
    "prompt": "How many rooms contain two objects?",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "answer": 3,
    "explanation": "Six objects in four nonempty rooms require two doubles.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL10",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Six objects P–U go into four rooms, one or two per room. P and Q share. R and S cannot share. T is alone. U cannot go in rooms 1 or 2 and cannot share with S.",
    "prompt": "If P,Q are room 1 and T room 2, which additional pair shares?",
    "options": [
      "S and U",
      "P and R",
      "R and U",
      "R and S"
    ],
    "answer": 2,
    "explanation": "S must be alone, forcing R and U together.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL11",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Six objects P–U go into four rooms, one or two per room. P and Q share. R and S cannot share. T is alone. U cannot go in rooms 1 or 2 and cannot share with S.",
    "prompt": "With P,Q in room 1, T in room 2 and S in room 4, who is room 3?",
    "options": [
      "S and U",
      "R and U",
      "R only",
      "U only"
    ],
    "answer": 1,
    "explanation": "R and U fill room 3.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL12",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Six objects P–U go into four rooms, one or two per room. P and Q share. R and S cannot share. T is alone. U cannot go in rooms 1 or 2 and cannot share with S.",
    "prompt": "Which object can share with R?",
    "options": [
      "U",
      "P",
      "Q",
      "S"
    ],
    "answer": 0,
    "explanation": "P and Q fill a room; S is prohibited; T is alone.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL13",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Allocate ten integer grant units among W,X,Y,Z. Each receives 1–4 units. W>X. Y=2Z.",
    "prompt": "Maximum units for Z?",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "answer": 3,
    "explanation": "Y=2Z≤4; Z=2 works in (3,1,4,2).",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL14",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Allocate ten integer grant units among W,X,Y,Z. Each receives 1–4 units. W>X. Y=2Z.",
    "prompt": "If Z gets 2, what does X get?",
    "options": [
      "3",
      "4",
      "1",
      "2"
    ],
    "answer": 2,
    "explanation": "Y=4 and W+X=4, with W>X, so X=1.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL15",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Allocate ten integer grant units among W,X,Y,Z. Each receives 1–4 units. W>X. Y=2Z.",
    "prompt": "If W=4, which allocation (W,X,Y,Z) works?",
    "options": [
      "4, 3, 4, 2",
      "4, 3, 2, 1",
      "4, 2, 2, 1",
      "4, 1, 4, 2"
    ],
    "answer": 1,
    "explanation": "X+3Z=6, so Z=1 and X=3.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL16",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Allocate ten integer grant units among W,X,Y,Z. Each receives 1–4 units. W>X. Y=2Z.",
    "prompt": "What values can X take?",
    "options": [
      "1 or 3",
      "1 only",
      "2 only",
      "1, 2 or 3"
    ],
    "answer": 0,
    "explanation": "Valid allocations: (3, 1, 4, 2) and (4, 3, 2, 1).",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL17",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Workers V,W,X,Y fill six consecutive shifts: Sat AM, Sat PM, Sat Night, Sun AM, Sun PM, Sun Night. Each works one or two; nobody works consecutive shifts. V works Sat AM and Sun PM. W works exactly one night shift. X never works Sunday.",
    "prompt": "Which shifts could X work?",
    "options": [
      "Sat AM only",
      "Sun AM only",
      "Sat Night only",
      "Sat Night or Sat PM"
    ],
    "answer": 3,
    "explanation": "X works one of the two remaining Saturday shifts.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL18",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Workers V,W,X,Y fill six consecutive shifts: Sat AM, Sat PM, Sat Night, Sun AM, Sun PM, Sun Night. Each works one or two; nobody works consecutive shifts. V works Sat AM and Sun PM. W works exactly one night shift. X never works Sunday.",
    "prompt": "If W works Sat Night, who works Sun AM?",
    "options": [
      "W",
      "X",
      "Y",
      "V"
    ],
    "answer": 2,
    "explanation": "V and W have reached their limits; X cannot work Sunday.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL19",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Workers V,W,X,Y fill six consecutive shifts: Sat AM, Sat PM, Sat Night, Sun AM, Sun PM, Sun Night. Each works one or two; nobody works consecutive shifts. V works Sat AM and Sun PM. W works exactly one night shift. X never works Sunday.",
    "prompt": "If W works Sat Night, which shifts does Y work?",
    "options": [
      "Sat Night and Sun Night",
      "Sun AM and Sun Night",
      "Sun Night only",
      "Sat PM and Sun AM"
    ],
    "answer": 1,
    "explanation": "X takes Sat PM; Y takes both remaining Sunday shifts.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ALL20",
    "section": "DM",
    "topic": "Constraint & allocation puzzles",
    "stimulus": "Workers V,W,X,Y fill six consecutive shifts: Sat AM, Sat PM, Sat Night, Sun AM, Sun PM, Sun Night. Each works one or two; nobody works consecutive shifts. V works Sat AM and Sun PM. W works exactly one night shift. X never works Sunday.",
    "prompt": "Which pair of shifts can Y never work?",
    "options": [
      "Sat Night and Sun PM",
      "Sat PM and Sun AM",
      "Sun AM and Sun Night",
      "Sat PM and Sun Night"
    ],
    "answer": 0,
    "explanation": "Sun PM is fixed for V. Sat Night is either W's shift or is adjacent to Y's required Sun AM.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG01",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Replace large science lectures with recordings?",
    "options": [
      "Lecture halls were expensive.",
      "Students like tablets.",
      "The campus is attractive.",
      "Repeated review may help students learn difficult material and release teaching time for guided practice."
    ],
    "answer": 3,
    "explanation": "Addresses learning and teaching resources. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG02",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Charge for disposable cups to reduce waste?",
    "options": [
      "Some dislike paper cups.",
      "Other towns have different street names.",
      "A charge may burden customers without reducing waste if reusable alternatives are unavailable.",
      "Cup firms sponsor events."
    ],
    "answer": 2,
    "explanation": "Tests effectiveness and equity. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG03",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Automatically enrol library members in reminders with opt-out?",
    "options": [
      "Computers were purchased years ago.",
      "The default may reduce missed returns while preserving choice.",
      "Email is fashionable.",
      "Some staff prefer letters."
    ],
    "answer": 1,
    "explanation": "Addresses the goal and a safeguard. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG04",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Allow automated grading of final essays without teacher review?",
    "options": [
      "Undetected errors or bias could affect grades and accountability for disputes would be unclear.",
      "Computers do not take holidays.",
      "Teachers trained for years.",
      "Students use phones."
    ],
    "answer": 0,
    "explanation": "Addresses accuracy and accountability. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG05",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Limit continuous driving shifts?",
    "options": [
      "Previous staff worked longer.",
      "Scheduling is complicated.",
      "Some drivers like nights.",
      "If fatigue reduces vigilance, shorter shifts could reduce crash risk."
    ],
    "answer": 3,
    "explanation": "Connects the policy to safety. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG06",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Restrict paid tutoring ads on school learning sites?",
    "options": [
      "Ads are colourful.",
      "Tutors use laptops.",
      "Ads may steer learners toward unnecessary paid services instead of suitable free resources.",
      "Tutoring firms pay taxes."
    ],
    "answer": 2,
    "explanation": "Addresses learning and costs. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG07",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Require infection-control measures during a school outbreak?",
    "options": [
      "Other schools have uniforms.",
      "Reducing transmission may protect particularly vulnerable community members.",
      "The entrance is large.",
      "Visitors dislike signs."
    ],
    "answer": 1,
    "explanation": "Directly addresses the purpose. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG08",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Charge more for library computer use at peak hours?",
    "options": [
      "Higher fees may exclude users unable to visit at other times.",
      "Airlines use variable pricing.",
      "Staff like quiet.",
      "Computers cost money."
    ],
    "answer": 0,
    "explanation": "Addresses equitable access. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG09",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Require researchers to publish null findings?",
    "options": [
      "Journals prefer popular topics.",
      "Transparency sounds nice.",
      "Reports are tedious.",
      "Reporting null results reduces selective reporting and unnecessary duplication."
    ],
    "answer": 3,
    "explanation": "Connects reporting to evidence quality. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG10",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Charge community equipment users according to predicted repair risk?",
    "options": [
      "Repairs are annoying.",
      "Organisers like spreadsheets.",
      "Individual surcharges may undermine pooling and penalise people for uncertain estimates.",
      "Some users have expensive hobbies."
    ],
    "answer": 2,
    "explanation": "Tests fairness and the scheme's purpose. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG11",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Give students access to records used in placement decisions?",
    "options": [
      "Students like email.",
      "Access helps identify errors and understand decisions while privacy safeguards protect others.",
      "Records use modern software.",
      "Staff dislike paperwork."
    ],
    "answer": 1,
    "explanation": "Addresses accuracy and accountability. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG12",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Reserve teacher-training places for underserved areas?",
    "options": [
      "If the policy improves recruitment and retention where shortages are greatest, it meets the stated objective.",
      "Urban schools are busy.",
      "The programme has a logo.",
      "Applicants enjoy travel."
    ],
    "answer": 0,
    "explanation": "Tests the relevant workforce outcome. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG13",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Integrate public library catalogues?",
    "options": [
      "Servers store files.",
      "Some librarians prefer paper.",
      "Keyboards are noisy.",
      "A shared catalogue can reveal available copies and reduce duplicate purchases."
    ],
    "answer": 3,
    "explanation": "Identifies user and resource benefits. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG14",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Display fragile museum objects year-round?",
    "options": [
      "Objects are famous.",
      "The museum has a café.",
      "Continuous display may damage objects and reduce future access; rotation could preserve them.",
      "Visitors like display cases."
    ],
    "answer": 2,
    "explanation": "Balances preservation and public access. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG15",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Require every engineering student to complete an extra research year?",
    "options": [
      "Dissertations can be fun.",
      "A compulsory year increases cost and delays graduation without necessarily improving skills for every career.",
      "Two certificates look impressive.",
      "Some labs have new equipment."
    ],
    "answer": 1,
    "explanation": "Weighs universal benefit against cost. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG16",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Allow trained library assistants to resolve routine disputes without a manager?",
    "options": [
      "Escalation rules could resolve simple cases promptly while reserving managers for complex disputes.",
      "Managers are senior.",
      "Shops have self-checkout.",
      "Users forget passwords."
    ],
    "answer": 0,
    "explanation": "Addresses delegation and efficiency. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG17",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Replace single-use cafeteria packaging?",
    "options": [
      "Wrappers look untidy.",
      "Packaging firms pay rent.",
      "A student dislikes plastic colours.",
      "Reusable containers could cut waste if washing, return rates and lifecycle costs are considered."
    ],
    "answer": 3,
    "explanation": "Evaluates benefit and implementation. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG18",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Publish students' predicted aptitude scores without consent?",
    "options": [
      "Some parents like rankings.",
      "Teachers are busy.",
      "Uncertain predictions could unfairly label students and reduce control of personal information.",
      "Software is cheap."
    ],
    "answer": 2,
    "explanation": "Addresses privacy and possible harm. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG19",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Refuse every seemingly minor help-desk request without checking?",
    "options": [
      "Private support is costly.",
      "Brief triage could identify apparently minor requests concealing serious problems.",
      "Staff find simple questions repetitive.",
      "Queues are frustrating."
    ],
    "answer": 1,
    "explanation": "Addresses consequences and proportionate safeguards. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-ARG20",
    "section": "DM",
    "topic": "Argument evaluation",
    "stimulus": "Select the strongest argument for or against the proposal. Judge relevance and reasoning rather than personal agreement.",
    "prompt": "Assess communication alongside technical knowledge in professional qualifications?",
    "options": [
      "Clear communication reduces misunderstandings and supports collaboration, which knowledge alone does not establish.",
      "Applicants like compliments.",
      "Exams take time.",
      "Some people are naturally outgoing."
    ],
    "answer": 0,
    "explanation": "Links assessment to professional competence. The remaining options do not directly justify the proposed policy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  }
]);
