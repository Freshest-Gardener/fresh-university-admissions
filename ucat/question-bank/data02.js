/* Edited 80-question data/statistics draft, fictional datasets and corrected keys. */
window.FRESH_UCAT_BANK.push(...[
  {
    "id": "QR-DI001",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Diagnostic Imaging Department Throughput. Use the table below showing annual scan volume and operational metrics across four imaging modalities at a tertiary hospital:",
    "prompt": "Across all four modalities combined, what percentage of total scans were performed on outpatients (to 1 decimal place)?",
    "options": [
      "60.5%",
      "61.8%",
      "63.0%",
      "58.2%",
      "59.5%"
    ],
    "answer": 0,
    "explanation": "22,400/37,000 × 100 = 60.54…%, or 60.5%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Modality",
        "Inpatient Scans",
        "Outpatient Scans",
        "Scan Fee / Patient (£)",
        "Machine Maintenance (£k / yr)",
        "Mean Scan Time (mins)"
      ],
      "rows": [
        [
          "MRI",
          "3,200",
          "4,800",
          "£350",
          "£240",
          "40"
        ],
        [
          "CT",
          "6,500",
          "5,500",
          "£180",
          "£180",
          "15"
        ],
        [
          "Ultrasound",
          "4,000",
          "11,000",
          "£90",
          "£60",
          "20"
        ],
        [
          "PET-CT",
          "900",
          "1,100",
          "£850",
          "£320",
          "50"
        ]
      ]
    }
  },
  {
    "id": "QR-DI002",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Diagnostic Imaging Department Throughput. Use the table below showing annual scan volume and operational metrics across four imaging modalities at a tertiary hospital:",
    "prompt": "Which modality generated the highest net revenue (Total Scan Fees minus Annual Machine Maintenance)?",
    "options": [
      "MRI and CT tied",
      "MRI",
      "CT",
      "Ultrasound",
      "PET-CT"
    ],
    "answer": 1,
    "explanation": "MRI £2,560,000; CT £1,980,000; ultrasound £1,290,000; PET-CT £1,380,000. MRI is largest.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Modality",
        "Inpatient Scans",
        "Outpatient Scans",
        "Scan Fee / Patient (£)",
        "Machine Maintenance (£k / yr)",
        "Mean Scan Time (mins)"
      ],
      "rows": [
        [
          "MRI",
          "3,200",
          "4,800",
          "£350",
          "£240",
          "40"
        ],
        [
          "CT",
          "6,500",
          "5,500",
          "£180",
          "£180",
          "15"
        ],
        [
          "Ultrasound",
          "4,000",
          "11,000",
          "£90",
          "£60",
          "20"
        ],
        [
          "PET-CT",
          "900",
          "1,100",
          "£850",
          "£320",
          "50"
        ]
      ]
    }
  },
  {
    "id": "QR-DI003",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Diagnostic Imaging Department Throughput. Use the table below showing annual scan volume and operational metrics across four imaging modalities at a tertiary hospital:",
    "prompt": "How many total machine operating hours were logged by CT and Ultrasound combined over the entire year?",
    "options": [
      "8,000 hours",
      "8,500 hours",
      "9,000 hours",
      "9,500 hours",
      "7,500 hours"
    ],
    "answer": 0,
    "explanation": "CT 12,000 × 15/60 = 3,000 h; ultrasound 15,000 × 20/60 = 5,000 h; total 8,000 h.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Modality",
        "Inpatient Scans",
        "Outpatient Scans",
        "Scan Fee / Patient (£)",
        "Machine Maintenance (£k / yr)",
        "Mean Scan Time (mins)"
      ],
      "rows": [
        [
          "MRI",
          "3,200",
          "4,800",
          "£350",
          "£240",
          "40"
        ],
        [
          "CT",
          "6,500",
          "5,500",
          "£180",
          "£180",
          "15"
        ],
        [
          "Ultrasound",
          "4,000",
          "11,000",
          "£90",
          "£60",
          "20"
        ],
        [
          "PET-CT",
          "900",
          "1,100",
          "£850",
          "£320",
          "50"
        ]
      ]
    }
  },
  {
    "id": "QR-DI004",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Diagnostic Imaging Department Throughput. Use the table below showing annual scan volume and operational metrics across four imaging modalities at a tertiary hospital:",
    "prompt": "If MRI scan fees are increased by 10% next year, causing outpatient MRI volume to drop by 15% while inpatient MRI volume remains unchanged, what will be the net change in annual MRI scan fee revenue?",
    "options": [
      "Increase of £16,800",
      "Increase of £28,000",
      "Decrease of £16,800",
      "Decrease of £8,400",
      "Increase of £2,800"
    ],
    "answer": 4,
    "explanation": "Old revenue = 8,000 × £350 = £2,800,000. New volume = 3,200 + 4,800 × 0.85 = 7,280. New fee £385 gives £2,802,800, an increase of £2,800.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Modality",
        "Inpatient Scans",
        "Outpatient Scans",
        "Scan Fee / Patient (£)",
        "Machine Maintenance (£k / yr)",
        "Mean Scan Time (mins)"
      ],
      "rows": [
        [
          "MRI",
          "3,200",
          "4,800",
          "£350",
          "£240",
          "40"
        ],
        [
          "CT",
          "6,500",
          "5,500",
          "£180",
          "£180",
          "15"
        ],
        [
          "Ultrasound",
          "4,000",
          "11,000",
          "£90",
          "£60",
          "20"
        ],
        [
          "PET-CT",
          "900",
          "1,100",
          "£850",
          "£320",
          "50"
        ]
      ]
    }
  },
  {
    "id": "QR-DI005",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Diagnostic Imaging Department Throughput. Use the table below showing annual scan volume and operational metrics across four imaging modalities at a tertiary hospital:",
    "prompt": "What is the overall weighted mean scan duration (in minutes) across all 37,000 scans performed in the department (to 1 decimal place)?",
    "options": [
      "23.5 minutes",
      "24.3 minutes",
      "25.1 minutes",
      "26.0 minutes",
      "22.8 minutes"
    ],
    "answer": 1,
    "explanation": "(8,000×40 + 12,000×15 + 15,000×20 + 2,000×50)/37,000 = 24.324… min.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Modality",
        "Inpatient Scans",
        "Outpatient Scans",
        "Scan Fee / Patient (£)",
        "Machine Maintenance (£k / yr)",
        "Mean Scan Time (mins)"
      ],
      "rows": [
        [
          "MRI",
          "3,200",
          "4,800",
          "£350",
          "£240",
          "40"
        ],
        [
          "CT",
          "6,500",
          "5,500",
          "£180",
          "£180",
          "15"
        ],
        [
          "Ultrasound",
          "4,000",
          "11,000",
          "£90",
          "£60",
          "20"
        ],
        [
          "PET-CT",
          "900",
          "1,100",
          "£850",
          "£320",
          "50"
        ]
      ]
    }
  },
  {
    "id": "QR-DI006",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Multi-Centre Oncology Survival & Toxicity Audit. A clinical network audited 2,400 patients treated with four targeted cancer regimens over 24 months:",
    "prompt": "Across all 2,400 patients, how many patients achieved an Objective Response?",
    "options": [
      "1,720",
      "1,780",
      "1,560",
      "1,620",
      "1,680"
    ],
    "answer": 3,
    "explanation": "520+450+250+400 = 1,620.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Regimen",
        "Patients Treated",
        "Objective Response Rate (%)",
        "Grade 3–4 Toxicity Rate (%)",
        "24-Month Overall Survival (%)",
        "Drug Cost / Patient (£)"
      ],
      "rows": [
        [
          "Regimen A",
          "800",
          "65%",
          "18%",
          "72%",
          "£12,000"
        ],
        [
          "Regimen B",
          "600",
          "75%",
          "28%",
          "78%",
          "£18,000"
        ],
        [
          "Regimen C",
          "500",
          "50%",
          "10%",
          "64%",
          "£9,000"
        ],
        [
          "Regimen D",
          "500",
          "80%",
          "34%",
          "82%",
          "£24,000"
        ]
      ]
    }
  },
  {
    "id": "QR-DI007",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Multi-Centre Oncology Survival & Toxicity Audit. A clinical network audited 2,400 patients treated with four targeted cancer regimens over 24 months:",
    "prompt": "How many more patients experienced Grade 3–4 toxicity on Regimen B and Regimen D combined than on Regimen A and Regimen C combined?",
    "options": [
      "124",
      "134",
      "144",
      "154",
      "164"
    ],
    "answer": 2,
    "explanation": "(168+170)−(144+50)=144.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Regimen",
        "Patients Treated",
        "Objective Response Rate (%)",
        "Grade 3–4 Toxicity Rate (%)",
        "24-Month Overall Survival (%)",
        "Drug Cost / Patient (£)"
      ],
      "rows": [
        [
          "Regimen A",
          "800",
          "65%",
          "18%",
          "72%",
          "£12,000"
        ],
        [
          "Regimen B",
          "600",
          "75%",
          "28%",
          "78%",
          "£18,000"
        ],
        [
          "Regimen C",
          "500",
          "50%",
          "10%",
          "64%",
          "£9,000"
        ],
        [
          "Regimen D",
          "500",
          "80%",
          "34%",
          "82%",
          "£24,000"
        ]
      ]
    }
  },
  {
    "id": "QR-DI008",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Multi-Centre Oncology Survival & Toxicity Audit. A clinical network audited 2,400 patients treated with four targeted cancer regimens over 24 months:",
    "prompt": "Which regimen had the lowest drug cost per patient surviving at 24 months (Total Regimen Drug Cost ÷ Number of 24-Month Survivors)?",
    "options": [
      "Regimen C",
      "Regimen D",
      "Regimen A and Regimen C tied",
      "Regimen A",
      "Regimen B"
    ],
    "answer": 0,
    "explanation": "Cost divided by survival proportion: A ≈ £16,667, B ≈ £23,077, C ≈ £14,063, D ≈ £29,268. C is lowest.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Regimen",
        "Patients Treated",
        "Objective Response Rate (%)",
        "Grade 3–4 Toxicity Rate (%)",
        "24-Month Overall Survival (%)",
        "Drug Cost / Patient (£)"
      ],
      "rows": [
        [
          "Regimen A",
          "800",
          "65%",
          "18%",
          "72%",
          "£12,000"
        ],
        [
          "Regimen B",
          "600",
          "75%",
          "28%",
          "78%",
          "£18,000"
        ],
        [
          "Regimen C",
          "500",
          "50%",
          "10%",
          "64%",
          "£9,000"
        ],
        [
          "Regimen D",
          "500",
          "80%",
          "34%",
          "82%",
          "£24,000"
        ]
      ]
    }
  },
  {
    "id": "QR-DI009",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Multi-Centre Oncology Survival & Toxicity Audit. A clinical network audited 2,400 patients treated with four targeted cancer regimens over 24 months:",
    "prompt": "Across the entire cohort of 2,400 patients, what was the overall 24-month mortality rate (percentage of patients who did not survive to 24 months) (to 1 decimal place)?",
    "options": [
      "27.5%",
      "24.5%",
      "25.5%",
      "26.1%",
      "26.5%"
    ],
    "answer": 3,
    "explanation": "Survivors = 576 + 468 + 320 + 410 = 1,774. Mortality = (2,400 − 1,774)/2,400 × 100 = 26.0833…%, or 26.1% to one decimal place.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Regimen",
        "Patients Treated",
        "Objective Response Rate (%)",
        "Grade 3–4 Toxicity Rate (%)",
        "24-Month Overall Survival (%)",
        "Drug Cost / Patient (£)"
      ],
      "rows": [
        [
          "Regimen A",
          "800",
          "65%",
          "18%",
          "72%",
          "£12,000"
        ],
        [
          "Regimen B",
          "600",
          "75%",
          "28%",
          "78%",
          "£18,000"
        ],
        [
          "Regimen C",
          "500",
          "50%",
          "10%",
          "64%",
          "£9,000"
        ],
        [
          "Regimen D",
          "500",
          "80%",
          "34%",
          "82%",
          "£24,000"
        ]
      ]
    }
  },
  {
    "id": "QR-DI010",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Multi-Centre Oncology Survival & Toxicity Audit. A clinical network audited 2,400 patients treated with four targeted cancer regimens over 24 months:",
    "prompt": "Among patients treated with Regimen A, exactly 80% of those who achieved an Objective Response survived to 24 months. What percentage of Regimen A patients who did not achieve an Objective Response survived to 24 months (to 1 decimal place)?",
    "options": [
      "55.0%",
      "57.1%",
      "60.0%",
      "48.0%",
      "52.5%"
    ],
    "answer": 1,
    "explanation": "A has 520 responders and 576 survivors; 416 responders survive, leaving 160 of the 280 nonresponders. 160/280 = 57.1%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Regimen",
        "Patients Treated",
        "Objective Response Rate (%)",
        "Grade 3–4 Toxicity Rate (%)",
        "24-Month Overall Survival (%)",
        "Drug Cost / Patient (£)"
      ],
      "rows": [
        [
          "Regimen A",
          "800",
          "65%",
          "18%",
          "72%",
          "£12,000"
        ],
        [
          "Regimen B",
          "600",
          "75%",
          "28%",
          "78%",
          "£18,000"
        ],
        [
          "Regimen C",
          "500",
          "50%",
          "10%",
          "64%",
          "£9,000"
        ],
        [
          "Regimen D",
          "500",
          "80%",
          "34%",
          "82%",
          "£24,000"
        ]
      ]
    }
  },
  {
    "id": "QR-DI011",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Organ Transplant Waiting List & Donor Matching. Data for a national transplant registry in 2025:",
    "prompt": "What was the total number of patients remaining on the Active Waitlist across all four organs on December 31, 2025?",
    "options": [
      "6,090",
      "6,010",
      "6,030",
      "6,050",
      "6,070"
    ],
    "answer": 2,
    "explanation": "Year-end totals are 4,800, 640, 325 and 265; sum = 6,030.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Organ",
        "Active Waitlist (Jan 1)",
        "New Additions in 2025",
        "Transplants Completed",
        "Removed (Too Unwell / Died)",
        "Median Wait Time (Days)"
      ],
      "rows": [
        [
          "Kidney",
          "4,800",
          "3,100",
          "2,750",
          "350",
          "540"
        ],
        [
          "Liver",
          "650",
          "950",
          "820",
          "140",
          "135"
        ],
        [
          "Heart",
          "320",
          "280",
          "210",
          "65",
          "210"
        ],
        [
          "Lung",
          "280",
          "240",
          "185",
          "70",
          "260"
        ]
      ]
    }
  },
  {
    "id": "QR-DI012",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Organ Transplant Waiting List & Donor Matching. Data for a national transplant registry in 2025:",
    "prompt": "For which organ was the percentage increase in active waitlist size from January 1 to December 31 the highest?",
    "options": [
      "Liver",
      "Heart",
      "Lung",
      "Heart and Lung tied",
      "Kidney"
    ],
    "answer": 1,
    "explanation": "Changes: kidney 0%; liver −1.54%; heart +1.56%; lung −5.36%. Heart has the highest increase.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Organ",
        "Active Waitlist (Jan 1)",
        "New Additions in 2025",
        "Transplants Completed",
        "Removed (Too Unwell / Died)",
        "Median Wait Time (Days)"
      ],
      "rows": [
        [
          "Kidney",
          "4,800",
          "3,100",
          "2,750",
          "350",
          "540"
        ],
        [
          "Liver",
          "650",
          "950",
          "820",
          "140",
          "135"
        ],
        [
          "Heart",
          "320",
          "280",
          "210",
          "65",
          "210"
        ],
        [
          "Lung",
          "280",
          "240",
          "185",
          "70",
          "260"
        ]
      ]
    }
  },
  {
    "id": "QR-DI013",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Organ Transplant Waiting List & Donor Matching. Data for a national transplant registry in 2025:",
    "prompt": "Among all patients who exited the Liver waitlist in 2025 (either via completed transplant or removal), what percentage exited due to completed transplant (to 1 decimal place)?",
    "options": [
      "86.3%",
      "88.2%",
      "82.0%",
      "84.5%",
      "85.4%"
    ],
    "answer": 4,
    "explanation": "820/(820+140)×100 = 85.4%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Organ",
        "Active Waitlist (Jan 1)",
        "New Additions in 2025",
        "Transplants Completed",
        "Removed (Too Unwell / Died)",
        "Median Wait Time (Days)"
      ],
      "rows": [
        [
          "Kidney",
          "4,800",
          "3,100",
          "2,750",
          "350",
          "540"
        ],
        [
          "Liver",
          "650",
          "950",
          "820",
          "140",
          "135"
        ],
        [
          "Heart",
          "320",
          "280",
          "210",
          "65",
          "210"
        ],
        [
          "Lung",
          "280",
          "240",
          "185",
          "70",
          "260"
        ]
      ]
    }
  },
  {
    "id": "QR-DI014",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Organ Transplant Waiting List & Donor Matching. Data for a national transplant registry in 2025:",
    "prompt": "Across all four organs combined, what was the ratio of transplants completed to patients removed (too unwell / died) (to 1 decimal place)?",
    "options": [
      "5.8 : 1",
      "6.0 : 1",
      "6.3 : 1",
      "6.6 : 1",
      "7.1 : 1"
    ],
    "answer": 2,
    "explanation": "3,965/625 = 6.344, so 6.3:1 to one decimal place.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Organ",
        "Active Waitlist (Jan 1)",
        "New Additions in 2025",
        "Transplants Completed",
        "Removed (Too Unwell / Died)",
        "Median Wait Time (Days)"
      ],
      "rows": [
        [
          "Kidney",
          "4,800",
          "3,100",
          "2,750",
          "350",
          "540"
        ],
        [
          "Liver",
          "650",
          "950",
          "820",
          "140",
          "135"
        ],
        [
          "Heart",
          "320",
          "280",
          "210",
          "65",
          "210"
        ],
        [
          "Lung",
          "280",
          "240",
          "185",
          "70",
          "260"
        ]
      ]
    }
  },
  {
    "id": "QR-DI015",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Organ Transplant Waiting List & Donor Matching. Data for a national transplant registry in 2025:",
    "prompt": "If Heart transplant capacity increases by 20% in 2026 while new additions (280) and removals (65) remain at 2025 levels, how many patients will be on the active Heart waitlist on December 31, 2026?",
    "options": [
      "318",
      "328",
      "288",
      "298",
      "308"
    ],
    "answer": 2,
    "explanation": "Heart starts 2026 at 325. New capacity is 210 × 1.2 = 252. Ending count = 325 + 280 − 252 − 65 = 288.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Organ",
        "Active Waitlist (Jan 1)",
        "New Additions in 2025",
        "Transplants Completed",
        "Removed (Too Unwell / Died)",
        "Median Wait Time (Days)"
      ],
      "rows": [
        [
          "Kidney",
          "4,800",
          "3,100",
          "2,750",
          "350",
          "540"
        ],
        [
          "Liver",
          "650",
          "950",
          "820",
          "140",
          "135"
        ],
        [
          "Heart",
          "320",
          "280",
          "210",
          "65",
          "210"
        ],
        [
          "Lung",
          "280",
          "240",
          "185",
          "70",
          "260"
        ]
      ]
    }
  },
  {
    "id": "QR-DI016",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Hospital Energy, Water & Medical Waste Audit. Resource consumption across three hospital wings during Q3 (90 days): (Assume 1 month = 30 days and 1 week = 7 days for exact proportional scaling.)",
    "prompt": "How many total kilowatt-hours (kWh) of electricity were consumed across all three wings during the entire 3-month Q3 period?",
    "options": [
      "2,238,000 kWh",
      "2,340,000 kWh",
      "2,412,000 kWh",
      "2,520,000 kWh",
      "2,640,000 kWh"
    ],
    "answer": 0,
    "explanation": "3(12,000×25+15,000×18+8,000×22)=2,238,000 kWh.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Wing",
        "Floor Area (m²)",
        "Occupied Beds (Daily Mean)",
        "Electricity (kWh / m² / month)",
        "Water (Litres / Bed / Day)",
        "Clinical Waste (kg / Bed / Week)"
      ],
      "rows": [
        [
          "Surgical",
          "12,000",
          "180",
          "25",
          "450",
          "14.0"
        ],
        [
          "Medical",
          "15,000",
          "240",
          "18",
          "350",
          "10.5"
        ],
        [
          "Maternity",
          "8,000",
          "100",
          "22",
          "500",
          "17.5"
        ]
      ]
    }
  },
  {
    "id": "QR-DI017",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Hospital Energy, Water & Medical Waste Audit. Resource consumption across three hospital wings during Q3 (90 days): (Assume 1 month = 30 days and 1 week = 7 days for exact proportional scaling.)",
    "prompt": "How many cubic metres (1 m³ = 1,000 litres) of water were used by the Medical and Maternity wings combined over the 90-day quarter?",
    "options": [
      "12,600 m³",
      "13,140 m³",
      "13,500 m³",
      "11,460 m³",
      "12,060 m³"
    ],
    "answer": 4,
    "explanation": "90(240×350+100×500)/1000=12,060 m³.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Wing",
        "Floor Area (m²)",
        "Occupied Beds (Daily Mean)",
        "Electricity (kWh / m² / month)",
        "Water (Litres / Bed / Day)",
        "Clinical Waste (kg / Bed / Week)"
      ],
      "rows": [
        [
          "Surgical",
          "12,000",
          "180",
          "25",
          "450",
          "14.0"
        ],
        [
          "Medical",
          "15,000",
          "240",
          "18",
          "350",
          "10.5"
        ],
        [
          "Maternity",
          "8,000",
          "100",
          "22",
          "500",
          "17.5"
        ]
      ]
    }
  },
  {
    "id": "QR-DI018",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Hospital Energy, Water & Medical Waste Audit. Resource consumption across three hospital wings during Q3 (90 days): (Assume 1 month = 30 days and 1 week = 7 days for exact proportional scaling.)",
    "prompt": "If clinical waste disposal costs £0.80 per kg, what was the total clinical waste disposal cost for the Surgical wing over the 90-day quarter (to the nearest £10)?",
    "options": [
      "£32,400",
      "£24,190",
      "£25,920",
      "£27,440",
      "£28,800"
    ],
    "answer": 2,
    "explanation": "180×14×90/7×0.80=£25,920.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Wing",
        "Floor Area (m²)",
        "Occupied Beds (Daily Mean)",
        "Electricity (kWh / m² / month)",
        "Water (Litres / Bed / Day)",
        "Clinical Waste (kg / Bed / Week)"
      ],
      "rows": [
        [
          "Surgical",
          "12,000",
          "180",
          "25",
          "450",
          "14.0"
        ],
        [
          "Medical",
          "15,000",
          "240",
          "18",
          "350",
          "10.5"
        ],
        [
          "Maternity",
          "8,000",
          "100",
          "22",
          "500",
          "17.5"
        ]
      ]
    }
  },
  {
    "id": "QR-DI019",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Hospital Energy, Water & Medical Waste Audit. Resource consumption across three hospital wings during Q3 (90 days): (Assume 1 month = 30 days and 1 week = 7 days for exact proportional scaling.)",
    "prompt": "Which wing consumed the most electricity per occupied bed per month?",
    "options": [
      "Medical",
      "Maternity",
      "Surgical and Maternity tied",
      "Medical and Maternity tied",
      "Surgical"
    ],
    "answer": 1,
    "explanation": "Monthly electricity per bed: about 1,667; 1,125; 1,760. Maternity is highest.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Wing",
        "Floor Area (m²)",
        "Occupied Beds (Daily Mean)",
        "Electricity (kWh / m² / month)",
        "Water (Litres / Bed / Day)",
        "Clinical Waste (kg / Bed / Week)"
      ],
      "rows": [
        [
          "Surgical",
          "12,000",
          "180",
          "25",
          "450",
          "14.0"
        ],
        [
          "Medical",
          "15,000",
          "240",
          "18",
          "350",
          "10.5"
        ],
        [
          "Maternity",
          "8,000",
          "100",
          "22",
          "500",
          "17.5"
        ]
      ]
    }
  },
  {
    "id": "QR-DI020",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Hospital Energy, Water & Medical Waste Audit. Resource consumption across three hospital wings during Q3 (90 days): (Assume 1 month = 30 days and 1 week = 7 days for exact proportional scaling.)",
    "prompt": "If electricity costs £0.25 per kWh and water costs £2.00 per m³, what was the combined electricity and water bill for the Maternity wing in Q3?",
    "options": [
      "£168,000",
      "£132,000",
      "£141,000",
      "£150,000",
      "£159,000"
    ],
    "answer": 2,
    "explanation": "528,000×0.25+4,500×2=£141,000.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Wing",
        "Floor Area (m²)",
        "Occupied Beds (Daily Mean)",
        "Electricity (kWh / m² / month)",
        "Water (Litres / Bed / Day)",
        "Clinical Waste (kg / Bed / Week)"
      ],
      "rows": [
        [
          "Surgical",
          "12,000",
          "180",
          "25",
          "450",
          "14.0"
        ],
        [
          "Medical",
          "15,000",
          "240",
          "18",
          "350",
          "10.5"
        ],
        [
          "Maternity",
          "8,000",
          "100",
          "22",
          "500",
          "17.5"
        ]
      ]
    }
  },
  {
    "id": "QR-DI021",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Community Pharmacy Prescribing & Generic Substitution. Monthly dispensing figures across four therapeutic classes at a regional pharmacy group:",
    "prompt": "How many total generic prescriptions were dispensed across all four therapeutic classes combined?",
    "options": [
      "62,400",
      "63,000",
      "63,600",
      "64,200",
      "61,800"
    ],
    "answer": 4,
    "explanation": "Generic counts: 18,000 + 21,000 + 13,800 + 9,000 = 61,800.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Therapeutic Class",
        "Total Scripts Dispensed",
        "Branded Share (%)",
        "Mean Branded Cost (£)",
        "Mean Generic Cost (£)",
        "Patient Co-Pay Exempt (%)"
      ],
      "rows": [
        [
          "Statins",
          "20,000",
          "10%",
          "£28.00",
          "£4.00",
          "85%"
        ],
        [
          "Antihypertensives",
          "25,000",
          "16%",
          "£22.00",
          "£5.00",
          "80%"
        ],
        [
          "PPIs (Antacids)",
          "15,000",
          "8%",
          "£18.00",
          "£3.00",
          "75%"
        ],
        [
          "Antidepressants",
          "12,000",
          "25%",
          "£30.00",
          "£6.00",
          "60%"
        ]
      ]
    }
  },
  {
    "id": "QR-DI022",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Community Pharmacy Prescribing & Generic Substitution. Monthly dispensing figures across four therapeutic classes at a regional pharmacy group:",
    "prompt": "What was the total dispensing ingredient cost (branded + generic) for Antihypertensives?",
    "options": [
      "£197,000",
      "£205,000",
      "£182,000",
      "£189,000",
      "£193,000"
    ],
    "answer": 4,
    "explanation": "4,000×22+21,000×5=£193,000.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Therapeutic Class",
        "Total Scripts Dispensed",
        "Branded Share (%)",
        "Mean Branded Cost (£)",
        "Mean Generic Cost (£)",
        "Patient Co-Pay Exempt (%)"
      ],
      "rows": [
        [
          "Statins",
          "20,000",
          "10%",
          "£28.00",
          "£4.00",
          "85%"
        ],
        [
          "Antihypertensives",
          "25,000",
          "16%",
          "£22.00",
          "£5.00",
          "80%"
        ],
        [
          "PPIs (Antacids)",
          "15,000",
          "8%",
          "£18.00",
          "£3.00",
          "75%"
        ],
        [
          "Antidepressants",
          "12,000",
          "25%",
          "£30.00",
          "£6.00",
          "60%"
        ]
      ]
    }
  },
  {
    "id": "QR-DI023",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Community Pharmacy Prescribing & Generic Substitution. Monthly dispensing figures across four therapeutic classes at a regional pharmacy group:",
    "prompt": "If non-exempt patients pay a flat £9.90 co-payment per prescription, how much total co-payment revenue was collected across Statins and Antidepressants combined?",
    "options": [
      "£74,250",
      "£77,220",
      "£80,190",
      "£83,160",
      "£86,130"
    ],
    "answer": 1,
    "explanation": "(20,000×0.15+12,000×0.40)×9.90=£77,220.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Therapeutic Class",
        "Total Scripts Dispensed",
        "Branded Share (%)",
        "Mean Branded Cost (£)",
        "Mean Generic Cost (£)",
        "Patient Co-Pay Exempt (%)"
      ],
      "rows": [
        [
          "Statins",
          "20,000",
          "10%",
          "£28.00",
          "£4.00",
          "85%"
        ],
        [
          "Antihypertensives",
          "25,000",
          "16%",
          "£22.00",
          "£5.00",
          "80%"
        ],
        [
          "PPIs (Antacids)",
          "15,000",
          "8%",
          "£18.00",
          "£3.00",
          "75%"
        ],
        [
          "Antidepressants",
          "12,000",
          "25%",
          "£30.00",
          "£6.00",
          "60%"
        ]
      ]
    }
  },
  {
    "id": "QR-DI024",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Community Pharmacy Prescribing & Generic Substitution. Monthly dispensing figures across four therapeutic classes at a regional pharmacy group:",
    "prompt": "How much money would the pharmacy group save on Antidepressants if the branded share were reduced from 25% to 10% (with those scripts switched to generics)?",
    "options": [
      "£43,200",
      "£45,000",
      "£48,600",
      "£36,000",
      "£40,500"
    ],
    "answer": 0,
    "explanation": "12,000×0.15×(30−6)=£43,200.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Therapeutic Class",
        "Total Scripts Dispensed",
        "Branded Share (%)",
        "Mean Branded Cost (£)",
        "Mean Generic Cost (£)",
        "Patient Co-Pay Exempt (%)"
      ],
      "rows": [
        [
          "Statins",
          "20,000",
          "10%",
          "£28.00",
          "£4.00",
          "85%"
        ],
        [
          "Antihypertensives",
          "25,000",
          "16%",
          "£22.00",
          "£5.00",
          "80%"
        ],
        [
          "PPIs (Antacids)",
          "15,000",
          "8%",
          "£18.00",
          "£3.00",
          "75%"
        ],
        [
          "Antidepressants",
          "12,000",
          "25%",
          "£30.00",
          "£6.00",
          "60%"
        ]
      ]
    }
  },
  {
    "id": "QR-DI025",
    "section": "QR",
    "topic": "Data interpretation",
    "stimulus": "Fictional practice dataset: Community Pharmacy Prescribing & Generic Substitution. Monthly dispensing figures across four therapeutic classes at a regional pharmacy group:",
    "prompt": "Across all 72,000 prescriptions dispensed, what percentage were exempt from patient co-payments (to 1 decimal place)?",
    "options": [
      "76.2%",
      "77.0%",
      "77.8%",
      "78.5%",
      "79.2%"
    ],
    "answer": 1,
    "explanation": "Exempt counts total 17,000 + 20,000 + 11,250 + 7,200 = 55,450; 55,450/72,000 = 77.0139…%, or 77.0%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Therapeutic Class",
        "Total Scripts Dispensed",
        "Branded Share (%)",
        "Mean Branded Cost (£)",
        "Mean Generic Cost (£)",
        "Patient Co-Pay Exempt (%)"
      ],
      "rows": [
        [
          "Statins",
          "20,000",
          "10%",
          "£28.00",
          "£4.00",
          "85%"
        ],
        [
          "Antihypertensives",
          "25,000",
          "16%",
          "£22.00",
          "£5.00",
          "80%"
        ],
        [
          "PPIs (Antacids)",
          "15,000",
          "8%",
          "£18.00",
          "£3.00",
          "75%"
        ],
        [
          "Antidepressants",
          "12,000",
          "25%",
          "£30.00",
          "£6.00",
          "60%"
        ]
      ]
    }
  },
  {
    "id": "QR-DI026",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "In a fictional statistical model, a screening test for a condition affecting 1% of patients has a sensitivity of 90% and a specificity of 95%. What is the Negative Predictive Value (NPV)—the probability that a patient who tests negative truly does not have the condition (to 2 decimal places)?",
    "options": [
      "99.89%",
      "99.90%",
      "99.95%",
      "95.00%",
      "98.95%"
    ],
    "answer": 0,
    "explanation": "For 10,000 people: 10 false negatives and 9,405 true negatives. 9,405/9,415 × 100 = 99.89%.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI027",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "In a fictional trial, the one-year event rates are 8.0% in group A and 5.6% in group B. Using the rate difference, what is the smallest whole number of group B participants needed for an expected reduction of at least five events compared with group A?",
    "options": [
      "250",
      "42",
      "125",
      "167",
      "209"
    ],
    "answer": 4,
    "explanation": "The difference is 0.024 per participant. 5/0.024 = 208.333…; round up to 209 to reach at least five expected events.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI028",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A serum electrolyte has a normal reference interval (defined as Mean ± 2 SD) of [136 mmol/L, 144 mmol/L]. What are the population mean and variance of this electrolyte?",
    "options": [
      "Mean = 140 mmol/L; Variance = 4",
      "Mean = 140 mmol/L; Variance = 8",
      "Mean = 140 mmol/L; Variance = 16",
      "Mean = 138 mmol/L; Variance = 4",
      "Mean = 140 mmol/L; Variance = 2"
    ],
    "answer": 0,
    "explanation": "Mean = (136+144)/2=140; SD = (144−136)/4=2; variance=4.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI029",
    "section": "DM",
    "topic": "Probability",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A surgeon performs 5 independent complex valve replacements. Each operation has a 0.90 probability of being complication-free. What is the probability that at least 4 of the 5 operations are complication-free (to 3 decimal places)?",
    "options": [
      "0.950",
      "0.991",
      "0.590",
      "0.810",
      "0.919"
    ],
    "answer": 4,
    "explanation": "0.9⁵+5×0.9⁴×0.1=0.91854≈0.919.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI030",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "In a survival analysis, Group 1 has a hazard rate of 0.04 per month and Group 2 has a hazard rate of 0.10 per month (constant hazards). What is the Hazard Ratio (HR) comparing Group 2 to Group 1?",
    "options": [
      "0.60",
      "1.60",
      "2.50",
      "4.00",
      "0.40"
    ],
    "answer": 2,
    "explanation": "0.10/0.04=2.5.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI031",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A hospital's monthly emergency admissions have a mean of 1,200 and a standard deviation of 150. What is the z-score of a month with 975 emergency admissions?",
    "options": [
      "+1.50",
      "+2.25",
      "-2.25",
      "-1.50",
      "-1.25"
    ],
    "answer": 3,
    "explanation": "(975−1200)/150=−1.5.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI032",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "In a diagnostic study, a biomarker has a Positive Likelihood Ratio (LR+) of 8.0. If a patient has a pre-test probability of 20% (pre-test odds = 0.25) and tests positive, what is their post-test probability of having the disease (to 1 decimal place)?",
    "options": [
      "40.0%",
      "61.5%",
      "66.7%",
      "80.0%",
      "88.9%"
    ],
    "answer": 2,
    "explanation": "Multiply odds: 0.25×8=2. Probability=2/(1+2)=66.7%.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI033",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A clinical trial measures pain scores (0–100) in two independent groups of size n = 100 each. Group A has a sample SD of 12 and Group B has a sample SD of 16. What is the standard error of the difference between the two group means?",
    "options": [
      "2.8",
      "4.0",
      "20.0",
      "1.4",
      "2.0"
    ],
    "answer": 4,
    "explanation": "√(12²/100+16²/100)=√4=2.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI034",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "In a cohort of 400 hospital workers:\n• 240 received the seasonal booster.\n• 80 contracted influenza during winter, of whom 30 had received the booster.\nWhat is the Relative Risk (RR) of contracting influenza for boosted workers compared to unboosted workers?",
    "options": [
      "0.75",
      "0.30",
      "0.40",
      "0.50",
      "0.60"
    ],
    "answer": 2,
    "explanation": "(30/240)/(50/160)=0.4.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI035",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A balance has a constant calibration offset of +2.5 mg and zero-mean random noise with standard deviation 0.8 mg. A 50.0 mg object is weighed. What are the expected reading and its standard deviation?",
    "options": [
      "Mean = 50.0 mg; SD = 0.8 mg",
      "Mean = 52.5 mg; SD = 2.62 mg",
      "Mean = 47.5 mg; SD = 0.8 mg",
      "Mean = 52.5 mg; SD = 0.8 mg",
      "Mean = 52.5 mg; SD = 3.3 mg"
    ],
    "answer": 3,
    "explanation": "A constant offset shifts the expected reading to 52.5 mg without changing the standard deviation of 0.8 mg.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI036",
    "section": "DM",
    "topic": "Probability",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "If Event A and Event B are mutually exclusive, with P(A) = 0.35 and P(B) = 0.45, what is P(A | B)?",
    "options": [
      "0.80",
      "0.00",
      "0.1575",
      "0.35",
      "0.45"
    ],
    "answer": 1,
    "explanation": "P(A∩B)=0, hence P(A|B)=0/0.45=0.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI037",
    "section": "DM",
    "topic": "Probability",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "If Event X and Event Y are statistically independent, with P(X) = 0.40 and P(Y) = 0.50, what is P(X ∪ Y)?",
    "options": [
      "0.50",
      "0.70",
      "0.80",
      "0.90",
      "0.20"
    ],
    "answer": 1,
    "explanation": "0.40+0.50−0.40×0.50=0.70.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI038",
    "section": "DM",
    "topic": "Probability",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A genetic screening panel tests for 3 independent autosomal recessive carrier mutations. The carrier probabilities in the general population are 0.04, 0.05, and 0.02. What is the approximate probability that a randomly screened individual is a carrier for at least one of the three mutations (to 2 decimal places)?",
    "options": [
      "0.15",
      "0.20",
      "0.09",
      "0.11",
      "0.13"
    ],
    "answer": 3,
    "explanation": "1−0.96×0.95×0.98=0.10624≈0.11.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI039",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "In a clinical dataset of 9 patients, the ordered systolic blood pressures (mmHg) are:\n110, 114, 118, 122, 126, 130, 134, 138, 142\nIf the highest value (142) is mistakenly recorded as 242, how do the median and mean change?",
    "options": [
      "Median increases by 11.1; Mean increases by 11.1",
      "Median is unchanged; Mean increases by 11.1",
      "Median increases by 4.0; Mean increases by 100.0",
      "Median is unchanged; Mean increases by 100.0",
      "Both Median and Mean are unchanged"
    ],
    "answer": 1,
    "explanation": "The fifth value is still 126. The total rises by 100, so the mean rises by 100/9≈11.1.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI040",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A hospital pharmacy stocks two brands of insulin pens: Brand X (60% of stock, 2% defect rate) and Brand Y (40% of stock, 5% defect rate). If a randomly selected pen is found to be defective, what is the probability that it came from Brand Y (to 1 decimal place)?",
    "options": [
      "62.5%",
      "71.4%",
      "37.5%",
      "50.0%",
      "60.0%"
    ],
    "answer": 0,
    "explanation": "0.40×0.05/(0.60×0.02+0.40×0.05)=0.625.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI041",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A clinical trial uses a two-sided significance level of α = 0.05 and achieves 85% statistical power. What is the probability of committing a Type II error (β) if the drug genuinely has the hypothesized clinical effect?",
    "options": [
      "0.025",
      "0.05",
      "0.15",
      "0.85",
      "0.95"
    ],
    "answer": 2,
    "explanation": "β=1−power=0.15.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI042",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A fictional service receives an average of 3 arrivals per day, following a Poisson distribution. Using e⁻³ ≈ 0.050 as supplied, what is the approximate probability of exactly one arrival?",
    "options": [
      "0.150",
      "0.224",
      "0.300",
      "0.050",
      "0.100"
    ],
    "answer": 0,
    "explanation": "With the given approximation, 3 × 0.050 = 0.150. Using the unrounded exponential gives about 0.14936.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI043",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A two-sided 99% confidence interval for a mean difference, calculated by inverting the corresponding hypothesis test, is [−0.4, +3.8]. What follows about the two-sided p-value for testing zero difference?",
    "options": [
      "The study is statistically significant at α = 0.001",
      "p < 0.01",
      "p > 0.01 (not statistically significant at the α = 0.01 level)",
      "p = 0.05",
      "The true population difference is definitely +1.7"
    ],
    "answer": 2,
    "explanation": "Zero lies strictly inside the corresponding 99% interval, so the test does not reject at 0.01; p > 0.01.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI044",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "In a multi-arm trial, 12 patients are randomly assigned to 3 equal groups of 4 patients (Group A, Group B, Group C). How many distinct ways can the 12 patients be partitioned into these 3 labelled groups?",
    "options": [
      "5,775",
      "11,880",
      "34,650",
      "479,001,600",
      "495"
    ],
    "answer": 2,
    "explanation": "C(12,4)×C(8,4)=495×70=34,650.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI045",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A hospital's readmission rate is 12%. In a random sample of 100 discharged patients, what is the standard error (SE) of the sample proportion (to 3 decimal places)?",
    "options": [
      "0.325",
      "0.011",
      "0.032",
      "0.035",
      "0.106"
    ],
    "answer": 2,
    "explanation": "√(0.12 × 0.88/100) = 0.032496…; to three decimal places this is 0.032 (round only once).",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI046",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A diagnostic score X has a mean of 40 and a variance of 25. Another independent score Y has a mean of 60 and a variance of 144. What is the standard deviation of the combined score X + Y?",
    "options": [
      "17",
      "84.5",
      "169",
      "194",
      "13"
    ],
    "answer": 4,
    "explanation": "Independent variances add: √(25+144)=13.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI047",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "In a cohort of 1,000 neonates, 40 are born preterm. Among preterm neonates, 10 develop respiratory distress syndrome (RDS). Among full-term neonates, 24 develop RDS. What is the risk difference (in percentage points) of RDS associated with preterm birth?",
    "options": [
      "34.0 percentage points",
      "41.7 percentage points",
      "2.5 percentage points",
      "22.5 percentage points",
      "25.0 percentage points"
    ],
    "answer": 3,
    "explanation": "10/40−24/960=0.25−0.025=0.225, or 22.5 percentage points.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI048",
    "section": "DM",
    "topic": "Probability",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A blood bank tests units in pools of 5 to save reagents. If a disease prevalence in donors is 0.02 (2% independent probability per donor), what is the probability that a pooled sample of 5 units tests positive (i.e., at least 1 of the 5 units is infected), to 3 decimal places?",
    "options": [
      "0.020",
      "0.096",
      "0.100",
      "0.904",
      "0.980"
    ],
    "answer": 1,
    "explanation": "1−0.98⁵=0.096079…≈0.096.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI049",
    "section": "DM",
    "topic": "Probability",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "A medical student answers 4 multiple-choice questions (each with 5 options A–E, 1 correct) purely by guessing. What is the probability that the student gets all 4 questions wrong?",
    "options": [
      "0.4096",
      "0.5904",
      "0.8000",
      "0.0016",
      "0.2000"
    ],
    "answer": 0,
    "explanation": "(4/5)⁴=0.4096.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "QR-DI050",
    "section": "QR",
    "topic": "Statistics extension",
    "stimulus": "Fictional mathematical scenario. Use the supplied assumptions only; this is not clinical guidance.",
    "prompt": "Which of the following measures of central tendency or spread is most resistant (robust) to extreme outliers?",
    "options": [
      "Sample mean and standard deviation",
      "Range and midrange",
      "Median and interquartile range (IQR)",
      "Variance and coefficient of variation",
      "Arithmetic mean and range"
    ],
    "answer": 2,
    "explanation": "The median and interquartile range use central ranks, making them generally more resistant to extreme values than mean, range or standard deviation.",
    "difficulty": "Extension",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI051",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Patients attending a follow-up service have higher readmission rates. A report claims attendance itself caused the increase.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Truncated axis",
      "Confounding by initial severity",
      "Lead-time bias",
      "Gambler's fallacy"
    ],
    "answer": 1,
    "explanation": "Patients with greater initial needs may be more likely to attend and be readmitted; the association does not establish cause.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI052",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Countries with more smartphone use have lower rates of a disease. A report claims smartphone use protects each individual.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Immortal time bias",
      "Survivorship bias",
      "Ecological fallacy and possible confounding",
      "Regression to the mean"
    ],
    "answer": 2,
    "explanation": "Aggregate country data do not establish individual causal effects.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI053",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A trial reports a change from 4.0 to 4.4 on a ten-point score with p=0.002. A headline calls it a major practical breakthrough.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Base-rate neglect",
      "Simpson's paradox",
      "Berkson's paradox",
      "Statistical significance confused with practical significance"
    ],
    "answer": 3,
    "explanation": "A low p-value does not establish the magnitude or practical importance of the effect.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI054",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Hospital Y excludes high-risk procedures before comparing its result with an unfiltered national average.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Non-comparable samples / cherry-picking",
      "Hawthorne effect",
      "Gambler's fallacy",
      "Recall bias"
    ],
    "answer": 0,
    "explanation": "The comparison uses different inclusion criteria.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI055",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "An image classifier is tested only on unmistakable examples of each class, then claimed to work on all difficult cases.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Spectrum bias / limited representativeness",
      "Immortal time bias",
      "Regression to the mean",
      "Ecological fallacy"
    ],
    "answer": 0,
    "explanation": "Clear-cut examples do not test ambiguous cases in the intended population.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI056",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "People who buy library memberships read more books. A report claims purchasing membership alone causes the difference.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Truncated axis",
      "Self-selection or confounding",
      "Lead-time bias",
      "Berkson's paradox"
    ],
    "answer": 1,
    "explanation": "Pre-existing interest in reading could influence both membership and reading.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI057",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Two of 200 users succeed with product R, versus one of 200 with standard product. The advertisement says success doubled.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Hawthorne effect",
      "Ecological fallacy",
      "Relative increase hides small absolute change",
      "Survivorship bias"
    ],
    "answer": 2,
    "explanation": "The relative increase is 100%, but the absolute increase is 0.5 percentage points, based on one extra success.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI058",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A school selects students with unusually low test scores. Their average rises on a retest with no comparison group.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Simpson's paradox",
      "Publication bias",
      "Prosecutor's fallacy",
      "Regression to the mean"
    ],
    "answer": 3,
    "explanation": "Part of the change could reflect random variation after selection on extreme scores.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI059",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Earlier screening shifts the diagnosis date earlier. Measured survival from diagnosis rises, but population mortality is unchanged.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Lead-time bias",
      "Recall bias",
      "Hawthorne effect",
      "Gambler's fallacy"
    ],
    "answer": 0,
    "explanation": "An earlier starting point can increase measured survival time without changing the outcome date.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI060",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A survey includes only applicants accepted if either of two independent abilities is high. Within the accepted group, those abilities appear negatively associated.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Berkson's paradox / selection on a collider",
      "Attrition bias",
      "Overfitting",
      "Lead-time bias"
    ],
    "answer": 0,
    "explanation": "Conditioning on acceptance, which depends on either ability, can induce an association.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI061",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Participants with an adverse outcome are asked to recall detailed exposures ten years earlier; unaffected controls are asked the same question.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Truncated axis",
      "Recall bias",
      "Immortal time bias",
      "Length-time bias"
    ],
    "answer": 1,
    "explanation": "Groups may recall past exposures differently; the direction is not guaranteed.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI062",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A report says 60% of failures came from group A, and concludes A has higher failure risk, without showing the sizes of the groups.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Hawthorne effect",
      "Simpson's paradox",
      "Base-rate neglect",
      "Regression to the mean"
    ],
    "answer": 2,
    "explanation": "Failure shares alone are insufficient; compare failures per member of each group.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI063",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A programme classifies participants as 'completed training' only if they remain enrolled for six months. Early withdrawals enter the other group. Retention is then compared from enrolment.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Ecological fallacy",
      "Recall bias",
      "Publication bias",
      "Immortal time bias"
    ],
    "answer": 3,
    "explanation": "To qualify as a completer, participants must remain during the initial period.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI064",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Of 60 completed studies, only 15 are published; the 45 unpublished studies have negative results. A review uses the published studies alone.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Publication bias",
      "Lead-time bias",
      "Berkson's paradox",
      "Gambler's fallacy"
    ],
    "answer": 0,
    "explanation": "Selective publication distorts the available evidence.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI065",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A graph labels 2015, 2020, 2023, 2024, 2025 at equal horizontal spacing and compares visual slopes.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Non-uniform time axis",
      "Simpson's paradox",
      "Base-rate neglect",
      "Reverse causation"
    ],
    "answer": 0,
    "explanation": "Equal visual distances represent unequal periods; the visual slope is misleading.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI066",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Students who choose front-row seats score 12% higher. A report says assigned front-row seats will raise all marks by 12%.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Regression to the mean",
      "Self-selection / motivation confounding",
      "Lead-time bias",
      "Immortal time bias"
    ],
    "answer": 1,
    "explanation": "Existing engagement might influence both seat choice and marks.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI067",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "New monitoring finds 40% more faults while the number of severe failures is unchanged. A report claims monitoring caused faults.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Ecological fallacy",
      "Survivorship bias",
      "Ascertainment bias",
      "Gambler's fallacy"
    ],
    "answer": 2,
    "explanation": "More intensive detection may identify previously unrecorded faults.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI068",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Method M has a higher success rate than N in each of two difficulty groups, but a lower pooled success rate.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Recall bias",
      "Hawthorne effect",
      "Lead-time bias",
      "Simpson's paradox"
    ],
    "answer": 3,
    "explanation": "Different proportions of difficult and easy cases can reverse the aggregate comparison.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI069",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A training programme is offered mainly to experienced employees. Participants perform better, so a report credits all improvement to the programme.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Confounding by initial experience",
      "Gambler's fallacy",
      "Truncated axis",
      "Ecological fallacy"
    ],
    "answer": 0,
    "explanation": "Prior ability and experience may influence both enrolment and outcome.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI070",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A year-long course has 500 starters, but only 280 complete it. Their average score gain is claimed to represent all starters.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Attrition / loss-to-follow-up bias",
      "Lead-time bias",
      "Base-rate neglect",
      "Berkson's paradox"
    ],
    "answer": 0,
    "explanation": "Outcomes for 220 dropouts are missing; completers may not represent everyone.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI071",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A classifier predicts the majority class for every case. That class is 96% of cases; the model has 96% accuracy.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Hawthorne effect",
      "Class-imbalance accuracy paradox",
      "Simpson's paradox",
      "Regression to the mean"
    ],
    "answer": 1,
    "explanation": "Overall accuracy hides complete failure to detect the minority class.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI072",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Twenty independent null hypotheses are tested at 5%, without correction. One p-value of 0.041 is highlighted as proof of a discovery.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Lead-time bias",
      "Ecological fallacy",
      "Multiple-testing error inflation",
      "Immortal time bias"
    ],
    "answer": 2,
    "explanation": "If all nulls are true and tests independent, chance of at least one false positive is 1−0.95²⁰≈64%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI073",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A filter works well in a sealed laboratory chamber. A company claims it guarantees the same result in crowded, ventilated buildings.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Gambler's fallacy",
      "Simpson's paradox",
      "Recall bias",
      "Limited external validity"
    ],
    "answer": 3,
    "explanation": "Conditions in the chamber differ from real buildings.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI074",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Average salaries rose 8%, although each specialty's average rose 12–15%.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Changing composition / mix of specialties",
      "Measurement error necessarily",
      "Regression to the mean",
      "Berkson's paradox"
    ],
    "answer": 0,
    "explanation": "A shift towards lower-paid specialties can reduce the rise in the weighted average.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI075",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A sensor is tested only under ideal conditions, then claimed accurate in every challenging environment.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Extrapolation beyond the sampled conditions",
      "Hawthorne effect",
      "Immortal time bias",
      "Prosecutor's fallacy"
    ],
    "answer": 0,
    "explanation": "Validation in one setting does not establish validity in another.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI076",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "People with more support meetings have worse outcomes. A report claims meetings cause the worse outcomes.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Truncated axis",
      "Reverse causation or residual confounding",
      "Lead-time bias",
      "Gambler's fallacy"
    ],
    "answer": 1,
    "explanation": "Existing difficulties may prompt additional meetings.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI077",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A company highlights the one performance outcome where its product wins and omits other measured outcomes.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Regression to the mean",
      "Ecological fallacy",
      "Selective outcome reporting",
      "Berkson's paradox"
    ],
    "answer": 2,
    "explanation": "Highlighting only favourable endpoints can distort the comparison.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI078",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "A rare marker is present in 1 in 1,000 non-matches. An analyst claims any observed match has a 0.1% chance of being wrong.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Gambler's fallacy",
      "Hawthorne effect",
      "Attrition bias",
      "Transposing conditional probabilities"
    ],
    "answer": 3,
    "explanation": "P(marker | non-match) does not equal P(non-match | marker); prior probabilities matter.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI079",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Sites with higher spending per project have higher failure rates. A report concludes spending causes failure.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Confounding by project complexity",
      "Lead-time bias",
      "Gambler's fallacy",
      "Recall bias"
    ],
    "answer": 0,
    "explanation": "More difficult projects can require more funds and have higher baseline risk.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-DI080",
    "section": "DM",
    "topic": "Data fallacies",
    "stimulus": "Twelve users try a new service and ten succeed. With no comparator, the provider claims an 83% causal success rate.",
    "prompt": "Which flaw or limitation best explains why the conclusion is not justified?",
    "options": [
      "Absence of a comparison group",
      "Simpson's paradox",
      "Ecological fallacy",
      "Truncated axis"
    ],
    "answer": 0,
    "explanation": "The observed proportion is 10/12; without comparison, the causal effect is unknown.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  }
]);
