/* 39 QR items and four five-statement DM datasets, edited and checked. */
window.FRESH_UCAT_BANK.push(...[
  {
    "id": "QR-DI03-01",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Use the hospital table. All figures are fictional.",
    "table": {
      "headers": [
        "Hospital",
        "Q1 admissions",
        "Q2 admissions",
        "Q3 admissions",
        "Q4 admissions",
        "Cost/admission (£)",
        "Doctors/shift"
      ],
      "rows": [
        [
          "St. Jude",
          4200,
          4620,
          3927,
          4712,
          415,
          14
        ],
        [
          "Mercy",
          6850,
          6165,
          6782,
          7460,
          380,
          22
        ],
        [
          "Oakwood",
          3100,
          3410,
          3751,
          3376,
          460,
          11
        ],
        [
          "Northgate",
          5400,
          5670,
          5103,
          5868,
          395,
          18
        ]
      ]
    },
    "prompt": "What is the percentage change in total admissions across all four hospitals from Q1 to Q4?",
    "options": [
      "+7.4%",
      "+9.5%",
      "+11.2%",
      "+13.8%",
      "+15.1%"
    ],
    "answer": 1,
    "explanation": "(21,416 − 19,550)/19,550 × 100 ≈ 9.54%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-02",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Use the hospital table. All figures are fictional.",
    "table": {
      "headers": [
        "Hospital",
        "Q1 admissions",
        "Q2 admissions",
        "Q3 admissions",
        "Q4 admissions",
        "Cost/admission (£)",
        "Doctors/shift"
      ],
      "rows": [
        [
          "St. Jude",
          4200,
          4620,
          3927,
          4712,
          415,
          14
        ],
        [
          "Mercy",
          6850,
          6165,
          6782,
          7460,
          380,
          22
        ],
        [
          "Oakwood",
          3100,
          3410,
          3751,
          3376,
          460,
          11
        ],
        [
          "Northgate",
          5400,
          5670,
          5103,
          5868,
          395,
          18
        ]
      ]
    },
    "prompt": "If St. Jude’s Q3 budget was capped at £1,550,000, by how much did its actual Q3 admission costs exceed the cap?",
    "options": [
      "£64,205",
      "£79,705",
      "£84,115",
      "£92,340",
      "£101,200"
    ],
    "answer": 1,
    "explanation": "3,927 × £415 − £1,550,000 = £79,705.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-03",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Use the hospital table. All figures are fictional.",
    "table": {
      "headers": [
        "Hospital",
        "Q1 admissions",
        "Q2 admissions",
        "Q3 admissions",
        "Q4 admissions",
        "Cost/admission (£)",
        "Doctors/shift"
      ],
      "rows": [
        [
          "St. Jude",
          4200,
          4620,
          3927,
          4712,
          415,
          14
        ],
        [
          "Mercy",
          6850,
          6165,
          6782,
          7460,
          380,
          22
        ],
        [
          "Oakwood",
          3100,
          3410,
          3751,
          3376,
          460,
          11
        ],
        [
          "Northgate",
          5400,
          5670,
          5103,
          5868,
          395,
          18
        ]
      ]
    },
    "prompt": "Assuming each hospital operates 3 shifts per day over a 91-day Q2, which hospital had the highest number of admissions per doctor-shift in Q2?",
    "options": [
      "St. Jude",
      "Mercy",
      "Oakwood",
      "Northgate",
      "St. Jude and Northgate tied"
    ],
    "answer": 0,
    "explanation": "Q2 admissions per doctor: 330, 280.23, 310, 315. All divide by the same 273 shifts.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-04",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Use the hospital table. All figures are fictional.",
    "table": {
      "headers": [
        "Hospital",
        "Q1 admissions",
        "Q2 admissions",
        "Q3 admissions",
        "Q4 admissions",
        "Cost/admission (£)",
        "Doctors/shift"
      ],
      "rows": [
        [
          "St. Jude",
          4200,
          4620,
          3927,
          4712,
          415,
          14
        ],
        [
          "Mercy",
          6850,
          6165,
          6782,
          7460,
          380,
          22
        ],
        [
          "Oakwood",
          3100,
          3410,
          3751,
          3376,
          460,
          11
        ],
        [
          "Northgate",
          5400,
          5670,
          5103,
          5868,
          395,
          18
        ]
      ]
    },
    "prompt": "If Northgate’s Q4 admissions are projected to grow by the same percentage rate in Q1 of the following year as they did from Q3 to Q4, approximately how many admissions will it have?",
    "options": [
      "6,455",
      "6,631",
      "6,748",
      "6,890",
      "7,042"
    ],
    "answer": 2,
    "explanation": "5,868 × (5,868/5,103) ≈ 6,748.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-05",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional 2025 global market value: $620 billion.",
    "table": {
      "headers": [
        "Company",
        "Market share (%)",
        "R&D/revenue (%)"
      ],
      "rows": [
        [
          "A",
          24,
          18
        ],
        [
          "B",
          19,
          22
        ],
        [
          "C",
          15,
          14
        ],
        [
          "D",
          12,
          25
        ],
        [
          "Others",
          30,
          11
        ]
      ]
    },
    "prompt": "How much more did Company B spend on R&D in 2025 than Company C (in $ billions)?",
    "options": [
      "$11.84B",
      "$12.90B",
      "$13.52B",
      "$14.18B",
      "$15.60B"
    ],
    "answer": 1,
    "explanation": "620 × (0.19 × 0.22 − 0.15 × 0.14) = $12.896B.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-06",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional 2025 global market value: $620 billion.",
    "table": {
      "headers": [
        "Company",
        "Market share (%)",
        "R&D/revenue (%)"
      ],
      "rows": [
        [
          "A",
          24,
          18
        ],
        [
          "B",
          19,
          22
        ],
        [
          "C",
          15,
          14
        ],
        [
          "D",
          12,
          25
        ],
        [
          "Others",
          30,
          11
        ]
      ]
    },
    "prompt": "What percentage of total global semiconductor R&D spending is accounted for by Company A and Company D combined? Give your answer to one decimal place.",
    "options": [
      "38.4%",
      "41.2%",
      "43.3%",
      "45.1%",
      "47.6%"
    ],
    "answer": 2,
    "explanation": "Weighted R&D shares total 16.90% of market value. A+D account for 7.32%; 7.32/16.90 × 100 ≈ 43.3%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-07",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional 2025 global market value: $620 billion.",
    "table": {
      "headers": [
        "Company",
        "Market share (%)",
        "R&D/revenue (%)"
      ],
      "rows": [
        [
          "A",
          24,
          18
        ],
        [
          "B",
          19,
          22
        ],
        [
          "C",
          15,
          14
        ],
        [
          "D",
          12,
          25
        ],
        [
          "Others",
          30,
          11
        ]
      ]
    },
    "prompt": "In 2026, the total market grows by 10%, and Company A’s market share increases by 2 percentage points. If Company A maintains an 18% R&D-to-revenue ratio, what is its new R&D budget? Give your answer to two decimal places in billions.",
    "options": [
      "$28.12B",
      "$29.45B",
      "$31.92B",
      "$33.18B",
      "$35.04B"
    ],
    "answer": 2,
    "explanation": "620 × 1.10 × 0.26 × 0.18 = $31.9176B.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-08",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional 2025 global market value: $620 billion.",
    "table": {
      "headers": [
        "Company",
        "Market share (%)",
        "R&D/revenue (%)"
      ],
      "rows": [
        [
          "A",
          24,
          18
        ],
        [
          "B",
          19,
          22
        ],
        [
          "C",
          15,
          14
        ],
        [
          "D",
          12,
          25
        ],
        [
          "Others",
          30,
          11
        ]
      ]
    },
    "prompt": "What is the ratio of Company D’s R&D expenditure to the combined R&D expenditure of \"All Others\"?",
    "options": [
      "8:11",
      "10:11",
      "12:13",
      "15:17",
      "1:1"
    ],
    "answer": 1,
    "explanation": "D:Others = (0.12 × 0.25):(0.30 × 0.11) = 3:3.3 = 10:11.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-09",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional 1,440 km route. Two 25-minute stops between segments.",
    "table": {
      "headers": [
        "Segment",
        "Distance (km)",
        "Speed (km/h)",
        "Fuel (L/km)"
      ],
      "rows": [
        [
          "Flat",
          600,
          120,
          4.5
        ],
        [
          "Mountain",
          360,
          72,
          7.8
        ],
        [
          "Coastal",
          480,
          96,
          5.2
        ]
      ]
    },
    "prompt": "What is the overall average speed of the train for the entire journey, including stops (to one decimal place)?",
    "options": [
      "88.4 km/h",
      "90.9 km/h",
      "93.6 km/h",
      "96.0 km/h",
      "98.2 km/h"
    ],
    "answer": 1,
    "explanation": "Time = 5 + 5 + 5 + 50/60 hours. Average speed = 1,440 ÷ (15 + 50/60) = 90.947… km/h, or 90.9 km/h to one decimal place.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-10",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional 1,440 km route. Two 25-minute stops between segments.",
    "table": {
      "headers": [
        "Segment",
        "Distance (km)",
        "Speed (km/h)",
        "Fuel (L/km)"
      ],
      "rows": [
        [
          "Flat",
          600,
          120,
          4.5
        ],
        [
          "Mountain",
          360,
          72,
          7.8
        ],
        [
          "Coastal",
          480,
          96,
          5.2
        ]
      ]
    },
    "prompt": "If diesel costs £1.42 per litre, what is the total fuel cost for the 1,440 km trip?",
    "options": [
      "£10,842.60",
      "£11,365.68",
      "£11,680.40",
      "£12,104.20",
      "£12,450.80"
    ],
    "answer": 1,
    "explanation": "Fuel = 2,700+2,808+2,496 = 8,004 L. Multiply by £1.42.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-11",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional 1,440 km route. Two 25-minute stops between segments.",
    "table": {
      "headers": [
        "Segment",
        "Distance (km)",
        "Speed (km/h)",
        "Fuel (L/km)"
      ],
      "rows": [
        [
          "Flat",
          600,
          120,
          4.5
        ],
        [
          "Mountain",
          360,
          72,
          7.8
        ],
        [
          "Coastal",
          480,
          96,
          5.2
        ]
      ]
    },
    "prompt": "On the return journey, headwinds reduce speed on Segment 1 by 20% and increase fuel burn on Segment 3 by 15%. How much additional fuel (in litres) is used on Segment 3?",
    "options": [
      "312.4 L",
      "348.0 L",
      "374.4 L",
      "396.8 L",
      "412.0 L"
    ],
    "answer": 2,
    "explanation": "480 × 5.2 × 0.15 = 374.4 L.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-12",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional 1,440 km route. Two 25-minute stops between segments.",
    "table": {
      "headers": [
        "Segment",
        "Distance (km)",
        "Speed (km/h)",
        "Fuel (L/km)"
      ],
      "rows": [
        [
          "Flat",
          600,
          120,
          4.5
        ],
        [
          "Mountain",
          360,
          72,
          7.8
        ],
        [
          "Coastal",
          480,
          96,
          5.2
        ]
      ]
    },
    "prompt": "Using the return journey speed on Segment 1 from Q11, how many minutes longer does the return trip take if all other speeds and stop times remain unchanged?",
    "options": [
      "55 mins",
      "60 mins",
      "75 mins",
      "80 mins",
      "90 mins"
    ],
    "answer": 2,
    "explanation": "600/(120 × 0.8) − 600/120 = 1.25 hours = 75 minutes.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-13",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional 1,440 km route. Two 25-minute stops between segments.",
    "table": {
      "headers": [
        "Segment",
        "Distance (km)",
        "Speed (km/h)",
        "Fuel (L/km)"
      ],
      "rows": [
        [
          "Flat",
          600,
          120,
          4.5
        ],
        [
          "Mountain",
          360,
          72,
          7.8
        ],
        [
          "Coastal",
          480,
          96,
          5.2
        ]
      ]
    },
    "prompt": "If the train carries 850 tonnes of cargo, what is the fuel consumption in millilitres per tonne-kilometre across the outbound journey (rounded to 2 decimal places)?",
    "options": [
      "5.84 mL",
      "6.12 mL",
      "6.54 mL",
      "6.91 mL",
      "7.25 mL"
    ],
    "answer": 2,
    "explanation": "8,004,000 ÷ (850 × 1,440) ≈ 6.54 mL per tonne-km.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-14",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional trial arithmetic only; percentages are modelled rates, not clinical guidance. Use expected counts and round only when asked.",
    "table": {
      "headers": [
        "Group",
        "Initial",
        "Dropout %",
        "Remission among completers %",
        "Mild effects among remission %"
      ],
      "rows": [
        [
          "Drug X",
          1200,
          12,
          65,
          15
        ],
        [
          "Placebo",
          1200,
          8,
          25,
          10
        ]
      ]
    },
    "prompt": "Approximately how many more patients are expected to achieve remission without mild side effects in the Drug X group than in the placebo group (nearest whole number)?",
    "options": [
      "335",
      "345",
      "358",
      "372",
      "389"
    ],
    "answer": 0,
    "explanation": "Expected difference = 1,200 × (0.88 × 0.65 × 0.85 − 0.92 × 0.25 × 0.90) = 335.04 ≈ 335.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-15",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional trial arithmetic only; percentages are modelled rates, not clinical guidance. Use expected counts and round only when asked.",
    "table": {
      "headers": [
        "Group",
        "Initial",
        "Dropout %",
        "Remission among completers %",
        "Mild effects among remission %"
      ],
      "rows": [
        [
          "Drug X",
          1200,
          12,
          65,
          15
        ],
        [
          "Placebo",
          1200,
          8,
          25,
          10
        ]
      ]
    },
    "prompt": "What percentage of the total initially enrolled patients (both groups combined) dropped out before completion?",
    "options": [
      "8.5%",
      "9.0%",
      "10.0%",
      "10.5%",
      "11.2%"
    ],
    "answer": 2,
    "explanation": "Equal group sizes give (12% + 8%)/2 = 10%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-16",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional trial arithmetic only; percentages are modelled rates, not clinical guidance. Use expected counts and round only when asked.",
    "table": {
      "headers": [
        "Group",
        "Initial",
        "Dropout %",
        "Remission among completers %",
        "Mild effects among remission %"
      ],
      "rows": [
        [
          "Drug X",
          1200,
          12,
          65,
          15
        ],
        [
          "Placebo",
          1200,
          8,
          25,
          10
        ]
      ]
    },
    "prompt": "Among all patients who completed the trial and achieved remission, what proportion were in the Placebo group?",
    "options": [
      "24.8%",
      "26.5%",
      "28.7%",
      "30.1%",
      "32.4%"
    ],
    "answer": 2,
    "explanation": "276/(686.4+276) × 100 ≈ 28.7%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-17",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional trial arithmetic only; percentages are modelled rates, not clinical guidance. Use expected counts and round only when asked.",
    "table": {
      "headers": [
        "Group",
        "Initial",
        "Dropout %",
        "Remission among completers %",
        "Mild effects among remission %"
      ],
      "rows": [
        [
          "Drug X",
          1200,
          12,
          65,
          15
        ],
        [
          "Placebo",
          1200,
          8,
          25,
          10
        ]
      ]
    },
    "prompt": "If each completing patient required 4 blood tests costing £35 each, and each dropout required 1 blood test costing £35, what was the total blood testing cost for the Drug X cohort?",
    "options": [
      "£148,120",
      "£152,880",
      "£155,400",
      "£160,160",
      "£162,960"
    ],
    "answer": 1,
    "explanation": "1,056 × 4 × 35 + 144 × 35 = £152,880.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-18",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional trial arithmetic only; percentages are modelled rates, not clinical guidance. Use expected counts and round only when asked.",
    "table": {
      "headers": [
        "Group",
        "Initial",
        "Dropout %",
        "Remission among completers %",
        "Mild effects among remission %"
      ],
      "rows": [
        [
          "Drug X",
          1200,
          12,
          65,
          15
        ],
        [
          "Placebo",
          1200,
          8,
          25,
          10
        ]
      ]
    },
    "prompt": "What is the ratio of the expected Drug X non-remission count to the expected placebo remission count, rounding each count to a whole number first?",
    "options": [
      "369 : 276",
      "370 : 276",
      "370 : 280",
      "382 : 276",
      "396 : 284"
    ],
    "answer": 1,
    "explanation": "Expected non-remission count 1,056 × 0.35 = 369.6, rounded to 370. Placebo remission count is 276.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-19",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional tariff schedule, not current law. £1 = ¥192 = $1.28; €1 = £0.85. VAT = 20% of value plus duty.",
    "table": {
      "headers": [
        "Shipment value tier",
        "Duty rate"
      ],
      "rows": [
        [
          "First £5,000",
          "0%"
        ],
        [
          "Next £15,000",
          "6%"
        ],
        [
          "Above £20,000",
          "11%"
        ]
      ]
    },
    "prompt": "A shipment from Japan has an invoice value of ¥4,992,000. What is the UK import duty payable on this shipment?",
    "options": [
      "£1,340",
      "£1,420",
      "£1,560",
      "£1,680",
      "£1,790"
    ],
    "answer": 2,
    "explanation": "¥4,992,000/192 = £26,000. Duty = 15,000 × 0.06 + 6,000 × 0.11 = £1,560.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-20",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional tariff schedule, not current law. £1 = ¥192 = $1.28; €1 = £0.85. VAT = 20% of value plus duty.",
    "table": {
      "headers": [
        "Shipment value tier",
        "Duty rate"
      ],
      "rows": [
        [
          "First £5,000",
          "0%"
        ],
        [
          "Next £15,000",
          "6%"
        ],
        [
          "Above £20,000",
          "11%"
        ]
      ]
    },
    "prompt": "Including import duty and 20% VAT, what is the total landed cost in GBP for the Japanese shipment in Q19?",
    "options": [
      "£32,480",
      "£32,952",
      "£33,120",
      "£33,072",
      "£34,200"
    ],
    "answer": 3,
    "explanation": "(26,000 + 1,560) × 1.20 = £33,072.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-21",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional tariff schedule, not current law. £1 = ¥192 = $1.28; €1 = £0.85. VAT = 20% of value plus duty.",
    "table": {
      "headers": [
        "Shipment value tier",
        "Duty rate"
      ],
      "rows": [
        [
          "First £5,000",
          "0%"
        ],
        [
          "Next £15,000",
          "6%"
        ],
        [
          "Above £20,000",
          "11%"
        ]
      ]
    },
    "prompt": "A US supplier invoices the retailer for $19,200. If the retailer resells the entire batch in Germany for €24,000 (excluding German VAT), what is the net profit in GBP after paying UK duty (assume UK VAT is reclaimed)?",
    "options": [
      "£3,980",
      "£4,400",
      "£4,800",
      "£5,120",
      "£5,400"
    ],
    "answer": 2,
    "explanation": "Invoice £15,000. Duty applies only to £10,000 above the exempt £5,000: £600. Revenue €24,000 × 0.85 = £20,400. Profit = £4,800.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-22",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional tariff schedule, not current law. £1 = ¥192 = $1.28; €1 = £0.85. VAT = 20% of value plus duty.",
    "table": {
      "headers": [
        "Shipment value tier",
        "Duty rate"
      ],
      "rows": [
        [
          "First £5,000",
          "0%"
        ],
        [
          "Next £15,000",
          "6%"
        ],
        [
          "Above £20,000",
          "11%"
        ]
      ]
    },
    "prompt": "If the Japanese Yen strengthens by 4% against the Pound (meaning £1 buys 4% fewer Yen), how much more in GBP does a ¥3,840,000 invoice cost before taxes?",
    "options": [
      "£800.00",
      "£833.33",
      "£866.67",
      "£912.50",
      "£960.00"
    ],
    "answer": 1,
    "explanation": "3,840,000/(192 × 0.96) − 3,840,000/192 ≈ £833.33.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-23",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional tariff schedule, not current law. £1 = ¥192 = $1.28; €1 = £0.85. VAT = 20% of value plus duty.",
    "table": {
      "headers": [
        "Shipment value tier",
        "Duty rate"
      ],
      "rows": [
        [
          "First £5,000",
          "0%"
        ],
        [
          "Next £15,000",
          "6%"
        ],
        [
          "Above £20,000",
          "11%"
        ]
      ]
    },
    "prompt": "A shipment has a total duty bill of £1,230. What was its pre-tax invoice value in USD?",
    "options": [
      "$28,400",
      "$29,440",
      "$30,080",
      "$30,720",
      "$31,360"
    ],
    "answer": 1,
    "explanation": "First £20,000 incurs £900. Remaining £330/0.11 = £3,000. £23,000 × 1.28 = $29,440.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-24",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional admissions funnel. Treat rates as expected proportions, rounding final expected headcounts only.",
    "table": {
      "headers": [
        "Faculty",
        "Applications",
        "Interview %",
        "Offer % of interviews",
        "Accept % of offers"
      ],
      "rows": [
        [
          "Medicine",
          3600,
          35,
          40,
          85
        ],
        [
          "Engineering",
          4500,
          60,
          75,
          50
        ],
        [
          "Law",
          2800,
          45,
          50,
          70
        ],
        [
          "Economics",
          3200,
          50,
          65,
          55
        ]
      ]
    },
    "prompt": "Which faculty had the highest overall conversion rate from initial application to accepted offer?",
    "options": [
      "Medicine",
      "Engineering",
      "Law",
      "Economics",
      "Engineering and Economics tied"
    ],
    "answer": 1,
    "explanation": "Medicine 11.9%; Engineering 22.5%; Law 15.75%; Economics 17.875%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-25",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional admissions funnel. Treat rates as expected proportions, rounding final expected headcounts only.",
    "table": {
      "headers": [
        "Faculty",
        "Applications",
        "Interview %",
        "Offer % of interviews",
        "Accept % of offers"
      ],
      "rows": [
        [
          "Medicine",
          3600,
          35,
          40,
          85
        ],
        [
          "Engineering",
          4500,
          60,
          75,
          50
        ],
        [
          "Law",
          2800,
          45,
          50,
          70
        ],
        [
          "Economics",
          3200,
          50,
          65,
          55
        ]
      ]
    },
    "prompt": "Approximately how many more students are expected to accept offers in Engineering than in Medicine and Law combined (nearest whole number)?",
    "options": [
      "178",
      "192",
      "209",
      "143",
      "241"
    ],
    "answer": 3,
    "explanation": "Expected difference = 4,500 × 0.225 − 3,600 × 0.119 − 2,800 × 0.1575 = 143.1 ≈ 143.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-26",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional admissions funnel. Treat rates as expected proportions, rounding final expected headcounts only.",
    "table": {
      "headers": [
        "Faculty",
        "Applications",
        "Interview %",
        "Offer % of interviews",
        "Accept % of offers"
      ],
      "rows": [
        [
          "Medicine",
          3600,
          35,
          40,
          85
        ],
        [
          "Engineering",
          4500,
          60,
          75,
          50
        ],
        [
          "Law",
          2800,
          45,
          50,
          70
        ],
        [
          "Economics",
          3200,
          50,
          65,
          55
        ]
      ]
    },
    "prompt": "In Economics, 12% of students who accepted offers deferred entry to the following year. How many Economics students actually enrolled in the current year? Round the expected count to the nearest whole number.",
    "options": [
      "488",
      "503",
      "514",
      "528",
      "542"
    ],
    "answer": 1,
    "explanation": "3,200 × 0.50 × 0.65 × 0.55 × 0.88 = 503.36 ≈ 503.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-27",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional admissions funnel. Treat rates as expected proportions, rounding final expected headcounts only.",
    "table": {
      "headers": [
        "Faculty",
        "Applications",
        "Interview %",
        "Offer % of interviews",
        "Accept % of offers"
      ],
      "rows": [
        [
          "Medicine",
          3600,
          35,
          40,
          85
        ],
        [
          "Engineering",
          4500,
          60,
          75,
          50
        ],
        [
          "Law",
          2800,
          45,
          50,
          70
        ],
        [
          "Economics",
          3200,
          50,
          65,
          55
        ]
      ]
    },
    "prompt": "Across all four faculties, what was the total number of applicants who were interviewed but did NOT receive an offer?",
    "options": [
      "2,348",
      "2,621",
      "2,475",
      "2,530",
      "2,610"
    ],
    "answer": 1,
    "explanation": "756 + 675 + 630 + 560 = 2,621.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-28",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional admissions funnel. Treat rates as expected proportions, rounding final expected headcounts only.",
    "table": {
      "headers": [
        "Faculty",
        "Applications",
        "Interview %",
        "Offer % of interviews",
        "Accept % of offers"
      ],
      "rows": [
        [
          "Medicine",
          3600,
          35,
          40,
          85
        ],
        [
          "Engineering",
          4500,
          60,
          75,
          50
        ],
        [
          "Law",
          2800,
          45,
          50,
          70
        ],
        [
          "Economics",
          3200,
          50,
          65,
          55
        ]
      ]
    },
    "prompt": "If Medicine wants to enroll 476 students next year while keeping its interview, offer, and acceptance rates identical, how many applications does it need?",
    "options": [
      "3,800",
      "3,900",
      "4,000",
      "4,100",
      "4,200"
    ],
    "answer": 2,
    "explanation": "476/(0.35 × 0.40 × 0.85) = 4,000.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-29",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional solar farm, capacity 50 MW. Energy (MWh) = capacity × sun hours × days × efficiency.",
    "table": {
      "headers": [
        "Season",
        "Sun hours/day",
        "Days",
        "Efficiency %"
      ],
      "rows": [
        [
          "Spring",
          5.4,
          92,
          88
        ],
        [
          "Summer",
          7.8,
          92,
          82
        ],
        [
          "Autumn",
          4.1,
          91,
          90
        ],
        [
          "Winter",
          2.2,
          90,
          92
        ]
      ]
    },
    "prompt": "How much total electricity (in MWh) did the solar farm generate over the entire 365-day year? Give the total to one decimal place.",
    "options": [
      "72,418 MWh",
      "75,096 MWh",
      "77,178.3 MWh",
      "79,112 MWh",
      "81,040 MWh"
    ],
    "answer": 2,
    "explanation": "Spring 21,859.2; summer 29,421.6; autumn 16,789.5; winter 9,108. Sum 77,178.3 MWh.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-30",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional solar farm, capacity 50 MW. Energy (MWh) = capacity × sun hours × days × efficiency.",
    "table": {
      "headers": [
        "Season",
        "Sun hours/day",
        "Days",
        "Efficiency %"
      ],
      "rows": [
        [
          "Spring",
          5.4,
          92,
          88
        ],
        [
          "Summer",
          7.8,
          92,
          82
        ],
        [
          "Autumn",
          4.1,
          91,
          90
        ],
        [
          "Winter",
          2.2,
          90,
          92
        ]
      ]
    },
    "prompt": "What percentage of the entire year's electricity was generated during Summer?",
    "options": [
      "36.4%",
      "38.1%",
      "39.2%",
      "41.5%",
      "43.0%"
    ],
    "answer": 1,
    "explanation": "29,421.6/77,178.3 × 100 ≈ 38.1%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-31",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional solar farm, capacity 50 MW. Energy (MWh) = capacity × sun hours × days × efficiency.",
    "table": {
      "headers": [
        "Season",
        "Sun hours/day",
        "Days",
        "Efficiency %"
      ],
      "rows": [
        [
          "Spring",
          5.4,
          92,
          88
        ],
        [
          "Summer",
          7.8,
          92,
          82
        ],
        [
          "Autumn",
          4.1,
          91,
          90
        ],
        [
          "Winter",
          2.2,
          90,
          92
        ]
      ]
    },
    "prompt": "If 30% of Winter output is stored in a battery with an 85% round-trip efficiency and sold at £140/MWh, while the remaining 70% is sold directly to the grid at £95/MWh, what is total Winter revenue?",
    "options": [
      "£912,450",
      "£930,837.60",
      "£976,140",
      "£998,424",
      "£1,024,500"
    ],
    "answer": 1,
    "explanation": "9,108 × (0.30 × 0.85 × 140 + 0.70 × 95) = £930,837.60.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-32",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional solar farm, capacity 50 MW. Energy (MWh) = capacity × sun hours × days × efficiency.",
    "table": {
      "headers": [
        "Season",
        "Sun hours/day",
        "Days",
        "Efficiency %"
      ],
      "rows": [
        [
          "Spring",
          5.4,
          92,
          88
        ],
        [
          "Summer",
          7.8,
          92,
          82
        ],
        [
          "Autumn",
          4.1,
          91,
          90
        ],
        [
          "Winter",
          2.2,
          90,
          92
        ]
      ]
    },
    "prompt": "By what percentage does daily average electricity generation drop from Spring to Autumn? Give your answer to one decimal place.",
    "options": [
      "21.8%",
      "22.3%",
      "23.1%",
      "24.5%",
      "25.2%"
    ],
    "answer": 1,
    "explanation": "Spring daily 237.6 MWh, autumn 184.5 MWh. (237.6−184.5)/237.6 × 100 ≈ 22.35%, which rounds to 22.3% to one decimal.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-33",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional solar farm, capacity 50 MW. Energy (MWh) = capacity × sun hours × days × efficiency.",
    "table": {
      "headers": [
        "Season",
        "Sun hours/day",
        "Days",
        "Efficiency %"
      ],
      "rows": [
        [
          "Spring",
          5.4,
          92,
          88
        ],
        [
          "Summer",
          7.8,
          92,
          82
        ],
        [
          "Autumn",
          4.1,
          91,
          90
        ],
        [
          "Winter",
          2.2,
          90,
          92
        ]
      ]
    },
    "prompt": "If upgrading the cooling system increases Summer efficiency from 82% to 87%, how many additional MWh are produced in Summer?",
    "options": [
      "1,620 MWh",
      "1,794 MWh",
      "1,840 MWh",
      "1,912 MWh",
      "2,015 MWh"
    ],
    "answer": 1,
    "explanation": "50 × 7.8 × 92 × (0.87−0.82) = 1,794.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-34",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional solar farm, capacity 50 MW. Energy (MWh) = capacity × sun hours × days × efficiency.",
    "table": {
      "headers": [
        "Season",
        "Sun hours/day",
        "Days",
        "Efficiency %"
      ],
      "rows": [
        [
          "Spring",
          5.4,
          92,
          88
        ],
        [
          "Summer",
          7.8,
          92,
          82
        ],
        [
          "Autumn",
          4.1,
          91,
          90
        ],
        [
          "Winter",
          2.2,
          90,
          92
        ]
      ]
    },
    "prompt": "One average household consumes 3.8 MWh per year. Approximately how many households can this solar farm power annually (based on Q29)?",
    "options": [
      "19,057",
      "19,762",
      "20,310",
      "20,819",
      "21,326"
    ],
    "answer": 2,
    "explanation": "77,178.3/3.8 ≈ 20,310.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-35",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional daily input 480 ML. 1 ML = 1,000,000 litres.",
    "table": {
      "headers": [
        "Reservoir",
        "Input share %",
        "Leakage %"
      ],
      "rows": [
        [
          "North",
          45,
          14
        ],
        [
          "East",
          35,
          22
        ],
        [
          "South",
          20,
          9
        ]
      ]
    },
    "prompt": "How many megalitres of water actually reach end consumers each day across the whole city?",
    "options": [
      "392.40 ML",
      "399.36 ML",
      "404.16 ML",
      "411.84 ML",
      "418.20 ML"
    ],
    "answer": 2,
    "explanation": "216 × 0.86 + 168 × 0.78 + 96 × 0.91 = 404.16 ML.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-36",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional daily input 480 ML. 1 ML = 1,000,000 litres.",
    "table": {
      "headers": [
        "Reservoir",
        "Input share %",
        "Leakage %"
      ],
      "rows": [
        [
          "North",
          45,
          14
        ],
        [
          "East",
          35,
          22
        ],
        [
          "South",
          20,
          9
        ]
      ]
    },
    "prompt": "What is the overall weighted leakage rate of the city's water network?",
    "options": [
      "15.0%",
      "15.4%",
      "15.8%",
      "16.2%",
      "16.8%"
    ],
    "answer": 2,
    "explanation": "0.45 × 14% + 0.35 × 22% + 0.20 × 9% = 15.8%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-37",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional daily input 480 ML. 1 ML = 1,000,000 litres.",
    "table": {
      "headers": [
        "Reservoir",
        "Input share %",
        "Leakage %"
      ],
      "rows": [
        [
          "North",
          45,
          14
        ],
        [
          "East",
          35,
          22
        ],
        [
          "South",
          20,
          9
        ]
      ]
    },
    "prompt": "If the city has a population of 2.4 million, how many litres of delivered water per person per day are available?",
    "options": [
      "163.5 L",
      "166.4 L",
      "168.4 L",
      "171.6 L",
      "174.2 L"
    ],
    "answer": 2,
    "explanation": "404.16 million litres / 2.4 million people = 168.4 L.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-38",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional daily input 480 ML. 1 ML = 1,000,000 litres.",
    "table": {
      "headers": [
        "Reservoir",
        "Input share %",
        "Leakage %"
      ],
      "rows": [
        [
          "North",
          45,
          14
        ],
        [
          "East",
          35,
          22
        ],
        [
          "South",
          20,
          9
        ]
      ]
    },
    "prompt": "Repairing East Reservoir’s pipes cuts its leakage rate in half. How much water (in megalitres) does this save over a 30-day month?",
    "options": [
      "524.8 ML",
      "554.4 ML",
      "588.0 ML",
      "612.2 ML",
      "640.5 ML"
    ],
    "answer": 1,
    "explanation": "168 × 0.11 × 30 = 554.4 ML.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "QR-DI03-39",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional daily input 480 ML. 1 ML = 1,000,000 litres.",
    "table": {
      "headers": [
        "Reservoir",
        "Input share %",
        "Leakage %"
      ],
      "rows": [
        [
          "North",
          45,
          14
        ],
        [
          "East",
          35,
          22
        ],
        [
          "South",
          20,
          9
        ]
      ]
    },
    "prompt": "If treatment costs £180 per megalitre pumped at the reservoirs, how much money is wasted every day due to total pipeline leakage?",
    "options": [
      "£13,651.20",
      "£14,040.00",
      "£14,515.20",
      "£15,120.00",
      "£15,642.40"
    ],
    "answer": 0,
    "explanation": "480 × 0.158 × £180 = £13,651.20.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "DM-DI03-9",
    "section": "DM",
    "topic": "Interpreting information",
    "stimulus": "Fictional study or dataset. Use only the stated information.\n\nA 2025 study tracked 1,200 software engineers across four companies over 12 months. Company Alpha (100% remote) saw code commits rise by 18%, but self-reported burnout rose from 22% to 34%. Company Beta (hybrid: 3 days in-office) saw code commits rise by 12%, while burnout dropped from 28% to 21%. Company Gamma (100% in-office) saw code commits fall by 4%, and voluntary attrition reached 19%—the highest in the cohort. Company Delta (hybrid: 2 days in-office) had the lowest burnout rate at 16% by year-end, though its code commits remained flat (0% change).",
    "prompt": "Does each conclusion follow from the data? Select Yes or No.",
    "statements": [
      "Both observed hybrid companies had lower year-end burnout rates than the observed fully remote company.",
      "Company Gamma’s 19% voluntary attrition rate was directly caused by its mandatory 100% in-office policy.",
      "In Company Alpha, more than one-third of tracked engineers reported experiencing burnout at the end of the 12-month study.",
      "Company Beta achieved a greater absolute increase in total code commits than Company Alpha.",
      "At the start of the study, Company Beta had a higher burnout rate than Company Alpha."
    ],
    "answer": [
      0,
      1,
      0,
      1,
      0
    ],
    "explanation": "1. Yes — Both observed hybrid companies had lower reported year-end burnout than Alpha.\n2. No — The study establishes an association, not direct causation.\n3. Yes — 34% exceeds one third.\n4. No — Absolute commit counts require the starting counts.\n5. Yes — 28% exceeds 22%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "DM-DI03-10",
    "section": "DM",
    "topic": "Interpreting information",
    "stimulus": "Fictional study or dataset. Use only the stated information.\n\nFive years after Country Z introduced a 20% tax on sugar-sweetened beverages (SSBs), per-capita consumption of taxed SSBs fell by 31%, while sales of artificially sweetened (\"diet\") drinks rose by 24%. During the same five-year window, childhood obesity among 6–11-year-olds declined from 19.4% to 17.8%, whereas adult obesity rose from 26.1% to 28.5%. Total daily caloric intake per capita remained statistically unchanged across the adult population.",
    "prompt": "Does each conclusion follow from the data? Select Yes or No.",
    "statements": [
      "The decline in childhood obesity among 6–11-year-olds proves that the 20% SSB tax was effective in reducing children's weight.",
      "Adults compensated for drinking fewer taxed SSBs by consuming more calories from other food or beverage sources.",
      "The volume of diet drinks sold in Country Z five years after the tax exceeded the volume of taxed SSBs sold.",
      "A smaller proportion of 6–11-year-olds in Country Z were obese five years after the tax than at the time the tax was introduced.",
      "Artificially sweetened drinks were exempt from the 20% SSB tax."
    ],
    "answer": [
      1,
      1,
      1,
      0,
      1
    ],
    "explanation": "1. No — The observed decline alone does not establish a causal effect of the tax.\n2. No — Aggregate consumption and calorie data do not establish the specific behaviour of adults.\n3. No — Starting sales volumes are unknown.\n4. Yes — 17.8% is lower than 19.4%.\n5. No — The exact tax status of diet drinks is not given.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "DM-DI03-11",
    "section": "DM",
    "topic": "Interpreting information",
    "stimulus": "Fictional study or dataset. Use only the stated information.\n\nCity Metro recorded 420 million passenger journeys in 2025. Automated fare gates were installed at 65% of stations (accounting for 80% of all passenger entries). An audit estimated an overall fare evasion rate of 3.2% across the network. At gated stations, the evasion rate was 1.1%. Inspectors issued 95,000 penalty fares during the year, recovering £7.6 million in fines, while the cost of employing the inspection team was £8.2 million. Assume one entry per passenger journey for the calculations.",
    "prompt": "Does each conclusion follow from the data? Select Yes or No.",
    "statements": [
      "More than half of all fare evasions on the City Metro occurred at the 35% of stations without automated fare gates.",
      "The fare inspection program operated at a net financial loss of £600,000 in 2025 when comparing fines recovered to employment costs.",
      "The average penalty fare collected per issued fine was £80.",
      "Installing automated fare gates at the remaining 35% of stations would reduce the network-wide evasion rate to 1.1%.",
      "Over 13 million passenger journeys in 2025 involved fare evasion."
    ],
    "answer": [
      0,
      0,
      0,
      1,
      0
    ],
    "explanation": "1. Yes — Gated share is 0.80 × 1.1% = 0.88% of entries; ungated share is 3.2% − 0.88% = 2.32%, more than half of all evasion.\n2. Yes — £7.6m − £8.2m = −£0.6m.\n3. Yes — £7.6m / 95,000 = £80 per issued penalty.\n4. No — Gating other stations need not reproduce the same rate.\n5. Yes — 420m × 3.2% = 13.44m.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  },
  {
    "id": "DM-DI03-12",
    "section": "DM",
    "topic": "Interpreting information",
    "stimulus": "Fictional study or dataset. Use only the stated information.\n\nIn Region K, wind turbines generated 44% of total electricity in 2025, up from 36% in 2023. Because transmission lines to neighboring regions lacked capacity, 14% of all wind energy generated in 2025 had to be curtailed (wasted), costing grid operators £310 million in constraint payments to wind farms. Despite higher wind generation, average wholesale electricity prices rose by 9% in 2025 because natural gas power plants still set the marginal price during 78% of all hours in the year.",
    "prompt": "Does each conclusion follow from the data? Select Yes or No.",
    "statements": [
      "Without transmission bottlenecks, wind energy would have accounted for more than 50% of Region K’s total electricity consumption in 2025.",
      "Natural gas power plants generated 78% of Region K’s total electricity in 2025.",
      "Grid operators paid wind farms £310 million in constraint payments associated with curtailed wind energy.",
      "Average wholesale electricity prices in Region K were higher in 2025 than in 2023.",
      "The proportion of Region K's electricity generated by wind increased by 8 percentage points between 2023 and 2025."
    ],
    "answer": [
      1,
      1,
      0,
      1,
      0
    ],
    "explanation": "1. No — The counterfactual consumption mix is not established by generation shares.\n2. No — Marginal-price hours are not generation share.\n3. Yes — The passage states the constraint payments for curtailed wind.\n4. No — The 2024 baseline relative to 2023 is not specified.\n5. Yes — 44% − 36% = 8 percentage points.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied fictional dataset"
  }
]);
