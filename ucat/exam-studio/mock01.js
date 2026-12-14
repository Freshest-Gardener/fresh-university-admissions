/* Independently authored pilot mock items; no publisher question text. */
window.FRESH_UCAT_MOCKS=[
  {
    "id": "M01-VR01",
    "section": "VR",
    "topic": "Specific information",
    "stimulus": "A fictional coastal town replaced some conventional street lamps with downward-facing lamps in April. The council measured light levels at ten sites in March and again in May. At eight sites, upward light levels fell; at two they remained unchanged. The report noted that cloud cover differed between the two measurement periods. Residents submitted 120 comments through an optional online form, of which 84 supported the change. The council plans further measurements in winter before deciding whether to replace the remaining lamps. It has not estimated the total cost of a town-wide replacement.",
    "prompt": "At two sites, upward light levels rose.",
    "options": [
      "True",
      "False",
      "Can't tell"
    ],
    "answer": 1,
    "explanation": "The two remaining sites recorded no change.",
    "difficulty": "Core"
  },
  {
    "id": "M01-VR02",
    "section": "VR",
    "topic": "Evidence",
    "stimulus": "A fictional coastal town replaced some conventional street lamps with downward-facing lamps in April. The council measured light levels at ten sites in March and again in May. At eight sites, upward light levels fell; at two they remained unchanged. The report noted that cloud cover differed between the two measurement periods. Residents submitted 120 comments through an optional online form, of which 84 supported the change. The council plans further measurements in winter before deciding whether to replace the remaining lamps. It has not estimated the total cost of a town-wide replacement.",
    "prompt": "Exactly 70% of submitted comments supported the change.",
    "options": [
      "True",
      "False",
      "Can't tell"
    ],
    "answer": 0,
    "explanation": "84/120 = 70%.",
    "difficulty": "Core"
  },
  {
    "id": "M01-VR03",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A fictional coastal town replaced some conventional street lamps with downward-facing lamps in April. The council measured light levels at ten sites in March and again in May. At eight sites, upward light levels fell; at two they remained unchanged. The report noted that cloud cover differed between the two measurement periods. Residents submitted 120 comments through an optional online form, of which 84 supported the change. The council plans further measurements in winter before deciding whether to replace the remaining lamps. It has not estimated the total cost of a town-wide replacement.",
    "prompt": "The majority of all residents supported the change.",
    "options": [
      "True",
      "False",
      "Can't tell"
    ],
    "answer": 2,
    "explanation": "The optional comments are not a census or representative sample of all residents.",
    "difficulty": "Core"
  },
  {
    "id": "M01-VR04",
    "section": "VR",
    "topic": "Author's conclusion",
    "stimulus": "A fictional coastal town replaced some conventional street lamps with downward-facing lamps in April. The council measured light levels at ten sites in March and again in May. At eight sites, upward light levels fell; at two they remained unchanged. The report noted that cloud cover differed between the two measurement periods. Residents submitted 120 comments through an optional online form, of which 84 supported the change. The council plans further measurements in winter before deciding whether to replace the remaining lamps. It has not estimated the total cost of a town-wide replacement.",
    "prompt": "Which conclusion is most strongly supported?",
    "options": [
      "The lamps alone caused every reduction.",
      "The council has committed to a town-wide replacement.",
      "Further evidence will inform the council's decision.",
      "Cloud cover was identical during the measurements."
    ],
    "answer": 2,
    "explanation": "The planned winter measurements precede the decision.",
    "difficulty": "Core"
  },
  {
    "id": "M01-VR05",
    "section": "VR",
    "topic": "Specific information",
    "stimulus": "A fictional coastal town replaced some conventional street lamps with downward-facing lamps in April. The council measured light levels at ten sites in March and again in May. At eight sites, upward light levels fell; at two they remained unchanged. The report noted that cloud cover differed between the two measurement periods. Residents submitted 120 comments through an optional online form, of which 84 supported the change. The council plans further measurements in winter before deciding whether to replace the remaining lamps. It has not estimated the total cost of a town-wide replacement.",
    "prompt": "Which information is explicitly unavailable in the report?",
    "options": [
      "Number of sites",
      "Total cost of town-wide replacement",
      "Number of supportive comments",
      "Month of second measurements"
    ],
    "answer": 1,
    "explanation": "The final sentence says the council has not estimated the total cost.",
    "difficulty": "Core"
  },
  {
    "id": "M01-DM01",
    "section": "DM",
    "topic": "Logic",
    "stimulus": "All members of group R belong to S. Some S belong to T. No T belong to U.",
    "prompt": "Must some R belong to T?",
    "options": [
      "Yes",
      "No"
    ],
    "answer": 1,
    "explanation": "The members shared by S and T could all lie outside R.",
    "difficulty": "Core"
  },
  {
    "id": "M01-DM02",
    "section": "DM",
    "topic": "Ordering",
    "stimulus": "Four meetings P, Q, R and S occur in four consecutive slots. Q is immediately before R. S is first. P is not second.",
    "prompt": "Which meeting is last?",
    "options": [
      "P",
      "Q",
      "R",
      "S"
    ],
    "answer": 0,
    "explanation": "With S first, Q–R must occupy positions 2–3 because P cannot be second. P is last.",
    "difficulty": "Core"
  },
  {
    "id": "M01-DM03",
    "section": "DM",
    "topic": "Probability",
    "stimulus": "A box holds four red and six white counters. Two are selected uniformly without replacement.",
    "prompt": "Given at least one is red, what is the probability both are red?",
    "options": [
      "2/15",
      "1/5",
      "1/3",
      "2/3"
    ],
    "answer": 1,
    "explanation": "There are 45 pairs, 15 all-white and 6 all-red; 6/(45−15)=1/5.",
    "difficulty": "Core"
  },
  {
    "id": "M01-DM04",
    "section": "DM",
    "topic": "Sets",
    "stimulus": "In a group of 100 people, 61 use service A, 48 use B and 18 use neither.",
    "prompt": "How many use exactly one service?",
    "options": [
      "27",
      "45",
      "55",
      "82"
    ],
    "answer": 2,
    "explanation": "82 use at least one; 27 use both; exactly one = 82−27=55.",
    "difficulty": "Core"
  },
  {
    "id": "M01-DM05",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All members of A belong to B. No members of B belong to C. At least one member of A exists. Some members of D belong to C.",
    "prompt": "Does each conclusion necessarily follow?",
    "statements": [
      "Some members of B belong to A.",
      "No member of A belongs to C.",
      "All members of D belong to C.",
      "Some members of D are outside B.",
      "Every member of B belongs to A."
    ],
    "answer": [
      0,
      0,
      1,
      0,
      1
    ],
    "explanation": "A is a nonempty subset of B, B and C are disjoint, and at least one D member is in C. No converse or universal statement about D follows.",
    "difficulty": "Stretch"
  },
  {
    "id": "M01-QR01",
    "section": "QR",
    "topic": "Rates",
    "stimulus": "A fictional education network reports the following monthly activity.",
    "prompt": "Which centre has the highest average attendance per session?",
    "options": [
      "A",
      "B",
      "C",
      "D",
      "A, B and D tie"
    ],
    "answer": 4,
    "explanation": "A=15, B=15, C=14, D=15.",
    "difficulty": "Core",
    "table": {
      "headers": [
        "Centre",
        "Sessions",
        "Attendees",
        "Income (£)"
      ],
      "rows": [
        [
          "A",
          12,
          180,
          2700
        ],
        [
          "B",
          15,
          225,
          3150
        ],
        [
          "C",
          10,
          140,
          2240
        ],
        [
          "D",
          8,
          120,
          1920
        ]
      ]
    }
  },
  {
    "id": "M01-QR02",
    "section": "QR",
    "topic": "Weighted mean",
    "stimulus": "A fictional education network reports the following monthly activity.",
    "prompt": "What is total income per attendee, rounded to two decimal places?",
    "options": [
      "£14.85",
      "£15.05",
      "£15.15",
      "£15.50",
      "£16.00"
    ],
    "answer": 1,
    "explanation": "Income 10,010 divided by 665 attendees = £15.0526…, or £15.05.",
    "difficulty": "Core",
    "table": {
      "headers": [
        "Centre",
        "Sessions",
        "Attendees",
        "Income (£)"
      ],
      "rows": [
        [
          "A",
          12,
          180,
          2700
        ],
        [
          "B",
          15,
          225,
          3150
        ],
        [
          "C",
          10,
          140,
          2240
        ],
        [
          "D",
          8,
          120,
          1920
        ]
      ]
    }
  },
  {
    "id": "M01-QR03",
    "section": "QR",
    "topic": "Percentages",
    "stimulus": "A fictional education network reports the following monthly activity.",
    "prompt": "B's attendance rises by 20%, and income per attendee falls by 10%. What is its new income?",
    "options": [
      "£2,835",
      "£3,150",
      "£3,402",
      "£3,465",
      "£3,780"
    ],
    "answer": 2,
    "explanation": "£3,150 × 1.2 × 0.9 = £3,402.",
    "difficulty": "Core",
    "table": {
      "headers": [
        "Centre",
        "Sessions",
        "Attendees",
        "Income (£)"
      ],
      "rows": [
        [
          "A",
          12,
          180,
          2700
        ],
        [
          "B",
          15,
          225,
          3150
        ],
        [
          "C",
          10,
          140,
          2240
        ],
        [
          "D",
          8,
          120,
          1920
        ]
      ]
    }
  },
  {
    "id": "M01-QR04",
    "section": "QR",
    "topic": "Ratios",
    "stimulus": "A fictional education network reports the following monthly activity.",
    "prompt": "What is the ratio of C's income to D's income in lowest terms?",
    "options": [
      "3:4",
      "7:6",
      "6:7",
      "14:15",
      "8:7"
    ],
    "answer": 1,
    "explanation": "2240:1920 divided by 320 is 7:6.",
    "difficulty": "Core",
    "table": {
      "headers": [
        "Centre",
        "Sessions",
        "Attendees",
        "Income (£)"
      ],
      "rows": [
        [
          "A",
          12,
          180,
          2700
        ],
        [
          "B",
          15,
          225,
          3150
        ],
        [
          "C",
          10,
          140,
          2240
        ],
        [
          "D",
          8,
          120,
          1920
        ]
      ]
    }
  },
  {
    "id": "M01-QR05",
    "section": "QR",
    "topic": "Multistep calculation",
    "stimulus": "A fictional education network reports the following monthly activity.",
    "prompt": "If each session at A and C costs £95 to run, what is their combined income minus these costs?",
    "options": [
      "£2,090",
      "£2,660",
      "£2,850",
      "£3,120",
      "£4,940"
    ],
    "answer": 2,
    "explanation": "Income £4,940 minus 22 × £95 = £2,850.",
    "difficulty": "Core",
    "table": {
      "headers": [
        "Centre",
        "Sessions",
        "Attendees",
        "Income (£)"
      ],
      "rows": [
        [
          "A",
          12,
          180,
          2700
        ],
        [
          "B",
          15,
          225,
          3150
        ],
        [
          "C",
          10,
          140,
          2240
        ],
        [
          "D",
          8,
          120,
          1920
        ]
      ]
    }
  },
  {
    "id": "M01-SJT01",
    "section": "SJT",
    "topic": "Integrity and professionalism",
    "stimulus": "On a fictional clinical placement, a student notices that a peer has recorded a task as completed, although the peer says they have not yet completed it. The record is available to the supervisor and is used to plan training. No immediate emergency is described.",
    "prompt": "How appropriate is it to encourage the peer to correct the record and seek the supervisor's guidance?",
    "options": [
      "Very appropriate",
      "Appropriate, but not ideal",
      "Inappropriate, but not awful",
      "Very inappropriate"
    ],
    "answer": 0,
    "explanation": "An accurate record supports safe supervision and transparent correction.",
    "difficulty": "Core",
    "reviewStatus": "Draft — professional review pending"
  },
  {
    "id": "M01-SJT02",
    "section": "SJT",
    "topic": "Integrity and professionalism",
    "stimulus": "On a fictional clinical placement, a student notices that a peer has recorded a task as completed, although the peer says they have not yet completed it. The record is available to the supervisor and is used to plan training. No immediate emergency is described.",
    "prompt": "How appropriate is it to create a second false entry to make the first look consistent?",
    "options": [
      "Very appropriate",
      "Appropriate, but not ideal",
      "Inappropriate, but not awful",
      "Very inappropriate"
    ],
    "answer": 3,
    "explanation": "Creating another false entry compounds the integrity problem.",
    "difficulty": "Core",
    "reviewStatus": "Draft — professional review pending"
  },
  {
    "id": "M01-SJT03",
    "section": "SJT",
    "topic": "Integrity and professionalism",
    "stimulus": "On a fictional clinical placement, a student notices that a peer has recorded a task as completed, although the peer says they have not yet completed it. The record is available to the supervisor and is used to plan training. No immediate emergency is described.",
    "prompt": "How important is whether the supervisor may rely on the inaccurate record to assign future tasks?",
    "options": [
      "Very important",
      "Important",
      "Of minor importance",
      "Not important"
    ],
    "answer": 0,
    "explanation": "Reliance on inaccurate competence information may affect safety and supervision.",
    "difficulty": "Core",
    "reviewStatus": "Draft — professional review pending"
  },
  {
    "id": "M01-SJT04",
    "section": "SJT",
    "topic": "Integrity and professionalism",
    "stimulus": "On a fictional clinical placement, a student notices that a peer has recorded a task as completed, although the peer says they have not yet completed it. The record is available to the supervisor and is used to plan training. No immediate emergency is described.",
    "prompt": "How appropriate is it to post the peer's name and an accusation in an unrelated public group?",
    "options": [
      "Very appropriate",
      "Appropriate, but not ideal",
      "Inappropriate, but not awful",
      "Very inappropriate"
    ],
    "answer": 3,
    "explanation": "Public accusations are disproportionate and do not use appropriate reporting channels.",
    "difficulty": "Core",
    "reviewStatus": "Draft — professional review pending"
  },
  {
    "id": "M01-SJT05",
    "section": "SJT",
    "topic": "Integrity and professionalism",
    "stimulus": "On a fictional clinical placement, a student notices that a peer has recorded a task as completed, although the peer says they have not yet completed it. The record is available to the supervisor and is used to plan training. No immediate emergency is described.",
    "prompt": "How important is the colour of the folder containing the record?",
    "options": [
      "Very important",
      "Important",
      "Of minor importance",
      "Not important"
    ],
    "answer": 3,
    "explanation": "The folder colour is irrelevant to record accuracy and supervision.",
    "difficulty": "Core",
    "reviewStatus": "Draft — professional review pending"
  }
];
window.FRESH_UCAT_MOCK_SOURCES=[
  {
    "name": "Official UCAT practice tests A–D",
    "url": "https://www.ucat.ac.uk/prepare/practice-tests/",
    "details": "Four official practice tests; standard, extra-time and untimed options. Publisher reference only."
  },
  {
    "name": "TheUKCATPeople free full mock",
    "url": "https://ucat.theukcatpeople.co.uk/free-ucat-mock-exam",
    "details": "Free full-length third-party mock; publisher reference only."
  },
  {
    "name": "MedEntry free resources",
    "url": "https://www.medentry.co.uk/free",
    "details": "Free trial and diagnostic mock; publisher reference only."
  },
  {
    "name": "Medify free practice resources",
    "url": "https://medify.co/resources/ucat-practice-questions",
    "details": "Free practice test and examples; publisher reference only."
  }
];
