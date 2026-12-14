/* v0.9.0: edited practice drafts; stable question IDs; no source footers. */
window.FRESH_UCAT_BANK.push(...[
  {
    "id": "DM-SYL-NEW01",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All monoclonal antibodies are biologic therapies.\nMost biologic therapies require cold-chain storage.\nNo oral small-molecule drug is a biologic therapy.\nSome drugs requiring cold-chain storage are vaccines.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "No monoclonal antibody is an oral small-molecule drug.",
      "Some monoclonal antibodies require cold-chain storage.",
      "Some biologic therapies are not vaccines.",
      "Most monoclonal antibodies require cold-chain storage.",
      "No vaccine is an oral small-molecule drug."
    ],
    "answer": [
      0,
      1,
      1,
      1,
      1
    ],
    "explanation": "1. Yes — Antibodies are a subset of biologics, disjoint from oral small-molecule drugs.\n2. No — The antibody subset could be in the non-cold-chain minority.\n3. No — The premises permit all biologics to be vaccines.\n4. No — A majority in a larger set need not be a majority in a subset.\n5. No — No premise establishes disjointness between these two sets.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-NEW02",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Only accredited centres employ full-time registrars.\nNot all accredited centres have a helipad.\nEvery hospital with a helipad has a 24-hour blood bank.\nSome hospitals employing full-time registrars lack a helipad.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "All hospitals employing full-time registrars are accredited centres.",
      "Some accredited centres have a 24-hour blood bank.",
      "Every hospital employing full-time registrars has a 24-hour blood bank.",
      "Some accredited centres do not employ full-time registrars.",
      "A hospital without a 24-hour blood bank has no helipad."
    ],
    "answer": [
      0,
      1,
      1,
      1,
      0
    ],
    "explanation": "1. Yes — Only A are B means B is contained in A.\n2. No — None of the centres need have a helipad or a blood bank.\n3. No — The premise about helipads does not establish this for all registrar hospitals.\n4. No — Every accredited centre could employ registrars.\n5. Yes — Contrapositive of helipad implies blood bank.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-NEW03",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All A are B. Some B are C. No C is D.",
    "prompt": "Which conclusion must follow?",
    "options": [
      "Some B are outside D.",
      "No A is D.",
      "All objects outside D are C.",
      "Some A are outside D."
    ],
    "answer": 0,
    "explanation": "An existing B∩C member cannot be D.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-SYL-NEW04",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All H are M. Most M are V. No V is F.",
    "prompt": "Which conclusion must follow?",
    "options": [
      "Most H are outside F.",
      "Some M are outside F.",
      "No H is F.",
      "Some H are F."
    ],
    "answer": 1,
    "explanation": "Some M are V because most requires a nonempty set; those members are outside F.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-SYL-NEW05",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Not all R are S. All L are R. All S are E.",
    "prompt": "Which conclusion must follow?",
    "options": [
      "Some L are outside S.",
      "Some R are outside E.",
      "Some R are outside S.",
      "No L is E."
    ],
    "answer": 2,
    "explanation": "Not all R are S means there exists an R outside S.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-SYL-NEW06",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Only R may be E. All E are A. Some R are V.",
    "prompt": "Which conclusion must follow?",
    "options": [
      "Some V are E.",
      "Some V are A.",
      "All A are R.",
      "All E are R."
    ],
    "answer": 3,
    "explanation": "Only R may be E means E implies R.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-SYL-B01",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All neurosurgeons are fellows of the Royal College. Some fellows of the Royal College are clinical professors. No clinical professor works part-time.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "No neurosurgeon works part-time.",
      "Some fellows of the Royal College do not work part-time.",
      "Some neurosurgeons are clinical professors.",
      "All clinical professors are fellows of the Royal College.",
      "If someone works part-time, they are not a clinical professor."
    ],
    "answer": [
      1,
      0,
      1,
      1,
      0
    ],
    "explanation": "1. No — Neurosurgeons need not be professors.\n2. Yes — The existing fellow-professor intersection excludes part-time work.\n3. No — The neurosurgeon and professor subsets may be disjoint.\n4. No — Some fellows are professors does not imply all professors are fellows.\n5. Yes — Contrapositive of professor implies not part-time.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B02",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Only accredited stroke units administer thrombolysis within 60 minutes. Not all accredited stroke units have a dedicated neuro-ICU. Every hospital with a dedicated neuro-ICU has 24/7 interventional neuroradiology.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "All hospitals administering thrombolysis within 60 minutes are accredited stroke units.",
      "Some accredited stroke units do not have a dedicated neuro-ICU.",
      "Some accredited stroke units have 24/7 interventional neuroradiology.",
      "No hospital without 24/7 interventional neuroradiology has a dedicated neuro-ICU.",
      "Every hospital administering thrombolysis within 60 minutes has 24/7 interventional neuroradiology."
    ],
    "answer": [
      0,
      0,
      1,
      0,
      1
    ],
    "explanation": "1. Yes — Only accredited units may do this, so doing it implies accreditation.\n2. Yes — Not all means at least one exception.\n3. No — No accredited unit is required to have a neuro-ICU.\n4. Yes — Contrapositive of neuro-ICU implies neuroradiology.\n5. No — The rule does not link rapid treatment to a neuro-ICU.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B03",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Most antibiotics prescribed in primary care are broad-spectrum. No broad-spectrum antibiotic is recommended as first-line therapy for uncomplicated cystitis. Some drugs recommended as first-line therapy for uncomplicated cystitis cause mild nausea.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "Most antibiotics prescribed in primary care are not recommended as first-line therapy for uncomplicated cystitis.",
      "Some drugs that cause mild nausea are not broad-spectrum antibiotics.",
      "None of the drugs causing mild nausea are prescribed in primary care.",
      "Some antibiotics prescribed in primary care are broad-spectrum.",
      "All drugs not recommended for uncomplicated cystitis are broad-spectrum antibiotics."
    ],
    "answer": [
      0,
      0,
      1,
      0,
      1
    ],
    "explanation": "1. Yes — The majority broad-spectrum subset is outside first-line therapy.\n2. Yes — Some first-line drugs cause nausea and no first-line drug is broad-spectrum.\n3. No — Other nausea-causing drugs may be prescribed in primary care.\n4. Yes — Most requires at least one.\n5. No — The converse of the exclusion is not established.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B04",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Every patient with septic shock requires vasopressor support. Some patients requiring vasopressor support develop acute kidney injury. All patients who develop acute kidney injury require daily electrolyte monitoring.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "Some patients requiring vasopressor support require daily electrolyte monitoring.",
      "Some patients with septic shock develop acute kidney injury.",
      "No patient with septic shock avoids daily electrolyte monitoring.",
      "Every patient developing acute kidney injury requires vasopressor support.",
      "If a patient does not require daily electrolyte monitoring, they have not developed acute kidney injury."
    ],
    "answer": [
      0,
      1,
      1,
      1,
      0
    ],
    "explanation": "1. Yes — Some support patients have kidney injury, which implies monitoring.\n2. No — The injury subset may exclude shock patients.\n3. No — Shock implies support only, not monitoring.\n4. No — Some injury patients are supported, not necessarily all.\n5. Yes — Contrapositive of injury implies monitoring.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B05",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "At least one autoimmune disorder responds to no biologic drug. All TNF-alpha inhibitors are biologics. Every drug that reactivates latent tuberculosis is a TNF-alpha inhibitor.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "Some autoimmune disorders respond to no biologic drug.",
      "Every drug that reactivates latent tuberculosis is a biologic.",
      "Some autoimmune disorders respond to no TNF-alpha inhibitor.",
      "No autoimmune disorder responds to drugs that reactivate latent tuberculosis.",
      "All biologics reactivate latent tuberculosis."
    ],
    "answer": [
      0,
      0,
      0,
      1,
      1
    ],
    "explanation": "1. Yes — Not all establishes an exception.\n2. Yes — Reactivation implies TNF inhibitor, which implies biologic.\n3. Yes — A disorder responding to no biologic cannot respond to any subset of biologics, under the clarified premise.\n4. No — The conclusion extends the exception to every disorder.\n5. No — The implication is reversed.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B06",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Only applicants achieving Band 1 or Band 2 in SJT are invited to interview. Most applicants invited to interview hold predicted A* grades in Chemistry. None of the applicants holding predicted A* grades in Chemistry failed the UCAT quantitative threshold.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "All applicants invited to interview achieved Band 1 or Band 2 in SJT.",
      "Some applicants invited to interview did not fail the UCAT quantitative threshold.",
      "No applicant who failed the UCAT quantitative threshold was invited to interview.",
      "Most applicants achieving Band 1 or Band 2 in SJT hold predicted A* grades in Chemistry.",
      "Some applicants holding predicted A* grades in Chemistry achieved Band 1 or Band 2 in SJT."
    ],
    "answer": [
      0,
      0,
      1,
      1,
      0
    ],
    "explanation": "1. Yes — Invitation implies the specified bands.\n2. Yes — Most invitees have the grades and those grades exclude failure.\n3. No — The minority of invitees might have failed.\n4. No — The invited subset may not represent all applicants in those bands.\n5. Yes — The existing high-grade invitees have the required bands.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B07",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All beta-blockers slow atrioventricular conduction. Some drugs that slow atrioventricular conduction are contraindicated in severe asthma. All non-selective beta-blockers are beta-blockers.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "All non-selective beta-blockers slow atrioventricular conduction.",
      "Some beta-blockers are contraindicated in severe asthma.",
      "Some non-selective beta-blockers are contraindicated in severe asthma.",
      "No drug contraindicated in severe asthma fails to slow atrioventricular conduction.",
      "If a drug does not slow atrioventricular conduction, it is not a non-selective beta-blocker."
    ],
    "answer": [
      0,
      1,
      1,
      1,
      0
    ],
    "explanation": "1. Yes — Non-selective implies beta-blocker, which implies slowed conduction.\n2. No — The intersection with asthma contraindication may contain no beta-blockers.\n3. No — The intersection need not contain the smaller subset.\n4. No — Some is not all.\n5. Yes — Contrapositive of the chain.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B08",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "No viral meningitis requires intravenous cephalosporins. All bacterial meningitis cases require intravenous cephalosporins. Some cases of lymphocytic pleocytosis in CSF are viral meningitis.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "No bacterial meningitis is viral meningitis.",
      "Some cases of lymphocytic pleocytosis in CSF do not require intravenous cephalosporins.",
      "No case of lymphocytic pleocytosis in CSF is bacterial meningitis.",
      "All cases requiring intravenous cephalosporins are bacterial meningitis.",
      "Some cases of viral meningitis show lymphocytic pleocytosis in CSF."
    ],
    "answer": [
      0,
      0,
      1,
      1,
      0
    ],
    "explanation": "1. Yes — Bacterial requires the treatment; viral excludes it.\n2. Yes — The existing viral cases with pleocytosis lack the requirement.\n3. No — Other pleocytosis cases may be bacterial.\n4. No — The implication is reversed.\n5. Yes — The stated overlap is symmetric.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B09",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Most emergency department attendances occur outside standard office hours. Every attendance outside standard office hours is triaged by an advanced nurse practitioner. Not all patients triaged by an advanced nurse practitioner require diagnostic imaging.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "Most emergency department attendances are triaged by an advanced nurse practitioner.",
      "Some patients triaged by an advanced nurse practitioner do not require diagnostic imaging.",
      "Some emergency department attendances do not require diagnostic imaging.",
      "All patients requiring diagnostic imaging are triaged by an advanced nurse practitioner.",
      "Some emergency department attendances occur during standard office hours."
    ],
    "answer": [
      0,
      0,
      1,
      1,
      1
    ],
    "explanation": "1. Yes — The majority outside-hours subset is triaged by the practitioner.\n2. Yes — Not all establishes an exception.\n3. No — The exception might be outside ED attendances.\n4. No — There is no universal implication from imaging to triage.\n5. No — Most allows every attendance to occur outside hours.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B10",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All randomized controlled trials require prospective protocol registration. Some observational cohort studies have prospective protocol registration. No case-control study has prospective protocol registration.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "No randomized controlled trial is a case-control study.",
      "Some observational cohort studies are not case-control studies.",
      "No observational cohort study is a randomized controlled trial.",
      "Some studies with prospective protocol registration are neither randomized controlled trials nor observational cohort studies.",
      "Every study without prospective protocol registration is a case-control study."
    ],
    "answer": [
      0,
      0,
      1,
      1,
      1
    ],
    "explanation": "1. Yes — Registration is required for trials and excluded for case-control studies.\n2. Yes — Existing registered cohort studies cannot be case-control.\n3. No — The premises do not make the two study sets disjoint.\n4. No — There may be no other registered types.\n5. No — Lack of registration does not imply case-control.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B11",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Only doctors on the specialist register can act as clinical supervisors. All clinical supervisors complete equality and diversity training. Some doctors on the specialist register work exclusively in private practice.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "All clinical supervisors are on the specialist register.",
      "All clinical supervisors complete equality and diversity training.",
      "Some doctors on the specialist register complete equality and diversity training.",
      "Some doctors working exclusively in private practice complete equality and diversity training.",
      "No doctor working exclusively in private practice acts as a clinical supervisor."
    ],
    "answer": [
      0,
      0,
      1,
      1,
      1
    ],
    "explanation": "1. Yes — Only registered doctors can supervise, so supervisors are registered.\n2. Yes — This restates a premise.\n3. No — No supervisor is asserted to exist.\n4. No — The private-practice subset is not linked to training.\n5. No — No exclusion is stated.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B12",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Every item in vaccine category L has property P. Most items in routine category R are in L. No item in vaccine category I has property P.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "No L belongs to I.",
      "Most R have P.",
      "Some R belong to I.",
      "Every item with P belongs to L.",
      "Some vaccine items are outside I."
    ],
    "answer": [
      0,
      0,
      1,
      1,
      0
    ],
    "explanation": "1. Yes — One category has the property and the other excludes it.\n2. Yes — The majority live-attenuated subset has the property.\n3. No — The remaining minority need not be inactivated subunit vaccines.\n4. No — Other categories may have the property.\n5. Yes — The majority premise guarantees at least one live-attenuated vaccine, outside the inactivated category.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B13",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Not all patients with elevated D-dimer have pulmonary embolism. All patients with saddle pulmonary embolism have elevated D-dimer. Every patient with saddle pulmonary embolism requires immediate anticoagulation.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "Some patients with elevated D-dimer do not have pulmonary embolism.",
      "Some patients with elevated D-dimer require immediate anticoagulation.",
      "All patients requiring immediate anticoagulation have saddle pulmonary embolism.",
      "If a patient does not have elevated D-dimer, they do not have saddle pulmonary embolism.",
      "Some patients without pulmonary embolism do not have elevated D-dimer."
    ],
    "answer": [
      0,
      1,
      1,
      0,
      1
    ],
    "explanation": "1. Yes — Not all establishes an exception.\n2. No — No saddle case is asserted to exist.\n3. No — The converse of the implication is invalid.\n4. Yes — Contrapositive of saddle implies elevated marker.\n5. No — No exception with both properties absent is guaranteed.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B14",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "None of the drugs cleared exclusively by hepatic metabolism require dose reduction in renal failure. All aminoglycosides require dose reduction in renal failure. Some nephrotoxic antibiotics are aminoglycosides.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "No aminoglycoside is cleared exclusively by hepatic metabolism.",
      "Some nephrotoxic antibiotics are not cleared exclusively by hepatic metabolism.",
      "All nephrotoxic antibiotics require dose reduction in renal failure.",
      "Some drugs requiring dose reduction in renal failure are nephrotoxic antibiotics.",
      "No drug cleared exclusively by hepatic metabolism is a nephrotoxic antibiotic."
    ],
    "answer": [
      0,
      0,
      1,
      0,
      1
    ],
    "explanation": "1. Yes — Aminoglycosides require the adjustment and the other category excludes it.\n2. Yes — Existing nephrotoxic aminoglycosides are outside the clearance category.\n3. No — The overlap does not establish all nephrotoxic antibiotics.\n4. Yes — The existing overlap requires adjustment.\n5. No — Other nephrotoxic antibiotics might belong to the clearance category.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B15",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All medical students in Year 5 complete an elective placement. Only students who pass Year 4 OSCEs enter Year 5. Most students who complete an elective placement travel abroad.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "All medical students in Year 5 passed Year 4 OSCEs.",
      "Most medical students in Year 5 travel abroad.",
      "Some students who passed Year 4 OSCEs travel abroad.",
      "Every student who travels abroad completes an elective placement.",
      "Some students who pass Year 4 OSCEs do not enter Year 5."
    ],
    "answer": [
      0,
      1,
      1,
      1,
      1
    ],
    "explanation": "1. Yes — Entering Year 5 requires passing Year 4.\n2. No — A majority of elective students need not be a majority of the Year 5 subset.\n3. No — The students travelling abroad may all be outside Year 5 and outside the pass group.\n4. No — The premise only says most elective students travel, not the reverse.\n5. No — All passers might enter Year 5.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B16",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Some surgical checklists fail to prevent wrong-site surgery. All WHO-adapted surgical checklists are surgical checklists. No electronic biometric verification system fails to prevent wrong-site surgery.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "No electronic biometric verification system is a WHO-adapted surgical checklist.",
      "Some surgical checklists are not electronic biometric verification systems.",
      "Some WHO-adapted surgical checklists fail to prevent wrong-site surgery.",
      "All systems that prevent wrong-site surgery are electronic biometric verification systems.",
      "No surgical checklist is an electronic biometric verification system."
    ],
    "answer": [
      1,
      0,
      1,
      1,
      1
    ],
    "explanation": "1. No — No disjointness is established for these subsets.\n2. Yes — Some checklists have the failure property and no biometric system has it.\n3. No — The failing subset need not include WHO-adapted checklists.\n4. No — The converse is invalid.\n5. No — The two categories may overlap on successful systems.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B17",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Most chronic kidney disease patients have hypertension. All patients with diabetic nephropathy have chronic kidney disease. None of the patients with normotension have hypertension.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "Most patients with diabetic nephropathy have hypertension.",
      "Some chronic kidney disease patients do not have normotension.",
      "No patient with diabetic nephropathy has normotension.",
      "Some patients with hypertension have chronic kidney disease.",
      "All patients with hypertension have chronic kidney disease."
    ],
    "answer": [
      1,
      0,
      1,
      0,
      1
    ],
    "explanation": "1. No — A majority of the larger group does not transfer to its subset.\n2. Yes — The existing hypertensive group members cannot be normotensive.\n3. No — The smaller subset could lie in the normotensive minority.\n4. Yes — The existing hypertensive CKD intersection is symmetric.\n5. No — The converse of the majority claim is not established.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B18",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Only hospitals with Level-1 trauma status receive major air-ambulance transfers. Every hospital receiving major air-ambulance transfers maintains a massive haemorrhage protocol. Not all hospitals with Level-1 trauma status have a burn centre.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "All hospitals receiving major air-ambulance transfers have Level-1 trauma status.",
      "Some hospitals with Level-1 trauma status maintain a massive haemorrhage protocol.",
      "Some hospitals with Level-1 trauma status do not have a burn centre.",
      "Every hospital with Level-1 trauma status maintains a massive haemorrhage protocol.",
      "Some hospitals without a burn centre maintain a massive haemorrhage protocol."
    ],
    "answer": [
      0,
      1,
      0,
      1,
      1
    ],
    "explanation": "1. Yes — Only Level-1 hospitals receive transfers.\n2. No — No transfer-receiving hospital is asserted to exist.\n3. Yes — Not all establishes an exception.\n4. No — Level-1 status is necessary for transfers, not sufficient for the protocol.\n5. No — No link establishes an overlap between no burn centre and the protocol.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B19",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "All prion diseases are fatal neurodegenerative conditions. No fatal neurodegenerative condition is curable with antibiotics. Some spongiform encephalopathies are prion diseases.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "No prion disease is curable with antibiotics.",
      "Some spongiform encephalopathies are not curable with antibiotics.",
      "All spongiform encephalopathies are fatal neurodegenerative conditions.",
      "Some fatal neurodegenerative conditions are spongiform encephalopathies.",
      "If a condition is curable with antibiotics, it is not a prion disease."
    ],
    "answer": [
      0,
      0,
      1,
      0,
      0
    ],
    "explanation": "1. Yes — Prion implies the fatal-condition group, which excludes cure by antibiotics.\n2. Yes — The existing spongiform-prion overlap is outside the cure group.\n3. No — Some overlap is not universal inclusion.\n4. Yes — The existing overlap belongs to the fatal-condition group.\n5. Yes — Contrapositive of prion implies not curable.",
    "difficulty": "Stretch"
  },
  {
    "id": "DM-SYL-B20",
    "section": "DM",
    "topic": "Syllogisms",
    "stimulus": "Every clinical trial approved by the national ethics board publishes a lay summary. Most phase-3 oncology trials are approved by the national ethics board. Some trials publishing a lay summary fail to recruit their target sample size.",
    "prompt": "Evaluate each conclusion using only the fictional premises. Most means strictly more than half of a nonempty set. Universal rules alone do not imply existence.",
    "statements": [
      "Most phase-3 oncology trials publish a lay summary.",
      "Some phase-3 oncology trials fail to recruit their target sample size.",
      "Every trial failing to recruit its target sample size publishes a lay summary.",
      "Some trials approved by the national ethics board publish a lay summary.",
      "No trial rejected by the national ethics board publishes a lay summary."
    ],
    "answer": [
      0,
      1,
      1,
      0,
      1
    ],
    "explanation": "1. Yes — Most phase-3 trials are approved, and approval implies a summary.\n2. No — The summary/recruitment overlap could be entirely outside phase-3 trials.\n3. No — Some is not all.\n4. Yes — Most ensures existing approved trials, which publish summaries.\n5. No — Rejection is not stated to prevent publication.",
    "difficulty": "Stretch"
  },
  {
    "id": "QR-CH01",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "What is the total mean daily number of ED arrivals across all 24 hours?",
    "options": [
      "1,050",
      "1,080",
      "1,120",
      "980",
      "1,030"
    ],
    "answer": 4,
    "explanation": "Sum all eight windows: 90+120+160+180+150+140+110+80=1,030.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH02",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "How many Red (Resus) patients on average arrive daily between 09:00 and 18:00?",
    "options": [
      "81.0",
      "68.5",
      "70.5",
      "73.5",
      "76.5"
    ],
    "answer": 2,
    "explanation": "(180+150+140)×0.15=70.5.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH03",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "Which 3-hour window accounts for the highest number of Green (Minor) arrivals?",
    "options": [
      "09:00–12:00",
      "12:00–15:00",
      "15:00–18:00",
      "18:00–21:00",
      "06:00–09:00"
    ],
    "answer": 0,
    "explanation": "09–12: 180×40%=72, the greatest Green count.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH04",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "What percentage of all daily ED arrivals occur between 09:00 and 18:00 (to 1 decimal place)?",
    "options": [
      "48.5%",
      "50.0%",
      "45.6%",
      "46.2%",
      "47.6%"
    ],
    "answer": 2,
    "explanation": "470/1,030×100=45.631…%, or 45.6%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH05",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "How many Amber (Urgent) patients on average arrive daily across the entire 24-hour period?",
    "options": [
      "501.0",
      "502.5",
      "510.0",
      "518.5",
      "485.0"
    ],
    "answer": 0,
    "explanation": "0.50×370+0.45×470+0.55×190=501.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH06",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "If each Red patient requires 45 minutes of physician time, Amber requires 20 minutes, and Green requires 10 minutes, how many total physician hours are needed for 00:00–06:00 arrivals?",
    "options": [
      "89.25 hrs",
      "92.5 hrs",
      "78.5 hrs",
      "82.0 hrs",
      "85.75 hrs"
    ],
    "answer": 0,
    "explanation": "63×45/60+105×20/60+42×10/60=89.25 hours.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH07",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "What is the ratio of Red arrivals in 00:00–09:00 to Red arrivals in 18:00–24:00 in lowest whole-number terms?",
    "options": [
      "111 : 95.5",
      "222 : 95",
      "18 : 11",
      "111 : 95",
      "4 : 3"
    ],
    "answer": 1,
    "explanation": "111:47.5, multiply both terms by two for 222:95.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH08",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "If weekend arrivals increase by 25% between 18:00 and 24:00 while all other windows remain unchanged, by what percentage do total daily arrivals increase (to 1 decimal place)?",
    "options": [
      "5.0%",
      "5.4%",
      "5.8%",
      "4.2%",
      "4.6%"
    ],
    "answer": 4,
    "explanation": "190×0.25/1,030×100=4.61%, or 4.6%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH09",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "What is the mean hourly arrival rate during the 12:00–18:00 6-hour block?",
    "options": [
      "145.0/hr",
      "48.3/hr",
      "50.0/hr",
      "51.7/hr",
      "55.0/hr"
    ],
    "answer": 1,
    "explanation": "(150+140)/6=48.333…, or 48.3 per hour.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH10",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional mean arrivals over 3-hour windows. Fractional counts represent averages. First chart's missing plotted values reconstructed from the supplied calculations.",
    "prompt": "Across the entire day, how many more Amber patients on average arrive than Green patients?",
    "options": [
      "201.0",
      "208.5",
      "216.0",
      "185.0",
      "193.5"
    ],
    "answer": 0,
    "explanation": "Amber 501 minus Green (74+188+38)=201.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Window",
        "Mean arrivals",
        "Red %",
        "Amber %",
        "Green %"
      ],
      "rows": [
        [
          "00–03",
          90,
          30,
          50,
          20
        ],
        [
          "03–06",
          120,
          30,
          50,
          20
        ],
        [
          "06–09",
          160,
          30,
          50,
          20
        ],
        [
          "09–12",
          180,
          15,
          45,
          40
        ],
        [
          "12–15",
          150,
          15,
          45,
          40
        ],
        [
          "15–18",
          140,
          15,
          45,
          40
        ],
        [
          "18–21",
          110,
          25,
          55,
          20
        ],
        [
          "21–24",
          80,
          25,
          55,
          20
        ]
      ]
    },
    "chart": {
      "title": "Emergency department mean arrivals",
      "labels": [
        "00–03",
        "03–06",
        "06–09",
        "09–12",
        "12–15",
        "15–18",
        "18–21",
        "21–24"
      ],
      "series": [
        {
          "name": "Mean arrivals",
          "values": [
            90,
            120,
            160,
            180,
            150,
            140,
            110,
            80
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH11",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "What was the total Defined Daily Doses (DDD) of Carbapenems used in 2025?",
    "options": [
      "10,200",
      "6,000",
      "8,400",
      "9,000",
      "9,600"
    ],
    "answer": 4,
    "explanation": "60×160=9,600.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH12",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "By what percentage did total Penicillin DDDs (absolute doses, not rate) change from 2024 to 2025?",
    "options": [
      "-6.0%",
      "-4.0%",
      "-2.0%",
      "+4.0%",
      "-10.0%"
    ],
    "answer": 1,
    "explanation": "(180×160−200×150)/(200×150)×100=−4%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH13",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "What was the total antibiotic DDD across all four classes combined in 2024?",
    "options": [
      "80,000",
      "82,500",
      "72,000",
      "75,000",
      "78,000"
    ],
    "answer": 3,
    "explanation": "(200+140+40+120)×150=75,000.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH14",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "Which antibiotic class had the largest percentage increase in total absolute DDDs from 2024 to 2025?",
    "options": [
      "Penicillins",
      "Cephalosporins",
      "Carbapenems",
      "Macrolides",
      "Cephalosporins & Carbapenems tied"
    ],
    "answer": 2,
    "explanation": "Carbapenems rise from 6,000 to 9,600, a 60% increase, the greatest.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH15",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "If Carbapenems cost £18 per DDD and Penicillins cost £3 per DDD, what was the combined cost of these two classes in 2025?",
    "options": [
      "£264,000",
      "£272,000",
      "£248,400",
      "£254,400",
      "£259,200"
    ],
    "answer": 4,
    "explanation": "9,600×18+28,800×3=£259,200.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH16",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "In 2025, what percentage of total antibiotic DDDs were Cephalosporins?",
    "options": [
      "28.0%",
      "30.0%",
      "32.0%",
      "34.0%",
      "36.0%"
    ],
    "answer": 2,
    "explanation": "160/(180+160+60+100)=32%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH17",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "What was the net change in total absolute Macrolide DDDs between 2024 and 2025?",
    "options": [
      "-1,500",
      "-1,000",
      "+1,000",
      "-3,000",
      "-2,000"
    ],
    "answer": 4,
    "explanation": "100×160−120×150=−2,000.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH18",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "If stewardship targets require total 2026 antibiotic rate to drop to 450 DDD/1,000 bed-days across 165,000 bed-days, how many total DDDs are permitted in 2026?",
    "options": [
      "78,750",
      "72,250",
      "74,250",
      "75,000",
      "76,500"
    ],
    "answer": 2,
    "explanation": "450×165=74,250.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH19",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "What was the ratio of Cephalosporin absolute DDDs in 2024 to 2025?",
    "options": [
      "21 : 24",
      "105 : 128",
      "14 : 16",
      "3 : 4",
      "7 : 8"
    ],
    "answer": 1,
    "explanation": "21,000:25,600=105:128.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH20",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional annual rates. Occupied bed-days: 2024 150,000; 2025 160,000. DDD means defined daily dose; use the supplied rates.",
    "prompt": "Across both years combined, how many total Penicillin DDDs were consumed?",
    "options": [
      "61,200",
      "56,400",
      "57,600",
      "58,800",
      "60,000"
    ],
    "answer": 3,
    "explanation": "30,000+28,800=58,800.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Class",
        "2024 DDD/1,000 bed-days",
        "2025 DDD/1,000 bed-days"
      ],
      "rows": [
        [
          "Penicillins",
          200,
          180
        ],
        [
          "Cephalosporins",
          140,
          160
        ],
        [
          "Carbapenems",
          40,
          60
        ],
        [
          "Macrolides",
          120,
          100
        ]
      ]
    },
    "chart": {
      "title": "Hospital antibiotic consumption",
      "labels": [
        "Penicillins",
        "Cephalosporins",
        "Carbapenems",
        "Macrolides"
      ],
      "series": [
        {
          "name": "2024",
          "values": [
            200,
            140,
            40,
            120
          ]
        },
        {
          "name": "2025",
          "values": [
            180,
            160,
            60,
            100
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH21",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "How many patients across all four arms experienced Severe adverse events?",
    "options": [
      "174",
      "178",
      "182",
      "188",
      "168"
    ],
    "answer": 1,
    "explanation": "20+50+18+90=178.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH22",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "What percentage of all 1,800 trial participants experienced no adverse events (to 1 decimal place)?",
    "options": [
      "46.1%",
      "47.2%",
      "44.4%",
      "45.0%",
      "45.6%"
    ],
    "answer": 3,
    "explanation": "(220+200+180+210)/1,800×100=45.0%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH23",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "In Arm D, how many more patients had Moderate adverse events than Severe adverse events?",
    "options": [
      "36",
      "42",
      "48",
      "54",
      "60"
    ],
    "answer": 1,
    "explanation": "600×(0.22−0.15)=42.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH24",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "Which arm had the lowest absolute number of patients with Mild adverse events?",
    "options": [
      "Arm C",
      "Arm D",
      "Arm A and Arm C tied",
      "Arm A",
      "Arm B"
    ],
    "answer": 0,
    "explanation": "Mild: A 100, B 150, C 66, D 168. C is lowest.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH25",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "If Severe adverse events require hospitalization costing £4,500 per patient, what is the total hospitalization cost for Arm B and Arm D combined?",
    "options": [
      "£540,000",
      "£585,000",
      "£630,000",
      "£675,000",
      "£720,000"
    ],
    "answer": 2,
    "explanation": "(50+90)×4,500=£630,000.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH26",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "Among patients in Arm A who experienced any adverse event (Mild, Moderate, or Severe), what percentage were Severe (to 1 decimal place)?",
    "options": [
      "11.1%",
      "12.5%",
      "15.0%",
      "9.1%",
      "10.0%"
    ],
    "answer": 0,
    "explanation": "5/45×100=11.1%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH27",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "What is the ratio of Mild adverse event patients in Arm B to Arm D in lowest whole-number terms?",
    "options": [
      "15 : 16",
      "25 : 28",
      "5 : 6",
      "15 : 14",
      "75 : 86"
    ],
    "answer": 1,
    "explanation": "150:168=25:28 in lowest whole-number terms.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH28",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "If 20% of Moderate cases in Arm C progressed to Severe, what would Arm C's new Severe event rate be?",
    "options": [
      "8.0%",
      "8.4%",
      "9.0%",
      "9.6%",
      "7.2%"
    ],
    "answer": 1,
    "explanation": "6%+0.20×12%=8.4%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH29",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "Across all 1,800 patients, how many experienced Moderate or Severe events combined?",
    "options": [
      "546",
      "558",
      "506",
      "522",
      "534"
    ],
    "answer": 2,
    "explanation": "Moderate: 60+100+36+132=328; Severe: 178. Total 506.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH30",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional severity breakdown. Categories are mutually exclusive; total 1,800 participants.",
    "prompt": "What is the difference in the number of event-free (\"None\") patients between Arm D and Arm B?",
    "options": [
      "15",
      "20",
      "25",
      "30",
      "10"
    ],
    "answer": 4,
    "explanation": "210−200=10.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Arm",
        "Participants",
        "None %",
        "Mild %",
        "Moderate %",
        "Severe %"
      ],
      "rows": [
        [
          "A",
          400,
          55,
          25,
          15,
          5
        ],
        [
          "B",
          500,
          40,
          30,
          20,
          10
        ],
        [
          "C",
          300,
          60,
          22,
          12,
          6
        ],
        [
          "D",
          600,
          35,
          28,
          22,
          15
        ]
      ]
    },
    "chart": {
      "title": "Trial outcomes by arm",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "series": [
        {
          "name": "None %",
          "values": [
            55,
            40,
            60,
            35
          ]
        },
        {
          "name": "Mild %",
          "values": [
            25,
            30,
            22,
            28
          ]
        },
        {
          "name": "Moderate %",
          "values": [
            15,
            20,
            12,
            22
          ]
        },
        {
          "name": "Severe %",
          "values": [
            5,
            10,
            6,
            15
          ]
        }
      ],
      "stacked": true
    }
  },
  {
    "id": "QR-CH31",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "How many applicants scored 2800 or higher?",
    "options": [
      "6,000",
      "6,400",
      "4,800",
      "5,200",
      "5,600"
    ],
    "answer": 4,
    "explanation": "20,000×(0.18+0.10)=5,600.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH32",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "How many total applicants across all score brackets received an interview invite?",
    "options": [
      "7,040",
      "7,240",
      "7,440",
      "7,640",
      "7,840"
    ],
    "answer": 1,
    "explanation": "400+2,240+2,700+1,900=7,240.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH33",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "Among all applicants who received an interview invite, what percentage scored 3000–3600 (to 1 decimal place)?",
    "options": [
      "26.2%",
      "27.0%",
      "28.5%",
      "24.9%",
      "25.5%"
    ],
    "answer": 0,
    "explanation": "1,900/7,240×100=26.24%, or 26.2%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH34",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "How many applicants scoring below 2600 were not invited to interview?",
    "options": [
      "8,000",
      "7,200",
      "7,400",
      "7,600",
      "7,800"
    ],
    "answer": 3,
    "explanation": "8,000×0.95=7,600.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH35",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "What is the ratio of interviewed applicants in the 2600–2799 bracket to those in the 2800–2999 bracket in lowest whole-number terms?",
    "options": [
      "16 : 9",
      "28 : 27",
      "8 : 9",
      "56 : 65.5",
      "112 : 135"
    ],
    "answer": 4,
    "explanation": "2,240:2,700=112:135 in lowest whole-number terms.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH36",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "If the interview cutoff is raised so that 0% of applicants scoring < 2600 are invited, by what percentage does the total number of interviewees decrease (to 1 decimal place)?",
    "options": [
      "6.0%",
      "4.8%",
      "5.2%",
      "5.5%",
      "5.7%"
    ],
    "answer": 3,
    "explanation": "400/7,240×100=5.524…%, or 5.5%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH37",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "In the 2800–2999 bracket, 40% of interviewees received a final offer. How many final offers were made to this bracket?",
    "options": [
      "1,020",
      "1,080",
      "1,140",
      "1,200",
      "960"
    ],
    "answer": 1,
    "explanation": "2,700×0.40=1,080.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH38",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "What is the overall probability that a random applicant scores 2600–2799 AND receives an interview?",
    "options": [
      "13.5%",
      "14.0%",
      "10.2%",
      "11.2%",
      "12.2%"
    ],
    "answer": 3,
    "explanation": "0.32×0.35=0.112=11.2%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH39",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "Which score bracket contains the median UCAT score of all 20,000 applicants?",
    "options": [
      "2100–2399",
      "2400–2599",
      "2600–2799",
      "2800–2999",
      "3000–3600"
    ],
    "answer": 2,
    "explanation": "The cumulative proportion rises from 40% to 72% in the 2600–2799 bracket.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH40",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional historical four-cognitive-section score scale, not the current 900–2700 scale or real admissions thresholds. Total 20,000 applicants.",
    "prompt": "How many more applicants scored 2400–2599 than scored 3000–3600?",
    "options": [
      "4,000",
      "4,500",
      "2,500",
      "3,000",
      "3,500"
    ],
    "answer": 3,
    "explanation": "20,000×(0.25−0.10)=3,000.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Score bracket",
        "Applicants %",
        "Interview rate %"
      ],
      "rows": [
        [
          "2100–2399",
          15,
          5
        ],
        [
          "2400–2599",
          25,
          5
        ],
        [
          "2600–2799",
          32,
          35
        ],
        [
          "2800–2999",
          18,
          75
        ],
        [
          "3000–3600",
          10,
          95
        ]
      ]
    },
    "chart": {
      "title": "Historical-format applicant score distribution",
      "labels": [
        "2100–2399",
        "2400–2599",
        "2600–2799",
        "2800–2999",
        "3000–3600"
      ],
      "series": [
        {
          "name": "Applicants %",
          "values": [
            15,
            25,
            32,
            18,
            10
          ]
        },
        {
          "name": "Interview rate %",
          "values": [
            5,
            5,
            35,
            75,
            95
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH41",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "What is the total R&D expenditure across all four phases combined?",
    "options": [
      "£1,484m",
      "£1,524m",
      "£1,544m",
      "£1,584m",
      "£1,624m"
    ],
    "answer": 2,
    "explanation": "200×1.5+80×4+32×12+12×45=£1,544m.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH42",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "What is the overall probability that a candidate entering Phase I reaches Approval?",
    "options": [
      "6.25%",
      "15.0%",
      "15.6%",
      "2.50%",
      "4.17%"
    ],
    "answer": 0,
    "explanation": "5/80×100=6.25%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH43",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "What is the average total R&D cost incurred per approved drug (Total R&D Expenditure ÷ Approved Drugs)?",
    "options": [
      "£324.8m",
      "£296.8m",
      "£304.8m",
      "£308.8m",
      "£316.8m"
    ],
    "answer": 3,
    "explanation": "1,544/5=£308.8m.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH44",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "Which phase accounts for the largest share of total R&D expenditure?",
    "options": [
      "Phase I",
      "Phase II",
      "Phase III",
      "Phase II and Phase III tied",
      "Preclinical"
    ],
    "answer": 2,
    "explanation": "Phase III costs £540m, the largest share.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH45",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "What percentage of candidates entering Phase II fail to reach Phase III?",
    "options": [
      "68.0%",
      "37.5%",
      "55.0%",
      "60.0%",
      "62.5%"
    ],
    "answer": 4,
    "explanation": "20/32×100=62.5%.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH46",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "If Phase III per-candidate cost rises by 20% while Phase III success rate improves so that 6 drugs are approved instead of 5, what is the new average R&D cost per approved drug (to 1 decimal place)?",
    "options": [
      "£272.0m",
      "£275.3m",
      "£280.0m",
      "£284.5m",
      "£268.0m"
    ],
    "answer": 1,
    "explanation": "(300+320+384+648)/6=£275.333…m, or £275.3m.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH47",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "How much was spent on candidates that entered Phase II but did not advance to Phase III?",
    "options": [
      "£252m",
      "£264m",
      "£216m",
      "£228m",
      "£240m"
    ],
    "answer": 4,
    "explanation": "(32−12)×12=£240m.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH48",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "What is the ratio of Preclinical total cost to Phase I total cost in lowest whole-number terms?",
    "options": [
      "15 : 16",
      "3 : 4",
      "5 : 4",
      "15 : 8",
      "25 : 16"
    ],
    "answer": 0,
    "explanation": "300:320=15:16.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH49",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "Which transition has the lowest stage-to-stage progression rate?",
    "options": [
      "Phase II → Phase III",
      "Phase III → Approval",
      "Preclinical → Phase I and Phase I → Phase II tied",
      "Preclinical → Phase I",
      "Phase I → Phase II"
    ],
    "answer": 0,
    "explanation": "Rates are 40%,40%,37.5%,41.67%; Phase II to III is lowest.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "QR-CH50",
    "section": "QR",
    "topic": "Graphs & charts",
    "stimulus": "Fictional financial dataset. The same cohort advances through the phases; assume no additional approval-stage cost.",
    "prompt": "If each approved drug generates £420m in annual net profit, how many years does it take for the 5 approved drugs combined to recoup the entire £1,544m R&D expenditure (to 2 decimal places)?",
    "options": [
      "0.68 years",
      "0.74 years",
      "0.78 years",
      "0.82 years",
      "0.86 years"
    ],
    "answer": 1,
    "explanation": "1,544/(5×420)=0.735238…, or 0.74 years.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "table": {
      "headers": [
        "Phase",
        "Candidates",
        "Mean cost (£m)"
      ],
      "rows": [
        [
          "Preclinical",
          200,
          1.5
        ],
        [
          "Phase I",
          80,
          4
        ],
        [
          "Phase II",
          32,
          12
        ],
        [
          "Phase III",
          12,
          45
        ],
        [
          "Approval",
          5,
          "—"
        ]
      ]
    },
    "chart": {
      "title": "Pharmaceutical research pipeline",
      "labels": [
        "Preclinical",
        "Phase I",
        "Phase II",
        "Phase III",
        "Approval"
      ],
      "series": [
        {
          "name": "Candidates",
          "values": [
            200,
            80,
            32,
            12,
            5
          ]
        }
      ],
      "stacked": false
    }
  },
  {
    "id": "VR-TF001",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Unlike traditional CRISPR-Cas9 gene editing, which creates double-stranded DNA breaks that can trigger unintended chromosomal deletions, base editing uses a modified Cas9 nickase fused to a deaminase enzyme to chemically convert single DNA nucleotides without severing both strands. In 2023, regulators approved the first CRISPR therapy for sickle cell disease, which reactivates fetal haemoglobin by disrupting the BCL11A enhancer. However, that therapy requires myeloablative busulfan conditioning, a toxic chemotherapy regimen that causes infertility and prolonged neutropenia. Preclinical studies suggest adenine base editors could directly correct the pathogenic A-to-T point mutation in the HBB gene, potentially offering a safer curative pathway once in vivo lipid nanoparticle delivery to bone marrow stem cells matures.",
    "prompt": "Traditional CRISPR-Cas9 relies on a deaminase enzyme to alter single DNA bases without cutting either DNA strand.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Base editing uses deaminase; traditional CRISPR cuts both strands",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF1"
  },
  {
    "id": "VR-TF002",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Unlike traditional CRISPR-Cas9 gene editing, which creates double-stranded DNA breaks that can trigger unintended chromosomal deletions, base editing uses a modified Cas9 nickase fused to a deaminase enzyme to chemically convert single DNA nucleotides without severing both strands. In 2023, regulators approved the first CRISPR therapy for sickle cell disease, which reactivates fetal haemoglobin by disrupting the BCL11A enhancer. However, that therapy requires myeloablative busulfan conditioning, a toxic chemotherapy regimen that causes infertility and prolonged neutropenia. Preclinical studies suggest adenine base editors could directly correct the pathogenic A-to-T point mutation in the HBB gene, potentially offering a safer curative pathway once in vivo lipid nanoparticle delivery to bone marrow stem cells matures.",
    "prompt": "The CRISPR sickle cell therapy approved in 2023 necessitates pre-treatment with busulfan chemotherapy.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF1"
  },
  {
    "id": "VR-TF003",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Unlike traditional CRISPR-Cas9 gene editing, which creates double-stranded DNA breaks that can trigger unintended chromosomal deletions, base editing uses a modified Cas9 nickase fused to a deaminase enzyme to chemically convert single DNA nucleotides without severing both strands. In 2023, regulators approved the first CRISPR therapy for sickle cell disease, which reactivates fetal haemoglobin by disrupting the BCL11A enhancer. However, that therapy requires myeloablative busulfan conditioning, a toxic chemotherapy regimen that causes infertility and prolonged neutropenia. Preclinical studies suggest adenine base editors could directly correct the pathogenic A-to-T point mutation in the HBB gene, potentially offering a safer curative pathway once in vivo lipid nanoparticle delivery to bone marrow stem cells matures.",
    "prompt": "Busulfan conditioning is associated with temporary drops in neutrophil counts and loss of fertility.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF1"
  },
  {
    "id": "VR-TF004",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Unlike traditional CRISPR-Cas9 gene editing, which creates double-stranded DNA breaks that can trigger unintended chromosomal deletions, base editing uses a modified Cas9 nickase fused to a deaminase enzyme to chemically convert single DNA nucleotides without severing both strands. In 2023, regulators approved the first CRISPR therapy for sickle cell disease, which reactivates fetal haemoglobin by disrupting the BCL11A enhancer. However, that therapy requires myeloablative busulfan conditioning, a toxic chemotherapy regimen that causes infertility and prolonged neutropenia. Preclinical studies suggest adenine base editors could directly correct the pathogenic A-to-T point mutation in the HBB gene, potentially offering a safer curative pathway once in vivo lipid nanoparticle delivery to bone marrow stem cells matures.",
    "prompt": "Adenine base editors have already been approved by regulators for clinical treatment of sickle cell patients.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "The passage describes preclinical research, not regulatory status for every possible base editor.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF1"
  },
  {
    "id": "VR-TF005",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Unlike traditional CRISPR-Cas9 gene editing, which creates double-stranded DNA breaks that can trigger unintended chromosomal deletions, base editing uses a modified Cas9 nickase fused to a deaminase enzyme to chemically convert single DNA nucleotides without severing both strands. In 2023, regulators approved the first CRISPR therapy for sickle cell disease, which reactivates fetal haemoglobin by disrupting the BCL11A enhancer. However, that therapy requires myeloablative busulfan conditioning, a toxic chemotherapy regimen that causes infertility and prolonged neutropenia. Preclinical studies suggest adenine base editors could directly correct the pathogenic A-to-T point mutation in the HBB gene, potentially offering a safer curative pathway once in vivo lipid nanoparticle delivery to bone marrow stem cells matures.",
    "prompt": "Delivering adenine base editors directly into bone marrow stem cells in vivo remains an active area of development.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF1"
  },
  {
    "id": "VR-TF006",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "During the August 1854 cholera epidemic in London's Soho district, physician John Snow rejected the prevailing miasma theory, which blamed foul-smelling air for infectious diseases. By plotting 578 fatal cases onto a street map, Snow identified a striking cluster around the Broad Street water pump. Notably, workers at a nearby brewery on Broad Street suffered zero fatalities; Snow discovered they drank free daily rations of malt liquor rather than pump water. Although Snow persuaded local parish authorities to remove the pump handle on September 8, mortality had already begun declining because terrified residents had fled the neighbourhood. Subsequent investigation revealed that a cesspit leaking from a nearby house had contaminated the well.",
    "prompt": "John Snow mapped over 500 cholera deaths in Soho during the 1854 outbreak.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "578 > 500",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF2"
  },
  {
    "id": "VR-TF007",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "During the August 1854 cholera epidemic in London's Soho district, physician John Snow rejected the prevailing miasma theory, which blamed foul-smelling air for infectious diseases. By plotting 578 fatal cases onto a street map, Snow identified a striking cluster around the Broad Street water pump. Notably, workers at a nearby brewery on Broad Street suffered zero fatalities; Snow discovered they drank free daily rations of malt liquor rather than pump water. Although Snow persuaded local parish authorities to remove the pump handle on September 8, mortality had already begun declining because terrified residents had fled the neighbourhood. Subsequent investigation revealed that a cesspit leaking from a nearby house had contaminated the well.",
    "prompt": "Brewery workers on Broad Street avoided cholera because the alcohol in malt liquor killed the bacterium inside their stomachs.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "Text states they drank malt liquor instead of water, not that alcohol killed bacteria in vivo",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF2"
  },
  {
    "id": "VR-TF008",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "During the August 1854 cholera epidemic in London's Soho district, physician John Snow rejected the prevailing miasma theory, which blamed foul-smelling air for infectious diseases. By plotting 578 fatal cases onto a street map, Snow identified a striking cluster around the Broad Street water pump. Notably, workers at a nearby brewery on Broad Street suffered zero fatalities; Snow discovered they drank free daily rations of malt liquor rather than pump water. Although Snow persuaded local parish authorities to remove the pump handle on September 8, mortality had already begun declining because terrified residents had fled the neighbourhood. Subsequent investigation revealed that a cesspit leaking from a nearby house had contaminated the well.",
    "prompt": "Removing the Broad Street pump handle on September 8 was the sole reason cholera deaths began falling in Soho.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Mortality had already begun declining",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF2"
  },
  {
    "id": "VR-TF009",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "During the August 1854 cholera epidemic in London's Soho district, physician John Snow rejected the prevailing miasma theory, which blamed foul-smelling air for infectious diseases. By plotting 578 fatal cases onto a street map, Snow identified a striking cluster around the Broad Street water pump. Notably, workers at a nearby brewery on Broad Street suffered zero fatalities; Snow discovered they drank free daily rations of malt liquor rather than pump water. Although Snow persuaded local parish authorities to remove the pump handle on September 8, mortality had already begun declining because terrified residents had fled the neighbourhood. Subsequent investigation revealed that a cesspit leaking from a nearby house had contaminated the well.",
    "prompt": "The Broad Street well was contaminated by seepage from an adjacent residential cesspit.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF2"
  },
  {
    "id": "VR-TF010",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "During the August 1854 cholera epidemic in London's Soho district, physician John Snow rejected the prevailing miasma theory, which blamed foul-smelling air for infectious diseases. By plotting 578 fatal cases onto a street map, Snow identified a striking cluster around the Broad Street water pump. Notably, workers at a nearby brewery on Broad Street suffered zero fatalities; Snow discovered they drank free daily rations of malt liquor rather than pump water. Although Snow persuaded local parish authorities to remove the pump handle on September 8, mortality had already begun declining because terrified residents had fled the neighbourhood. Subsequent investigation revealed that a cesspit leaking from a nearby house had contaminated the well.",
    "prompt": "Miasma theory attributed epidemic diseases to contaminated drinking water sources.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Blamed foul air",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF2"
  },
  {
    "id": "VR-TF011",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In the late 1990s, small randomized trials suggested that initiating high-dose beta-blockers immediately before non-cardiac surgery dramatically reduced perioperative myocardial infarction, prompting widespread clinical adoption. However, the landmark 2008 POISE trial—enrolling 8,351 patients across 23 countries—overturned this consensus. While extended-release metoprolol reduced non-fatal myocardial infarctions from 5.7% to 4.2%, it significantly increased all-cause mortality (3.1% vs. 2.3%) and doubled the incidence of disabling stroke (1.0% vs. 0.5%), primarily due to drug-induced hypotension and bradycardia. Consequently, current cardiology guidelines strongly advise against starting beta-blockers on the day of surgery in beta-blocker-naive patients, though patients already taking chronic beta-blockers should continue them to avoid rebound tachycardia.",
    "prompt": "The 2008 POISE trial enrolled fewer than 5,000 surgical patients across 23 countries.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Enrolled 8,351",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF3"
  },
  {
    "id": "VR-TF012",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In the late 1990s, small randomized trials suggested that initiating high-dose beta-blockers immediately before non-cardiac surgery dramatically reduced perioperative myocardial infarction, prompting widespread clinical adoption. However, the landmark 2008 POISE trial—enrolling 8,351 patients across 23 countries—overturned this consensus. While extended-release metoprolol reduced non-fatal myocardial infarctions from 5.7% to 4.2%, it significantly increased all-cause mortality (3.1% vs. 2.3%) and doubled the incidence of disabling stroke (1.0% vs. 0.5%), primarily due to drug-induced hypotension and bradycardia. Consequently, current cardiology guidelines strongly advise against starting beta-blockers on the day of surgery in beta-blocker-naive patients, though patients already taking chronic beta-blockers should continue them to avoid rebound tachycardia.",
    "prompt": "In the POISE trial, metoprolol lowered the rate of non-fatal heart attacks compared to the control group.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "5.7% to 4.2%",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF3"
  },
  {
    "id": "VR-TF013",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In the late 1990s, small randomized trials suggested that initiating high-dose beta-blockers immediately before non-cardiac surgery dramatically reduced perioperative myocardial infarction, prompting widespread clinical adoption. However, the landmark 2008 POISE trial—enrolling 8,351 patients across 23 countries—overturned this consensus. While extended-release metoprolol reduced non-fatal myocardial infarctions from 5.7% to 4.2%, it significantly increased all-cause mortality (3.1% vs. 2.3%) and doubled the incidence of disabling stroke (1.0% vs. 0.5%), primarily due to drug-induced hypotension and bradycardia. Consequently, current cardiology guidelines strongly advise against starting beta-blockers on the day of surgery in beta-blocker-naive patients, though patients already taking chronic beta-blockers should continue them to avoid rebound tachycardia.",
    "prompt": "Stroke rates were twice as high among patients given perioperative metoprolol in the POISE trial.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "1.0% vs 0.5%",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF3"
  },
  {
    "id": "VR-TF014",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In the late 1990s, small randomized trials suggested that initiating high-dose beta-blockers immediately before non-cardiac surgery dramatically reduced perioperative myocardial infarction, prompting widespread clinical adoption. However, the landmark 2008 POISE trial—enrolling 8,351 patients across 23 countries—overturned this consensus. While extended-release metoprolol reduced non-fatal myocardial infarctions from 5.7% to 4.2%, it significantly increased all-cause mortality (3.1% vs. 2.3%) and doubled the incidence of disabling stroke (1.0% vs. 0.5%), primarily due to drug-induced hypotension and bradycardia. Consequently, current cardiology guidelines strongly advise against starting beta-blockers on the day of surgery in beta-blocker-naive patients, though patients already taking chronic beta-blockers should continue them to avoid rebound tachycardia.",
    "prompt": "Current cardiology guidelines recommend abruptly stopping chronic beta-blockers on the morning of non-cardiac surgery.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Should continue chronic therapy",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF3"
  },
  {
    "id": "VR-TF015",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In the late 1990s, small randomized trials suggested that initiating high-dose beta-blockers immediately before non-cardiac surgery dramatically reduced perioperative myocardial infarction, prompting widespread clinical adoption. However, the landmark 2008 POISE trial—enrolling 8,351 patients across 23 countries—overturned this consensus. While extended-release metoprolol reduced non-fatal myocardial infarctions from 5.7% to 4.2%, it significantly increased all-cause mortality (3.1% vs. 2.3%) and doubled the incidence of disabling stroke (1.0% vs. 0.5%), primarily due to drug-induced hypotension and bradycardia. Consequently, current cardiology guidelines strongly advise against starting beta-blockers on the day of surgery in beta-blocker-naive patients, though patients already taking chronic beta-blockers should continue them to avoid rebound tachycardia.",
    "prompt": "Rebound tachycardia is a recognized risk when long-term beta-blocker therapy is suddenly discontinued.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF3"
  },
  {
    "id": "VR-TF016",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Antimicrobial peptides (AMPs), such as human defensins and cathelicidin (LL-37), are evolutionarily conserved effector molecules of the innate immune system. Typically comprising 12 to 50 amino acids with a net positive charge and amphipathic structure, AMPs are attracted electrostatically to negatively charged bacterial phospholipid membranes while sparing zwitterionic mammalian cell membranes. Once bound, AMPs insert into the lipid bilayer to form transmembrane pores, causing rapid osmotic lysis. Unlike conventional antibiotics that target specific intracellular enzymes prone to single-point resistance mutations, AMPs physically disrupt fundamental membrane architecture, making bacterial resistance far harder to evolve—though high synthesis costs and susceptibility to proteolytic degradation limit their systemic clinical use.",
    "prompt": "Human cathelicidin (LL-37) is an adaptive immune antibody produced exclusively by B-lymphocytes.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Innate immune peptide",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF4"
  },
  {
    "id": "VR-TF017",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Antimicrobial peptides (AMPs), such as human defensins and cathelicidin (LL-37), are evolutionarily conserved effector molecules of the innate immune system. Typically comprising 12 to 50 amino acids with a net positive charge and amphipathic structure, AMPs are attracted electrostatically to negatively charged bacterial phospholipid membranes while sparing zwitterionic mammalian cell membranes. Once bound, AMPs insert into the lipid bilayer to form transmembrane pores, causing rapid osmotic lysis. Unlike conventional antibiotics that target specific intracellular enzymes prone to single-point resistance mutations, AMPs physically disrupt fundamental membrane architecture, making bacterial resistance far harder to evolve—though high synthesis costs and susceptibility to proteolytic degradation limit their systemic clinical use.",
    "prompt": "Mammalian cell membranes typically carry a strong net negative charge that attracts cationic AMPs.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Mammalian membranes are zwitterionic; bacterial are negative",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF4"
  },
  {
    "id": "VR-TF018",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Antimicrobial peptides (AMPs), such as human defensins and cathelicidin (LL-37), are evolutionarily conserved effector molecules of the innate immune system. Typically comprising 12 to 50 amino acids with a net positive charge and amphipathic structure, AMPs are attracted electrostatically to negatively charged bacterial phospholipid membranes while sparing zwitterionic mammalian cell membranes. Once bound, AMPs insert into the lipid bilayer to form transmembrane pores, causing rapid osmotic lysis. Unlike conventional antibiotics that target specific intracellular enzymes prone to single-point resistance mutations, AMPs physically disrupt fundamental membrane architecture, making bacterial resistance far harder to evolve—though high synthesis costs and susceptibility to proteolytic degradation limit their systemic clinical use.",
    "prompt": "Antimicrobial peptides kill bacteria primarily by inhibiting ribosomal protein synthesis.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Form pores/osmotic lysis",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF4"
  },
  {
    "id": "VR-TF019",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Antimicrobial peptides (AMPs), such as human defensins and cathelicidin (LL-37), are evolutionarily conserved effector molecules of the innate immune system. Typically comprising 12 to 50 amino acids with a net positive charge and amphipathic structure, AMPs are attracted electrostatically to negatively charged bacterial phospholipid membranes while sparing zwitterionic mammalian cell membranes. Once bound, AMPs insert into the lipid bilayer to form transmembrane pores, causing rapid osmotic lysis. Unlike conventional antibiotics that target specific intracellular enzymes prone to single-point resistance mutations, AMPs physically disrupt fundamental membrane architecture, making bacterial resistance far harder to evolve—though high synthesis costs and susceptibility to proteolytic degradation limit their systemic clinical use.",
    "prompt": "Bacteria evolve resistance to AMPs less readily than to conventional enzyme-targeting antibiotics.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF4"
  },
  {
    "id": "VR-TF020",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Antimicrobial peptides (AMPs), such as human defensins and cathelicidin (LL-37), are evolutionarily conserved effector molecules of the innate immune system. Typically comprising 12 to 50 amino acids with a net positive charge and amphipathic structure, AMPs are attracted electrostatically to negatively charged bacterial phospholipid membranes while sparing zwitterionic mammalian cell membranes. Once bound, AMPs insert into the lipid bilayer to form transmembrane pores, causing rapid osmotic lysis. Unlike conventional antibiotics that target specific intracellular enzymes prone to single-point resistance mutations, AMPs physically disrupt fundamental membrane architecture, making bacterial resistance far harder to evolve—though high synthesis costs and susceptibility to proteolytic degradation limit their systemic clinical use.",
    "prompt": "Rapid breakdown by protease enzymes is one obstacle preventing widespread intravenous use of AMPs.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF4"
  },
  {
    "id": "VR-TF021",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Beginning in 1967, epidemiologist Michael Marmot led the Whitehall Studies tracking over 18,000 male British civil servants—and later 10,308 men and women in Whitehall II—across rigid occupational employment grades. Because all participants worked in stable office jobs in London with universal access to the National Health Service, researchers expected minimal health disparities. Instead, Marmot uncovered a steep inverse social gradient: men in the lowest clerical grades experienced a threefold higher mortality rate from coronary heart disease than senior administrators at the top. Conventional risk factors such as smoking, cholesterol, and blood pressure explained less than one-third of this gap, pointing toward psychosocial job strain—specifically high workload paired with low decision-making autonomy.",
    "prompt": "The original 1967 Whitehall Study included both male and female British civil servants.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "1967 was men only; women joined Whitehall II",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF5"
  },
  {
    "id": "VR-TF022",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Beginning in 1967, epidemiologist Michael Marmot led the Whitehall Studies tracking over 18,000 male British civil servants—and later 10,308 men and women in Whitehall II—across rigid occupational employment grades. Because all participants worked in stable office jobs in London with universal access to the National Health Service, researchers expected minimal health disparities. Instead, Marmot uncovered a steep inverse social gradient: men in the lowest clerical grades experienced a threefold higher mortality rate from coronary heart disease than senior administrators at the top. Conventional risk factors such as smoking, cholesterol, and blood pressure explained less than one-third of this gap, pointing toward psychosocial job strain—specifically high workload paired with low decision-making autonomy.",
    "prompt": "All participants in the Whitehall Studies had access to healthcare through the National Health Service.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF5"
  },
  {
    "id": "VR-TF023",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Beginning in 1967, epidemiologist Michael Marmot led the Whitehall Studies tracking over 18,000 male British civil servants—and later 10,308 men and women in Whitehall II—across rigid occupational employment grades. Because all participants worked in stable office jobs in London with universal access to the National Health Service, researchers expected minimal health disparities. Instead, Marmot uncovered a steep inverse social gradient: men in the lowest clerical grades experienced a threefold higher mortality rate from coronary heart disease than senior administrators at the top. Conventional risk factors such as smoking, cholesterol, and blood pressure explained less than one-third of this gap, pointing toward psychosocial job strain—specifically high workload paired with low decision-making autonomy.",
    "prompt": "Senior civil service administrators suffered three times higher heart disease mortality than clerical staff.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Reversed: clerical had 3× higher mortality",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF5"
  },
  {
    "id": "VR-TF024",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Beginning in 1967, epidemiologist Michael Marmot led the Whitehall Studies tracking over 18,000 male British civil servants—and later 10,308 men and women in Whitehall II—across rigid occupational employment grades. Because all participants worked in stable office jobs in London with universal access to the National Health Service, researchers expected minimal health disparities. Instead, Marmot uncovered a steep inverse social gradient: men in the lowest clerical grades experienced a threefold higher mortality rate from coronary heart disease than senior administrators at the top. Conventional risk factors such as smoking, cholesterol, and blood pressure explained less than one-third of this gap, pointing toward psychosocial job strain—specifically high workload paired with low decision-making autonomy.",
    "prompt": "Smoking, cholesterol, and blood pressure accounted for over 70% of the mortality difference between employment grades.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Explained <1/3",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF5"
  },
  {
    "id": "VR-TF025",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Beginning in 1967, epidemiologist Michael Marmot led the Whitehall Studies tracking over 18,000 male British civil servants—and later 10,308 men and women in Whitehall II—across rigid occupational employment grades. Because all participants worked in stable office jobs in London with universal access to the National Health Service, researchers expected minimal health disparities. Instead, Marmot uncovered a steep inverse social gradient: men in the lowest clerical grades experienced a threefold higher mortality rate from coronary heart disease than senior administrators at the top. Conventional risk factors such as smoking, cholesterol, and blood pressure explained less than one-third of this gap, pointing toward psychosocial job strain—specifically high workload paired with low decision-making autonomy.",
    "prompt": "Having low control over one's work despite high demands contributed to the observed social gradient in health.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF5"
  },
  {
    "id": "VR-TF026",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Following successful resuscitation from out-of-hospital cardiac arrest, secondary brain injury driven by excitotoxicity, free-radical generation, and cerebral oedema remains the primary cause of death. Early 2002 trials reported improved neurological survival when comatose survivors were cooled to 32°C–34°C for 24 hours. Yet the larger 2013 TTM trial (939 patients) found no survival advantage for 33°C over strict normothermia at 36°C, and the 2021 TTM2 trial (1,900 patients) demonstrated that cooling to 33°C yielded identical 6-month mortality (50% vs. 48%) to targeted normothermia (≤37.5°C) while increasing clinically significant arrhythmias. Modern resuscitation protocols therefore focus on actively preventing fever rather than inducing deep hypothermia.",
    "prompt": "Secondary neurological injury is the leading cause of death among patients resuscitated after out-of-hospital cardiac arrest.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF6"
  },
  {
    "id": "VR-TF027",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Following successful resuscitation from out-of-hospital cardiac arrest, secondary brain injury driven by excitotoxicity, free-radical generation, and cerebral oedema remains the primary cause of death. Early 2002 trials reported improved neurological survival when comatose survivors were cooled to 32°C–34°C for 24 hours. Yet the larger 2013 TTM trial (939 patients) found no survival advantage for 33°C over strict normothermia at 36°C, and the 2021 TTM2 trial (1,900 patients) demonstrated that cooling to 33°C yielded identical 6-month mortality (50% vs. 48%) to targeted normothermia (≤37.5°C) while increasing clinically significant arrhythmias. Modern resuscitation protocols therefore focus on actively preventing fever rather than inducing deep hypothermia.",
    "prompt": "The 2013 TTM trial enrolled more than twice as many patients as the 2021 TTM2 trial.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "939 vs 1,900",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF6"
  },
  {
    "id": "VR-TF028",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Following successful resuscitation from out-of-hospital cardiac arrest, secondary brain injury driven by excitotoxicity, free-radical generation, and cerebral oedema remains the primary cause of death. Early 2002 trials reported improved neurological survival when comatose survivors were cooled to 32°C–34°C for 24 hours. Yet the larger 2013 TTM trial (939 patients) found no survival advantage for 33°C over strict normothermia at 36°C, and the 2021 TTM2 trial (1,900 patients) demonstrated that cooling to 33°C yielded identical 6-month mortality (50% vs. 48%) to targeted normothermia (≤37.5°C) while increasing clinically significant arrhythmias. Modern resuscitation protocols therefore focus on actively preventing fever rather than inducing deep hypothermia.",
    "prompt": "In the TTM2 trial, patients cooled to 33°C had significantly lower 6-month mortality than those kept at ≤37.5°C.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "50% vs 48%—identical/no benefit",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF6"
  },
  {
    "id": "VR-TF029",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Following successful resuscitation from out-of-hospital cardiac arrest, secondary brain injury driven by excitotoxicity, free-radical generation, and cerebral oedema remains the primary cause of death. Early 2002 trials reported improved neurological survival when comatose survivors were cooled to 32°C–34°C for 24 hours. Yet the larger 2013 TTM trial (939 patients) found no survival advantage for 33°C over strict normothermia at 36°C, and the 2021 TTM2 trial (1,900 patients) demonstrated that cooling to 33°C yielded identical 6-month mortality (50% vs. 48%) to targeted normothermia (≤37.5°C) while increasing clinically significant arrhythmias. Modern resuscitation protocols therefore focus on actively preventing fever rather than inducing deep hypothermia.",
    "prompt": "Cooling patients to 33°C in the TTM2 trial was associated with a higher rate of dangerous heart rhythms.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF6"
  },
  {
    "id": "VR-TF030",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Following successful resuscitation from out-of-hospital cardiac arrest, secondary brain injury driven by excitotoxicity, free-radical generation, and cerebral oedema remains the primary cause of death. Early 2002 trials reported improved neurological survival when comatose survivors were cooled to 32°C–34°C for 24 hours. Yet the larger 2013 TTM trial (939 patients) found no survival advantage for 33°C over strict normothermia at 36°C, and the 2021 TTM2 trial (1,900 patients) demonstrated that cooling to 33°C yielded identical 6-month mortality (50% vs. 48%) to targeted normothermia (≤37.5°C) while increasing clinically significant arrhythmias. Modern resuscitation protocols therefore focus on actively preventing fever rather than inducing deep hypothermia.",
    "prompt": "Current post-cardiac arrest guidelines prioritize fever prevention over cooling patients to 33°C.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF6"
  },
  {
    "id": "VR-TF031",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Until the early 1980s, medical orthodoxy insisted that peptic ulcers were caused by excess gastric acid, spicy foods, and psychological stress, and that no bacterium could survive the stomach's corrosive hydrochloric acid. In 1982, Australian researchers Barry Marshall and Robin Warren isolated spiral-shaped Helicobacter pylori bacteria from gastric biopsies of gastritis patients. H. pylori survives gastric acidity by secreting urease, an enzyme that hydrolyses urea into ammonia to buffer its immediate microenvironment. Frustrated by scepticism from gastroenterologists, Marshall famously drank a broth culture of H. pylori in 1984, developing acute gastritis within days that resolved after bismuth and antibiotic therapy—earning the pair the 2005 Nobel Prize.",
    "prompt": "Prior to 1982, physicians widely believed bacteria could not survive inside the human stomach.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF7"
  },
  {
    "id": "VR-TF032",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Until the early 1980s, medical orthodoxy insisted that peptic ulcers were caused by excess gastric acid, spicy foods, and psychological stress, and that no bacterium could survive the stomach's corrosive hydrochloric acid. In 1982, Australian researchers Barry Marshall and Robin Warren isolated spiral-shaped Helicobacter pylori bacteria from gastric biopsies of gastritis patients. H. pylori survives gastric acidity by secreting urease, an enzyme that hydrolyses urea into ammonia to buffer its immediate microenvironment. Frustrated by scepticism from gastroenterologists, Marshall famously drank a broth culture of H. pylori in 1984, developing acute gastritis within days that resolved after bismuth and antibiotic therapy—earning the pair the 2005 Nobel Prize.",
    "prompt": "Helicobacter pylori neutralizes surrounding stomach acid by converting urea into ammonia via urease.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF7"
  },
  {
    "id": "VR-TF033",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Until the early 1980s, medical orthodoxy insisted that peptic ulcers were caused by excess gastric acid, spicy foods, and psychological stress, and that no bacterium could survive the stomach's corrosive hydrochloric acid. In 1982, Australian researchers Barry Marshall and Robin Warren isolated spiral-shaped Helicobacter pylori bacteria from gastric biopsies of gastritis patients. H. pylori survives gastric acidity by secreting urease, an enzyme that hydrolyses urea into ammonia to buffer its immediate microenvironment. Frustrated by scepticism from gastroenterologists, Marshall famously drank a broth culture of H. pylori in 1984, developing acute gastritis within days that resolved after bismuth and antibiotic therapy—earning the pair the 2005 Nobel Prize.",
    "prompt": "Barry Marshall developed a bleeding duodenal ulcer after drinking a culture of H. pylori in 1984.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "The passage reports gastritis, but does not explicitly establish whether there was also an ulcer.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF7"
  },
  {
    "id": "VR-TF034",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Until the early 1980s, medical orthodoxy insisted that peptic ulcers were caused by excess gastric acid, spicy foods, and psychological stress, and that no bacterium could survive the stomach's corrosive hydrochloric acid. In 1982, Australian researchers Barry Marshall and Robin Warren isolated spiral-shaped Helicobacter pylori bacteria from gastric biopsies of gastritis patients. H. pylori survives gastric acidity by secreting urease, an enzyme that hydrolyses urea into ammonia to buffer its immediate microenvironment. Frustrated by scepticism from gastroenterologists, Marshall famously drank a broth culture of H. pylori in 1984, developing acute gastritis within days that resolved after bismuth and antibiotic therapy—earning the pair the 2005 Nobel Prize.",
    "prompt": "Marshall and Warren were awarded the Nobel Prize in Physiology or Medicine in 1984.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "2005 Nobel Prize",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF7"
  },
  {
    "id": "VR-TF035",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Until the early 1980s, medical orthodoxy insisted that peptic ulcers were caused by excess gastric acid, spicy foods, and psychological stress, and that no bacterium could survive the stomach's corrosive hydrochloric acid. In 1982, Australian researchers Barry Marshall and Robin Warren isolated spiral-shaped Helicobacter pylori bacteria from gastric biopsies of gastritis patients. H. pylori survives gastric acidity by secreting urease, an enzyme that hydrolyses urea into ammonia to buffer its immediate microenvironment. Frustrated by scepticism from gastroenterologists, Marshall famously drank a broth culture of H. pylori in 1984, developing acute gastritis within days that resolved after bismuth and antibiotic therapy—earning the pair the 2005 Nobel Prize.",
    "prompt": "Antibiotic and bismuth treatment successfully cured Marshall's experimentally induced gastritis.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF7"
  },
  {
    "id": "VR-TF036",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "First described by psychologists David Dunning and Justin Kruger in 1999, the Dunning-Kruger effect is a metacognitive bias in which individuals with low ability at a task systematically overestimate their competence, because the very knowledge required to perform well is also needed to recognize one's own errors. In medical training, studies assessing clinical procedural skills and diagnostic reasoning have observed this pattern among novices: trainees scoring in the bottom quartile frequently rate their performance near the 60th percentile. Conversely, top-performing clinicians often slightly underestimate their relative standing, erroneously assuming that tasks they find straightforward are equally easy for their peers. Structured multisource feedback and video-recorded OSCE reviews help recalibrate self-assessment accuracy.",
    "prompt": "According to Dunning and Kruger, incompetent individuals overestimate their skill partly because they lack the expertise needed to spot their own mistakes.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF8"
  },
  {
    "id": "VR-TF037",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "First described by psychologists David Dunning and Justin Kruger in 1999, the Dunning-Kruger effect is a metacognitive bias in which individuals with low ability at a task systematically overestimate their competence, because the very knowledge required to perform well is also needed to recognize one's own errors. In medical training, studies assessing clinical procedural skills and diagnostic reasoning have observed this pattern among novices: trainees scoring in the bottom quartile frequently rate their performance near the 60th percentile. Conversely, top-performing clinicians often slightly underestimate their relative standing, erroneously assuming that tasks they find straightforward are equally easy for their peers. Structured multisource feedback and video-recorded OSCE reviews help recalibrate self-assessment accuracy.",
    "prompt": "Medical trainees in the bottom quartile typically rate their own performance below the 25th percentile.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Rate near 60th percentile",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF8"
  },
  {
    "id": "VR-TF038",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "First described by psychologists David Dunning and Justin Kruger in 1999, the Dunning-Kruger effect is a metacognitive bias in which individuals with low ability at a task systematically overestimate their competence, because the very knowledge required to perform well is also needed to recognize one's own errors. In medical training, studies assessing clinical procedural skills and diagnostic reasoning have observed this pattern among novices: trainees scoring in the bottom quartile frequently rate their performance near the 60th percentile. Conversely, top-performing clinicians often slightly underestimate their relative standing, erroneously assuming that tasks they find straightforward are equally easy for their peers. Structured multisource feedback and video-recorded OSCE reviews help recalibrate self-assessment accuracy.",
    "prompt": "High-performing clinicians tend to overestimate how well they perform relative to their colleagues.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Underestimate relative standing",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF8"
  },
  {
    "id": "VR-TF039",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "First described by psychologists David Dunning and Justin Kruger in 1999, the Dunning-Kruger effect is a metacognitive bias in which individuals with low ability at a task systematically overestimate their competence, because the very knowledge required to perform well is also needed to recognize one's own errors. In medical training, studies assessing clinical procedural skills and diagnostic reasoning have observed this pattern among novices: trainees scoring in the bottom quartile frequently rate their performance near the 60th percentile. Conversely, top-performing clinicians often slightly underestimate their relative standing, erroneously assuming that tasks they find straightforward are equally easy for their peers. Structured multisource feedback and video-recorded OSCE reviews help recalibrate self-assessment accuracy.",
    "prompt": "Top performers often assume other clinicians find clinical tasks just as easy as they do.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF8"
  },
  {
    "id": "VR-TF040",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "First described by psychologists David Dunning and Justin Kruger in 1999, the Dunning-Kruger effect is a metacognitive bias in which individuals with low ability at a task systematically overestimate their competence, because the very knowledge required to perform well is also needed to recognize one's own errors. In medical training, studies assessing clinical procedural skills and diagnostic reasoning have observed this pattern among novices: trainees scoring in the bottom quartile frequently rate their performance near the 60th percentile. Conversely, top-performing clinicians often slightly underestimate their relative standing, erroneously assuming that tasks they find straightforward are equally easy for their peers. Structured multisource feedback and video-recorded OSCE reviews help recalibrate self-assessment accuracy.",
    "prompt": "Reviewing video recordings of OSCE performances can improve the accuracy of trainees' self-evaluations.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF8"
  },
  {
    "id": "VR-TF041",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Synthesized in West Germany in 1954 and marketed across 46 countries from 1957 as a non-barbiturate sedative and remedy for morning sickness, thalidomide was promoted as completely non-toxic even in overdose. However, by 1961, physicians Widukind Lenz and William McBride independently linked maternal thalidomide ingestion between days 20 and 36 post-conception to phocomelia—a severe congenital malformation characterized by shortened or absent limbs—affecting over 10,000 infants worldwide. In the United States, FDA reviewer Frances Kelsey repeatedly withheld approval due to insufficient safety data and reports of peripheral neuropathy, sparing the US from widespread tragedy. The disaster prompted the 1962 Kefauver-Harris Amendments, requiring manufacturers to prove both efficacy and teratogenic safety through rigorous clinical trials before marketing.",
    "prompt": "Thalidomide was originally sold in over 40 countries as a treatment for morning sickness and insomnia.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "Sedation and morning sickness are mentioned; insomnia is not specifically named as an indication.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF9"
  },
  {
    "id": "VR-TF042",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Synthesized in West Germany in 1954 and marketed across 46 countries from 1957 as a non-barbiturate sedative and remedy for morning sickness, thalidomide was promoted as completely non-toxic even in overdose. However, by 1961, physicians Widukind Lenz and William McBride independently linked maternal thalidomide ingestion between days 20 and 36 post-conception to phocomelia—a severe congenital malformation characterized by shortened or absent limbs—affecting over 10,000 infants worldwide. In the United States, FDA reviewer Frances Kelsey repeatedly withheld approval due to insufficient safety data and reports of peripheral neuropathy, sparing the US from widespread tragedy. The disaster prompted the 1962 Kefauver-Harris Amendments, requiring manufacturers to prove both efficacy and teratogenic safety through rigorous clinical trials before marketing.",
    "prompt": "Taking thalidomide during the third trimester of pregnancy was the primary cause of phocomelia.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Days 20–36 post-conception = first trimester",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF9"
  },
  {
    "id": "VR-TF043",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Synthesized in West Germany in 1954 and marketed across 46 countries from 1957 as a non-barbiturate sedative and remedy for morning sickness, thalidomide was promoted as completely non-toxic even in overdose. However, by 1961, physicians Widukind Lenz and William McBride independently linked maternal thalidomide ingestion between days 20 and 36 post-conception to phocomelia—a severe congenital malformation characterized by shortened or absent limbs—affecting over 10,000 infants worldwide. In the United States, FDA reviewer Frances Kelsey repeatedly withheld approval due to insufficient safety data and reports of peripheral neuropathy, sparing the US from widespread tragedy. The disaster prompted the 1962 Kefauver-Harris Amendments, requiring manufacturers to prove both efficacy and teratogenic safety through rigorous clinical trials before marketing.",
    "prompt": "Frances Kelsey blocked thalidomide's approval in the United States because she noticed peripheral neuropathy reports and weak safety evidence.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF9"
  },
  {
    "id": "VR-TF044",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Synthesized in West Germany in 1954 and marketed across 46 countries from 1957 as a non-barbiturate sedative and remedy for morning sickness, thalidomide was promoted as completely non-toxic even in overdose. However, by 1961, physicians Widukind Lenz and William McBride independently linked maternal thalidomide ingestion between days 20 and 36 post-conception to phocomelia—a severe congenital malformation characterized by shortened or absent limbs—affecting over 10,000 infants worldwide. In the United States, FDA reviewer Frances Kelsey repeatedly withheld approval due to insufficient safety data and reports of peripheral neuropathy, sparing the US from widespread tragedy. The disaster prompted the 1962 Kefauver-Harris Amendments, requiring manufacturers to prove both efficacy and teratogenic safety through rigorous clinical trials before marketing.",
    "prompt": "Over 10,000 infants in the United States were born with thalidomide-related limb malformations.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "10,000 worldwide; US was spared",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF9"
  },
  {
    "id": "VR-TF045",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Synthesized in West Germany in 1954 and marketed across 46 countries from 1957 as a non-barbiturate sedative and remedy for morning sickness, thalidomide was promoted as completely non-toxic even in overdose. However, by 1961, physicians Widukind Lenz and William McBride independently linked maternal thalidomide ingestion between days 20 and 36 post-conception to phocomelia—a severe congenital malformation characterized by shortened or absent limbs—affecting over 10,000 infants worldwide. In the United States, FDA reviewer Frances Kelsey repeatedly withheld approval due to insufficient safety data and reports of peripheral neuropathy, sparing the US from widespread tragedy. The disaster prompted the 1962 Kefauver-Harris Amendments, requiring manufacturers to prove both efficacy and teratogenic safety through rigorous clinical trials before marketing.",
    "prompt": "The 1962 Kefauver-Harris Amendments mandated pre-market proof of drug efficacy in the United States.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF9"
  },
  {
    "id": "VR-TF046",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Pulse oximeters estimate arterial oxygen saturation (SpO₂) non-invasively by shining red (660 nm) and infrared (940 nm) light through a fingertip and measuring differential absorption by oxygenated versus deoxygenated haemoglobin. However, epidermal melanin also absorbs light at 660 nm, introducing a systematic upward calibration bias in darker skin tones. A 2020 University of Michigan study analyzing over 10,000 paired arterial blood gas and pulse oximetry readings found that \"occult hypoxaemia\"—true arterial oxygen saturation (SaO₂) below 88% despite an SpO₂ reading of 92%–96%—occurred nearly three times more frequently in Black patients (11.7%) than in White patients (3.6%). Undetected hypoxaemia can delay supplemental oxygen escalation and worsen organ failure outcomes.",
    "prompt": "Pulse oximeters measure oxygen saturation using ultraviolet and infrared wavelengths of light.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Red and infrared",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF10"
  },
  {
    "id": "VR-TF047",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Pulse oximeters estimate arterial oxygen saturation (SpO₂) non-invasively by shining red (660 nm) and infrared (940 nm) light through a fingertip and measuring differential absorption by oxygenated versus deoxygenated haemoglobin. However, epidermal melanin also absorbs light at 660 nm, introducing a systematic upward calibration bias in darker skin tones. A 2020 University of Michigan study analyzing over 10,000 paired arterial blood gas and pulse oximetry readings found that \"occult hypoxaemia\"—true arterial oxygen saturation (SaO₂) below 88% despite an SpO₂ reading of 92%–96%—occurred nearly three times more frequently in Black patients (11.7%) than in White patients (3.6%). Undetected hypoxaemia can delay supplemental oxygen escalation and worsen organ failure outcomes.",
    "prompt": "Melanin in the epidermis interferes with red light absorption at 660 nm.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF10"
  },
  {
    "id": "VR-TF048",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Pulse oximeters estimate arterial oxygen saturation (SpO₂) non-invasively by shining red (660 nm) and infrared (940 nm) light through a fingertip and measuring differential absorption by oxygenated versus deoxygenated haemoglobin. However, epidermal melanin also absorbs light at 660 nm, introducing a systematic upward calibration bias in darker skin tones. A 2020 University of Michigan study analyzing over 10,000 paired arterial blood gas and pulse oximetry readings found that \"occult hypoxaemia\"—true arterial oxygen saturation (SaO₂) below 88% despite an SpO₂ reading of 92%–96%—occurred nearly three times more frequently in Black patients (11.7%) than in White patients (3.6%). Undetected hypoxaemia can delay supplemental oxygen escalation and worsen organ failure outcomes.",
    "prompt": "In the 2020 Michigan study, occult hypoxaemia occurred in more than 10% of Black patients with SpO₂ readings between 92% and 96%.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "11.7% > 10%",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF10"
  },
  {
    "id": "VR-TF049",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Pulse oximeters estimate arterial oxygen saturation (SpO₂) non-invasively by shining red (660 nm) and infrared (940 nm) light through a fingertip and measuring differential absorption by oxygenated versus deoxygenated haemoglobin. However, epidermal melanin also absorbs light at 660 nm, introducing a systematic upward calibration bias in darker skin tones. A 2020 University of Michigan study analyzing over 10,000 paired arterial blood gas and pulse oximetry readings found that \"occult hypoxaemia\"—true arterial oxygen saturation (SaO₂) below 88% despite an SpO₂ reading of 92%–96%—occurred nearly three times more frequently in Black patients (11.7%) than in White patients (3.6%). Undetected hypoxaemia can delay supplemental oxygen escalation and worsen organ failure outcomes.",
    "prompt": "White patients in the 2020 study never experienced occult hypoxaemia.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "3.6% experienced it",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF10"
  },
  {
    "id": "VR-TF050",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Pulse oximeters estimate arterial oxygen saturation (SpO₂) non-invasively by shining red (660 nm) and infrared (940 nm) light through a fingertip and measuring differential absorption by oxygenated versus deoxygenated haemoglobin. However, epidermal melanin also absorbs light at 660 nm, introducing a systematic upward calibration bias in darker skin tones. A 2020 University of Michigan study analyzing over 10,000 paired arterial blood gas and pulse oximetry readings found that \"occult hypoxaemia\"—true arterial oxygen saturation (SaO₂) below 88% despite an SpO₂ reading of 92%–96%—occurred nearly three times more frequently in Black patients (11.7%) than in White patients (3.6%). Undetected hypoxaemia can delay supplemental oxygen escalation and worsen organ failure outcomes.",
    "prompt": "Relying solely on pulse oximetry in darker-skinned patients can delay timely oxygen therapy.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF10"
  },
  {
    "id": "VR-TF051",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Proton pump inhibitors (PPIs) such as omeprazole irreversibly block the gastric H⁺/K⁺ ATPase pump, making them indispensable for treating gastro-oesophageal reflux disease, peptic ulcers, and NSAID-induced gastropathy. Because PPIs are available over the counter in many jurisdictions, millions of patients take them continuously for years without periodic deprescribing reviews. Observational studies have linked chronic PPI use to hypomagnesaemia, vitamin B₁₂ malabsorption, Clostridioides difficile infection, and community-acquired pneumonia. However, a landmark 2019 randomized controlled trial of 17,598 patients assigned to pantoprazole or placebo over three years found no significant excess of pneumonia, fractures, or chronic kidney disease, confirming only a modest increase in enteric infections.",
    "prompt": "Omeprazole reduces stomach acid by reversibly inhibiting histamine H₂ receptors.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Irreversibly blocks H⁺/K⁺ ATPase",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF11"
  },
  {
    "id": "VR-TF052",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Proton pump inhibitors (PPIs) such as omeprazole irreversibly block the gastric H⁺/K⁺ ATPase pump, making them indispensable for treating gastro-oesophageal reflux disease, peptic ulcers, and NSAID-induced gastropathy. Because PPIs are available over the counter in many jurisdictions, millions of patients take them continuously for years without periodic deprescribing reviews. Observational studies have linked chronic PPI use to hypomagnesaemia, vitamin B₁₂ malabsorption, Clostridioides difficile infection, and community-acquired pneumonia. However, a landmark 2019 randomized controlled trial of 17,598 patients assigned to pantoprazole or placebo over three years found no significant excess of pneumonia, fractures, or chronic kidney disease, confirming only a modest increase in enteric infections.",
    "prompt": "Many patients remain on long-term PPI therapy without regular clinical review because the drugs can be bought without a prescription.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF11"
  },
  {
    "id": "VR-TF053",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Proton pump inhibitors (PPIs) such as omeprazole irreversibly block the gastric H⁺/K⁺ ATPase pump, making them indispensable for treating gastro-oesophageal reflux disease, peptic ulcers, and NSAID-induced gastropathy. Because PPIs are available over the counter in many jurisdictions, millions of patients take them continuously for years without periodic deprescribing reviews. Observational studies have linked chronic PPI use to hypomagnesaemia, vitamin B₁₂ malabsorption, Clostridioides difficile infection, and community-acquired pneumonia. However, a landmark 2019 randomized controlled trial of 17,598 patients assigned to pantoprazole or placebo over three years found no significant excess of pneumonia, fractures, or chronic kidney disease, confirming only a modest increase in enteric infections.",
    "prompt": "The 2019 randomized trial of 17,598 patients confirmed that pantoprazole significantly increases the risk of bone fractures.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "No significant excess of fractures",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF11"
  },
  {
    "id": "VR-TF054",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Proton pump inhibitors (PPIs) such as omeprazole irreversibly block the gastric H⁺/K⁺ ATPase pump, making them indispensable for treating gastro-oesophageal reflux disease, peptic ulcers, and NSAID-induced gastropathy. Because PPIs are available over the counter in many jurisdictions, millions of patients take them continuously for years without periodic deprescribing reviews. Observational studies have linked chronic PPI use to hypomagnesaemia, vitamin B₁₂ malabsorption, Clostridioides difficile infection, and community-acquired pneumonia. However, a landmark 2019 randomized controlled trial of 17,598 patients assigned to pantoprazole or placebo over three years found no significant excess of pneumonia, fractures, or chronic kidney disease, confirming only a modest increase in enteric infections.",
    "prompt": "Enteric infections were the only adverse outcome significantly elevated in the pantoprazole group of the 2019 trial.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF11"
  },
  {
    "id": "VR-TF055",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Proton pump inhibitors (PPIs) such as omeprazole irreversibly block the gastric H⁺/K⁺ ATPase pump, making them indispensable for treating gastro-oesophageal reflux disease, peptic ulcers, and NSAID-induced gastropathy. Because PPIs are available over the counter in many jurisdictions, millions of patients take them continuously for years without periodic deprescribing reviews. Observational studies have linked chronic PPI use to hypomagnesaemia, vitamin B₁₂ malabsorption, Clostridioides difficile infection, and community-acquired pneumonia. However, a landmark 2019 randomized controlled trial of 17,598 patients assigned to pantoprazole or placebo over three years found no significant excess of pneumonia, fractures, or chronic kidney disease, confirming only a modest increase in enteric infections.",
    "prompt": "Observational studies and the 2019 randomized trial reported identical rates of pneumonia among PPI users.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "The passage reports associations and a trial conclusion, not identical numerical pneumonia rates.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF11"
  },
  {
    "id": "VR-TF056",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "On October 26, 1992, the London Ambulance Service (LAS) launched a fully automated Computer-Aided Despatch (CAD) system designed to replace manual paper-card call handling across the capital. Management rushed deployment to meet an arbitrary deadline despite incomplete stress testing and minimal paramedic training. Within hours, minor software memory leaks compounded by inaccurate vehicle location tracking caused the system to flood ambulances with duplicate dispatches while flagging valid calls as unallocated. Emergency response delays soared, with unconfirmed media reports alleging up to 30 preventable deaths before the system crashed completely on November 4 and staff reverted to pen and paper. Subsequent inquiry cited poor governance and ignoring frontline user feedback as the root causes.",
    "prompt": "The 1992 LAS Computer-Aided Despatch system underwent six months of full-scale stress testing prior to launch.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Incomplete stress testing",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF12"
  },
  {
    "id": "VR-TF057",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "On October 26, 1992, the London Ambulance Service (LAS) launched a fully automated Computer-Aided Despatch (CAD) system designed to replace manual paper-card call handling across the capital. Management rushed deployment to meet an arbitrary deadline despite incomplete stress testing and minimal paramedic training. Within hours, minor software memory leaks compounded by inaccurate vehicle location tracking caused the system to flood ambulances with duplicate dispatches while flagging valid calls as unallocated. Emergency response delays soared, with unconfirmed media reports alleging up to 30 preventable deaths before the system crashed completely on November 4 and staff reverted to pen and paper. Subsequent inquiry cited poor governance and ignoring frontline user feedback as the root causes.",
    "prompt": "Software memory leaks and faulty vehicle tracking led to duplicate ambulance dispatches.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF12"
  },
  {
    "id": "VR-TF058",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "On October 26, 1992, the London Ambulance Service (LAS) launched a fully automated Computer-Aided Despatch (CAD) system designed to replace manual paper-card call handling across the capital. Management rushed deployment to meet an arbitrary deadline despite incomplete stress testing and minimal paramedic training. Within hours, minor software memory leaks compounded by inaccurate vehicle location tracking caused the system to flood ambulances with duplicate dispatches while flagging valid calls as unallocated. Emergency response delays soared, with unconfirmed media reports alleging up to 30 preventable deaths before the system crashed completely on November 4 and staff reverted to pen and paper. Subsequent inquiry cited poor governance and ignoring frontline user feedback as the root causes.",
    "prompt": "The official inquiry confirmed beyond doubt that exactly 30 patients died because of the CAD failure.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "The text says the reports were unconfirmed; it does not establish what the official inquiry concluded about the precise number.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF12"
  },
  {
    "id": "VR-TF059",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "On October 26, 1992, the London Ambulance Service (LAS) launched a fully automated Computer-Aided Despatch (CAD) system designed to replace manual paper-card call handling across the capital. Management rushed deployment to meet an arbitrary deadline despite incomplete stress testing and minimal paramedic training. Within hours, minor software memory leaks compounded by inaccurate vehicle location tracking caused the system to flood ambulances with duplicate dispatches while flagging valid calls as unallocated. Emergency response delays soared, with unconfirmed media reports alleging up to 30 preventable deaths before the system crashed completely on November 4 and staff reverted to pen and paper. Subsequent inquiry cited poor governance and ignoring frontline user feedback as the root causes.",
    "prompt": "The automated CAD system remained in continuous operation for over a month before being shut down.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Oct 26 to Nov 4 = 9 days",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF12"
  },
  {
    "id": "VR-TF060",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "On October 26, 1992, the London Ambulance Service (LAS) launched a fully automated Computer-Aided Despatch (CAD) system designed to replace manual paper-card call handling across the capital. Management rushed deployment to meet an arbitrary deadline despite incomplete stress testing and minimal paramedic training. Within hours, minor software memory leaks compounded by inaccurate vehicle location tracking caused the system to flood ambulances with duplicate dispatches while flagging valid calls as unallocated. Emergency response delays soared, with unconfirmed media reports alleging up to 30 preventable deaths before the system crashed completely on November 4 and staff reverted to pen and paper. Subsequent inquiry cited poor governance and ignoring frontline user feedback as the root causes.",
    "prompt": "Failure to incorporate feedback from frontline staff was identified as a primary cause of the collapse.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF12"
  },
  {
    "id": "VR-TF061",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Severe atherosclerotic narrowing (≥70%) of the internal carotid artery is a major cause of ischaemic stroke. Two revascularization procedures—surgical carotid endarterectomy (CEA) and endovascular carotid artery stenting (CAS)—aim to restore cerebral blood flow. While randomized trials show comparable long-term stroke prevention after the first 30 days, periprocedural complication profiles differ: CAS carries roughly double the 30-day risk of minor non-disabling stroke due to catheter-induced plaque embolization, particularly in patients over age 70, whereas CEA carries a slightly higher risk of perioperative myocardial infarction and transient cranial nerve palsy. Moreover, advances in intensive medical therapy (high-dose statins, dual antiplatelets, and strict blood pressure control) have lowered annual stroke rates in asymptomatic stenosis below 1%, prompting debate over whether routine intervention remains justified.",
    "prompt": "Carotid artery stenting has approximately twice the 30-day risk of minor stroke compared to carotid endarterectomy.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF13"
  },
  {
    "id": "VR-TF062",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Severe atherosclerotic narrowing (≥70%) of the internal carotid artery is a major cause of ischaemic stroke. Two revascularization procedures—surgical carotid endarterectomy (CEA) and endovascular carotid artery stenting (CAS)—aim to restore cerebral blood flow. While randomized trials show comparable long-term stroke prevention after the first 30 days, periprocedural complication profiles differ: CAS carries roughly double the 30-day risk of minor non-disabling stroke due to catheter-induced plaque embolization, particularly in patients over age 70, whereas CEA carries a slightly higher risk of perioperative myocardial infarction and transient cranial nerve palsy. Moreover, advances in intensive medical therapy (high-dose statins, dual antiplatelets, and strict blood pressure control) have lowered annual stroke rates in asymptomatic stenosis below 1%, prompting debate over whether routine intervention remains justified.",
    "prompt": "Patients older than 70 face lower periprocedural stroke risks with stenting than younger patients.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Higher risk over age 70",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF13"
  },
  {
    "id": "VR-TF063",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Severe atherosclerotic narrowing (≥70%) of the internal carotid artery is a major cause of ischaemic stroke. Two revascularization procedures—surgical carotid endarterectomy (CEA) and endovascular carotid artery stenting (CAS)—aim to restore cerebral blood flow. While randomized trials show comparable long-term stroke prevention after the first 30 days, periprocedural complication profiles differ: CAS carries roughly double the 30-day risk of minor non-disabling stroke due to catheter-induced plaque embolization, particularly in patients over age 70, whereas CEA carries a slightly higher risk of perioperative myocardial infarction and transient cranial nerve palsy. Moreover, advances in intensive medical therapy (high-dose statins, dual antiplatelets, and strict blood pressure control) have lowered annual stroke rates in asymptomatic stenosis below 1%, prompting debate over whether routine intervention remains justified.",
    "prompt": "Carotid endarterectomy is associated with a higher incidence of transient cranial nerve injury than stenting.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF13"
  },
  {
    "id": "VR-TF064",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Severe atherosclerotic narrowing (≥70%) of the internal carotid artery is a major cause of ischaemic stroke. Two revascularization procedures—surgical carotid endarterectomy (CEA) and endovascular carotid artery stenting (CAS)—aim to restore cerebral blood flow. While randomized trials show comparable long-term stroke prevention after the first 30 days, periprocedural complication profiles differ: CAS carries roughly double the 30-day risk of minor non-disabling stroke due to catheter-induced plaque embolization, particularly in patients over age 70, whereas CEA carries a slightly higher risk of perioperative myocardial infarction and transient cranial nerve palsy. Moreover, advances in intensive medical therapy (high-dose statins, dual antiplatelets, and strict blood pressure control) have lowered annual stroke rates in asymptomatic stenosis below 1%, prompting debate over whether routine intervention remains justified.",
    "prompt": "Modern medical therapy alone now keeps annual stroke rates below 1% in asymptomatic carotid stenosis.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF13"
  },
  {
    "id": "VR-TF065",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Severe atherosclerotic narrowing (≥70%) of the internal carotid artery is a major cause of ischaemic stroke. Two revascularization procedures—surgical carotid endarterectomy (CEA) and endovascular carotid artery stenting (CAS)—aim to restore cerebral blood flow. While randomized trials show comparable long-term stroke prevention after the first 30 days, periprocedural complication profiles differ: CAS carries roughly double the 30-day risk of minor non-disabling stroke due to catheter-induced plaque embolization, particularly in patients over age 70, whereas CEA carries a slightly higher risk of perioperative myocardial infarction and transient cranial nerve palsy. Moreover, advances in intensive medical therapy (high-dose statins, dual antiplatelets, and strict blood pressure control) have lowered annual stroke rates in asymptomatic stenosis below 1%, prompting debate over whether routine intervention remains justified.",
    "prompt": "Long-term stroke prevention beyond 30 days is significantly superior with surgical endarterectomy compared to stenting.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Comparable long-term prevention",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF13"
  },
  {
    "id": "VR-TF066",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "As Parkinson's disease progresses, dopaminergic neurons in the substantia nigra degenerate, and patients on long-term levodopa frequently develop debilitating motor fluctuations and involuntary dyskinesias. Deep brain stimulation (DBS) involves stereotactic implantation of electrodes into either the subthalamic nucleus (STN) or the globus pallidus internus (GPi), connected to a subcutaneous pulse generator in the chest wall. High-frequency electrical pulses modulate pathological beta-band neural oscillations, improving tremor, rigidity, and bradykinesia during \"off-medication\" periods. While STN stimulation typically permits greater reduction in daily levodopa dosage than GPi stimulation, it carries a slightly higher risk of post-operative neuropsychiatric side effects such as apathy and verbal fluency decline. DBS does not halt underlying neurodegeneration.",
    "prompt": "Deep brain stimulation halts the progressive loss of dopaminergic neurons in the substantia nigra.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Does not halt neurodegeneration",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF14"
  },
  {
    "id": "VR-TF067",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "As Parkinson's disease progresses, dopaminergic neurons in the substantia nigra degenerate, and patients on long-term levodopa frequently develop debilitating motor fluctuations and involuntary dyskinesias. Deep brain stimulation (DBS) involves stereotactic implantation of electrodes into either the subthalamic nucleus (STN) or the globus pallidus internus (GPi), connected to a subcutaneous pulse generator in the chest wall. High-frequency electrical pulses modulate pathological beta-band neural oscillations, improving tremor, rigidity, and bradykinesia during \"off-medication\" periods. While STN stimulation typically permits greater reduction in daily levodopa dosage than GPi stimulation, it carries a slightly higher risk of post-operative neuropsychiatric side effects such as apathy and verbal fluency decline. DBS does not halt underlying neurodegeneration.",
    "prompt": "DBS electrodes are routinely implanted into the cerebellar cortex to treat Parkinson's tremor.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Implanted in STN or GPi",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF14"
  },
  {
    "id": "VR-TF068",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "As Parkinson's disease progresses, dopaminergic neurons in the substantia nigra degenerate, and patients on long-term levodopa frequently develop debilitating motor fluctuations and involuntary dyskinesias. Deep brain stimulation (DBS) involves stereotactic implantation of electrodes into either the subthalamic nucleus (STN) or the globus pallidus internus (GPi), connected to a subcutaneous pulse generator in the chest wall. High-frequency electrical pulses modulate pathological beta-band neural oscillations, improving tremor, rigidity, and bradykinesia during \"off-medication\" periods. While STN stimulation typically permits greater reduction in daily levodopa dosage than GPi stimulation, it carries a slightly higher risk of post-operative neuropsychiatric side effects such as apathy and verbal fluency decline. DBS does not halt underlying neurodegeneration.",
    "prompt": "Subthalamic nucleus (STN) stimulation generally allows larger reductions in levodopa dose than GPi stimulation.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF14"
  },
  {
    "id": "VR-TF069",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "As Parkinson's disease progresses, dopaminergic neurons in the substantia nigra degenerate, and patients on long-term levodopa frequently develop debilitating motor fluctuations and involuntary dyskinesias. Deep brain stimulation (DBS) involves stereotactic implantation of electrodes into either the subthalamic nucleus (STN) or the globus pallidus internus (GPi), connected to a subcutaneous pulse generator in the chest wall. High-frequency electrical pulses modulate pathological beta-band neural oscillations, improving tremor, rigidity, and bradykinesia during \"off-medication\" periods. While STN stimulation typically permits greater reduction in daily levodopa dosage than GPi stimulation, it carries a slightly higher risk of post-operative neuropsychiatric side effects such as apathy and verbal fluency decline. DBS does not halt underlying neurodegeneration.",
    "prompt": "Verbal fluency decline is slightly more common after STN stimulation than after GPi stimulation.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF14"
  },
  {
    "id": "VR-TF070",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "As Parkinson's disease progresses, dopaminergic neurons in the substantia nigra degenerate, and patients on long-term levodopa frequently develop debilitating motor fluctuations and involuntary dyskinesias. Deep brain stimulation (DBS) involves stereotactic implantation of electrodes into either the subthalamic nucleus (STN) or the globus pallidus internus (GPi), connected to a subcutaneous pulse generator in the chest wall. High-frequency electrical pulses modulate pathological beta-band neural oscillations, improving tremor, rigidity, and bradykinesia during \"off-medication\" periods. While STN stimulation typically permits greater reduction in daily levodopa dosage than GPi stimulation, it carries a slightly higher risk of post-operative neuropsychiatric side effects such as apathy and verbal fluency decline. DBS does not halt underlying neurodegeneration.",
    "prompt": "DBS requires a pulse generator implanted beneath the skin of the chest wall.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF14"
  },
  {
    "id": "VR-TF071",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Modern clinical research governance rests on the principle that societal scientific gain never overrides the welfare of an individual research participant, as enshrined in the Declaration of Helsinki (1964) and the Belmont Report (1979). Before enrolling a single human subject, investigators must submit their protocol to an independent Institutional Review Board (IRB) or Research Ethics Committee comprising clinicians, statisticians, and lay community representatives. The IRB evaluates whether risks are minimized, selection criteria are equitable, and informed consent documents explain procedures and alternatives in plain language without coercion. Even after approval, IRBs conduct continuing annual reviews and possess the authority to suspend trials immediately if unexpected serious adverse events emerge.",
    "prompt": "The Declaration of Helsinki was published after the 1979 Belmont Report.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "1964 vs 1979",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF15"
  },
  {
    "id": "VR-TF072",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Modern clinical research governance rests on the principle that societal scientific gain never overrides the welfare of an individual research participant, as enshrined in the Declaration of Helsinki (1964) and the Belmont Report (1979). Before enrolling a single human subject, investigators must submit their protocol to an independent Institutional Review Board (IRB) or Research Ethics Committee comprising clinicians, statisticians, and lay community representatives. The IRB evaluates whether risks are minimized, selection criteria are equitable, and informed consent documents explain procedures and alternatives in plain language without coercion. Even after approval, IRBs conduct continuing annual reviews and possess the authority to suspend trials immediately if unexpected serious adverse events emerge.",
    "prompt": "Institutional Review Boards must include lay members alongside scientists and clinicians.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF15"
  },
  {
    "id": "VR-TF073",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Modern clinical research governance rests on the principle that societal scientific gain never overrides the welfare of an individual research participant, as enshrined in the Declaration of Helsinki (1964) and the Belmont Report (1979). Before enrolling a single human subject, investigators must submit their protocol to an independent Institutional Review Board (IRB) or Research Ethics Committee comprising clinicians, statisticians, and lay community representatives. The IRB evaluates whether risks are minimized, selection criteria are equitable, and informed consent documents explain procedures and alternatives in plain language without coercion. Even after approval, IRBs conduct continuing annual reviews and possess the authority to suspend trials immediately if unexpected serious adverse events emerge.",
    "prompt": "Once an IRB approves a clinical trial protocol, it has no authority to halt the study early.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Can suspend immediately",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF15"
  },
  {
    "id": "VR-TF074",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Modern clinical research governance rests on the principle that societal scientific gain never overrides the welfare of an individual research participant, as enshrined in the Declaration of Helsinki (1964) and the Belmont Report (1979). Before enrolling a single human subject, investigators must submit their protocol to an independent Institutional Review Board (IRB) or Research Ethics Committee comprising clinicians, statisticians, and lay community representatives. The IRB evaluates whether risks are minimized, selection criteria are equitable, and informed consent documents explain procedures and alternatives in plain language without coercion. Even after approval, IRBs conduct continuing annual reviews and possess the authority to suspend trials immediately if unexpected serious adverse events emerge.",
    "prompt": "Informed consent forms must present medical alternatives in clear, non-coercive language.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF15"
  },
  {
    "id": "VR-TF075",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Modern clinical research governance rests on the principle that societal scientific gain never overrides the welfare of an individual research participant, as enshrined in the Declaration of Helsinki (1964) and the Belmont Report (1979). Before enrolling a single human subject, investigators must submit their protocol to an independent Institutional Review Board (IRB) or Research Ethics Committee comprising clinicians, statisticians, and lay community representatives. The IRB evaluates whether risks are minimized, selection criteria are equitable, and informed consent documents explain procedures and alternatives in plain language without coercion. Even after approval, IRBs conduct continuing annual reviews and possess the authority to suspend trials immediately if unexpected serious adverse events emerge.",
    "prompt": "An IRB consists exclusively of physicians from the hospital where the trial takes place.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Includes statisticians and lay members",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF15"
  },
  {
    "id": "VR-TF076",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Iron deficiency is the most prevalent micronutrient deficiency globally, affecting up to 40% of pregnant women due to expanded maternal blood volume and fetoplacental demand. Beyond causing maternal anaemia and fatigue, gestational iron deficiency impairs myelination, neurotransmitter synthesis, and hippocampal dendrite arborization in the developing foetal brain. Longitudinal cohort studies indicate that infants born to severely iron-deficient mothers exhibit poorer auditory recognition memory at birth and lower cognitive and socio-emotional scores at school age, even when neonatal iron stores are corrected postnatally. Because oral ferrous sulphate frequently causes constipation and nausea that reduce adherence, intravenous ferric carboxymaltose is increasingly used in the second and third trimesters for rapid iron repletion.",
    "prompt": "Up to two-fifths of pregnant women worldwide experience iron deficiency.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "40% = two-fifths",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF16"
  },
  {
    "id": "VR-TF077",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Iron deficiency is the most prevalent micronutrient deficiency globally, affecting up to 40% of pregnant women due to expanded maternal blood volume and fetoplacental demand. Beyond causing maternal anaemia and fatigue, gestational iron deficiency impairs myelination, neurotransmitter synthesis, and hippocampal dendrite arborization in the developing foetal brain. Longitudinal cohort studies indicate that infants born to severely iron-deficient mothers exhibit poorer auditory recognition memory at birth and lower cognitive and socio-emotional scores at school age, even when neonatal iron stores are corrected postnatally. Because oral ferrous sulphate frequently causes constipation and nausea that reduce adherence, intravenous ferric carboxymaltose is increasingly used in the second and third trimesters for rapid iron repletion.",
    "prompt": "Correcting an infant's iron levels immediately after birth completely eliminates all cognitive deficits caused by severe gestational iron deficiency.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Deficits persist even when corrected postnatally",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF16"
  },
  {
    "id": "VR-TF078",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Iron deficiency is the most prevalent micronutrient deficiency globally, affecting up to 40% of pregnant women due to expanded maternal blood volume and fetoplacental demand. Beyond causing maternal anaemia and fatigue, gestational iron deficiency impairs myelination, neurotransmitter synthesis, and hippocampal dendrite arborization in the developing foetal brain. Longitudinal cohort studies indicate that infants born to severely iron-deficient mothers exhibit poorer auditory recognition memory at birth and lower cognitive and socio-emotional scores at school age, even when neonatal iron stores are corrected postnatally. Because oral ferrous sulphate frequently causes constipation and nausea that reduce adherence, intravenous ferric carboxymaltose is increasingly used in the second and third trimesters for rapid iron repletion.",
    "prompt": "Gestational iron deficiency disrupts myelin formation and hippocampal development in the foetus.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF16"
  },
  {
    "id": "VR-TF079",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Iron deficiency is the most prevalent micronutrient deficiency globally, affecting up to 40% of pregnant women due to expanded maternal blood volume and fetoplacental demand. Beyond causing maternal anaemia and fatigue, gestational iron deficiency impairs myelination, neurotransmitter synthesis, and hippocampal dendrite arborization in the developing foetal brain. Longitudinal cohort studies indicate that infants born to severely iron-deficient mothers exhibit poorer auditory recognition memory at birth and lower cognitive and socio-emotional scores at school age, even when neonatal iron stores are corrected postnatally. Because oral ferrous sulphate frequently causes constipation and nausea that reduce adherence, intravenous ferric carboxymaltose is increasingly used in the second and third trimesters for rapid iron repletion.",
    "prompt": "Intravenous ferric carboxymaltose is routinely administered during the first trimester of pregnancy.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "The passage describes use in later trimesters, without establishing whether first-trimester use occurs.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF16"
  },
  {
    "id": "VR-TF080",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Iron deficiency is the most prevalent micronutrient deficiency globally, affecting up to 40% of pregnant women due to expanded maternal blood volume and fetoplacental demand. Beyond causing maternal anaemia and fatigue, gestational iron deficiency impairs myelination, neurotransmitter synthesis, and hippocampal dendrite arborization in the developing foetal brain. Longitudinal cohort studies indicate that infants born to severely iron-deficient mothers exhibit poorer auditory recognition memory at birth and lower cognitive and socio-emotional scores at school age, even when neonatal iron stores are corrected postnatally. Because oral ferrous sulphate frequently causes constipation and nausea that reduce adherence, intravenous ferric carboxymaltose is increasingly used in the second and third trimesters for rapid iron repletion.",
    "prompt": "Gastrointestinal side effects such as constipation often limit patient adherence to oral ferrous sulphate.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF16"
  },
  {
    "id": "VR-TF081",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In Solomon Asch's classic 1951 psychology experiments, participants were asked to match the length of a target line to one of three comparison lines alongside a group of confederates who deliberately gave an obviously incorrect answer. Although the true answer was unmistakable, 75% of participants conformed to the group's false consensus at least once, and overall one-third of all responses agreed with the incorrect majority. When just one confederate dissented and gave the correct answer, conformity dropped by over 80%. Patient safety researchers draw direct parallels to operating theatres and hospital wards, where hierarchical authority gradients deter junior nurses and trainees from speaking up when a senior surgeon makes an obvious error.",
    "prompt": "In Asch's 1951 experiments, 75% of all individual answers given by participants were incorrect.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "One-third of all responses; 75% conformed at least once",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF17"
  },
  {
    "id": "VR-TF082",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In Solomon Asch's classic 1951 psychology experiments, participants were asked to match the length of a target line to one of three comparison lines alongside a group of confederates who deliberately gave an obviously incorrect answer. Although the true answer was unmistakable, 75% of participants conformed to the group's false consensus at least once, and overall one-third of all responses agreed with the incorrect majority. When just one confederate dissented and gave the correct answer, conformity dropped by over 80%. Patient safety researchers draw direct parallels to operating theatres and hospital wards, where hierarchical authority gradients deter junior nurses and trainees from speaking up when a senior surgeon makes an obvious error.",
    "prompt": "Having a single ally dissent from the majority reduced conformity by more than four-fifths.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": ">80% = >4/5",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF17"
  },
  {
    "id": "VR-TF083",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In Solomon Asch's classic 1951 psychology experiments, participants were asked to match the length of a target line to one of three comparison lines alongside a group of confederates who deliberately gave an obviously incorrect answer. Although the true answer was unmistakable, 75% of participants conformed to the group's false consensus at least once, and overall one-third of all responses agreed with the incorrect majority. When just one confederate dissented and gave the correct answer, conformity dropped by over 80%. Patient safety researchers draw direct parallels to operating theatres and hospital wards, where hierarchical authority gradients deter junior nurses and trainees from speaking up when a senior surgeon makes an obvious error.",
    "prompt": "Participants in Asch's study conformed because the visual line-matching task was genuinely ambiguous.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "True answer was unmistakable",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF17"
  },
  {
    "id": "VR-TF084",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In Solomon Asch's classic 1951 psychology experiments, participants were asked to match the length of a target line to one of three comparison lines alongside a group of confederates who deliberately gave an obviously incorrect answer. Although the true answer was unmistakable, 75% of participants conformed to the group's false consensus at least once, and overall one-third of all responses agreed with the incorrect majority. When just one confederate dissented and gave the correct answer, conformity dropped by over 80%. Patient safety researchers draw direct parallels to operating theatres and hospital wards, where hierarchical authority gradients deter junior nurses and trainees from speaking up when a senior surgeon makes an obvious error.",
    "prompt": "Hierarchical gradients in operating theatres can discourage junior clinicians from challenging senior errors.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF17"
  },
  {
    "id": "VR-TF085",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In Solomon Asch's classic 1951 psychology experiments, participants were asked to match the length of a target line to one of three comparison lines alongside a group of confederates who deliberately gave an obviously incorrect answer. Although the true answer was unmistakable, 75% of participants conformed to the group's false consensus at least once, and overall one-third of all responses agreed with the incorrect majority. When just one confederate dissented and gave the correct answer, conformity dropped by over 80%. Patient safety researchers draw direct parallels to operating theatres and hospital wards, where hierarchical authority gradients deter junior nurses and trainees from speaking up when a senior surgeon makes an obvious error.",
    "prompt": "Solomon Asch conducted his original conformity studies directly inside hospital surgical wards.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "The passage describes a line-matching task and clinical parallels, not the location of the original experiment.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF17"
  },
  {
    "id": "VR-TF086",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Originally developed to lower blood glucose in type 2 diabetes by blocking renal proximal tubule glucose reabsorption and inducing glycosuria, sodium-glucose cotransporter-2 (SGLT2) inhibitors—such as empagliflozin and dapagliflozin—unexpectedly demonstrated profound cardiorenal protection in mandatory cardiovascular safety trials. Subsequent dedicated trials confirmed that SGLT2 inhibitors reduce heart failure hospitalizations and slow chronic kidney disease progression by 30%–40% even in non-diabetic patients. Proposed mechanisms include natriuresis-driven preload reduction, restoration of tubuloglomerular feedback that lowers intraglomerular hyperfiltration pressure, and improved myocardial ketone energetics. Clinicians must counsel patients on genital mycotic infections and rare euglycaemic diabetic ketoacidosis during acute illness.",
    "prompt": "SGLT2 inhibitors lower blood glucose by stimulating pancreatic beta cells to secrete more insulin.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Blocks renal glucose reabsorption",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF18"
  },
  {
    "id": "VR-TF087",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Originally developed to lower blood glucose in type 2 diabetes by blocking renal proximal tubule glucose reabsorption and inducing glycosuria, sodium-glucose cotransporter-2 (SGLT2) inhibitors—such as empagliflozin and dapagliflozin—unexpectedly demonstrated profound cardiorenal protection in mandatory cardiovascular safety trials. Subsequent dedicated trials confirmed that SGLT2 inhibitors reduce heart failure hospitalizations and slow chronic kidney disease progression by 30%–40% even in non-diabetic patients. Proposed mechanisms include natriuresis-driven preload reduction, restoration of tubuloglomerular feedback that lowers intraglomerular hyperfiltration pressure, and improved myocardial ketone energetics. Clinicians must counsel patients on genital mycotic infections and rare euglycaemic diabetic ketoacidosis during acute illness.",
    "prompt": "Empagliflozin and dapagliflozin reduce heart failure hospitalizations only in patients who have type 2 diabetes.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Also works in non-diabetics",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF18"
  },
  {
    "id": "VR-TF088",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Originally developed to lower blood glucose in type 2 diabetes by blocking renal proximal tubule glucose reabsorption and inducing glycosuria, sodium-glucose cotransporter-2 (SGLT2) inhibitors—such as empagliflozin and dapagliflozin—unexpectedly demonstrated profound cardiorenal protection in mandatory cardiovascular safety trials. Subsequent dedicated trials confirmed that SGLT2 inhibitors reduce heart failure hospitalizations and slow chronic kidney disease progression by 30%–40% even in non-diabetic patients. Proposed mechanisms include natriuresis-driven preload reduction, restoration of tubuloglomerular feedback that lowers intraglomerular hyperfiltration pressure, and improved myocardial ketone energetics. Clinicians must counsel patients on genital mycotic infections and rare euglycaemic diabetic ketoacidosis during acute illness.",
    "prompt": "SGLT2 inhibitors reduce intraglomerular pressure by restoring tubuloglomerular feedback in the kidney.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF18"
  },
  {
    "id": "VR-TF089",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Originally developed to lower blood glucose in type 2 diabetes by blocking renal proximal tubule glucose reabsorption and inducing glycosuria, sodium-glucose cotransporter-2 (SGLT2) inhibitors—such as empagliflozin and dapagliflozin—unexpectedly demonstrated profound cardiorenal protection in mandatory cardiovascular safety trials. Subsequent dedicated trials confirmed that SGLT2 inhibitors reduce heart failure hospitalizations and slow chronic kidney disease progression by 30%–40% even in non-diabetic patients. Proposed mechanisms include natriuresis-driven preload reduction, restoration of tubuloglomerular feedback that lowers intraglomerular hyperfiltration pressure, and improved myocardial ketone energetics. Clinicians must counsel patients on genital mycotic infections and rare euglycaemic diabetic ketoacidosis during acute illness.",
    "prompt": "Genital fungal infections are a recognized side effect of SGLT2 inhibitor therapy.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF18"
  },
  {
    "id": "VR-TF090",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Originally developed to lower blood glucose in type 2 diabetes by blocking renal proximal tubule glucose reabsorption and inducing glycosuria, sodium-glucose cotransporter-2 (SGLT2) inhibitors—such as empagliflozin and dapagliflozin—unexpectedly demonstrated profound cardiorenal protection in mandatory cardiovascular safety trials. Subsequent dedicated trials confirmed that SGLT2 inhibitors reduce heart failure hospitalizations and slow chronic kidney disease progression by 30%–40% even in non-diabetic patients. Proposed mechanisms include natriuresis-driven preload reduction, restoration of tubuloglomerular feedback that lowers intraglomerular hyperfiltration pressure, and improved myocardial ketone energetics. Clinicians must counsel patients on genital mycotic infections and rare euglycaemic diabetic ketoacidosis during acute illness.",
    "prompt": "Diabetic ketoacidosis can occur with SGLT2 inhibitors even when blood glucose levels are not markedly elevated.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF18"
  },
  {
    "id": "VR-TF091",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Epidemic pleurodynia, known as Bornholm disease after the Danish island where an outbreak was described in 1930, is an acute febrile illness characterized by paroxysms of severe, stabbing lower thoracic or upper abdominal pain that worsen with deep inspiration. Caused primarily by Coxsackievirus B enteroviruses transmitted via the faecal-oral route, the condition frequently mimics life-threatening emergencies such as pulmonary embolism, myocardial infarction, or acute perforated appendicitis, leading to unnecessary surgical laparotomies or anticoagulation. Chest radiographs and serum troponin levels remain normal, and management is purely supportive with analgesics, as symptoms typically resolve spontaneously within 4 to 7 days without long-term sequelae.",
    "prompt": "Bornholm disease is caused by a tick-borne spirochete bacterium endemic to Denmark.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Coxsackievirus B enterovirus",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF19"
  },
  {
    "id": "VR-TF092",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Epidemic pleurodynia, known as Bornholm disease after the Danish island where an outbreak was described in 1930, is an acute febrile illness characterized by paroxysms of severe, stabbing lower thoracic or upper abdominal pain that worsen with deep inspiration. Caused primarily by Coxsackievirus B enteroviruses transmitted via the faecal-oral route, the condition frequently mimics life-threatening emergencies such as pulmonary embolism, myocardial infarction, or acute perforated appendicitis, leading to unnecessary surgical laparotomies or anticoagulation. Chest radiographs and serum troponin levels remain normal, and management is purely supportive with analgesics, as symptoms typically resolve spontaneously within 4 to 7 days without long-term sequelae.",
    "prompt": "The severe chest pain of Bornholm disease can be mistaken for a pulmonary embolism or heart attack.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF19"
  },
  {
    "id": "VR-TF093",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Epidemic pleurodynia, known as Bornholm disease after the Danish island where an outbreak was described in 1930, is an acute febrile illness characterized by paroxysms of severe, stabbing lower thoracic or upper abdominal pain that worsen with deep inspiration. Caused primarily by Coxsackievirus B enteroviruses transmitted via the faecal-oral route, the condition frequently mimics life-threatening emergencies such as pulmonary embolism, myocardial infarction, or acute perforated appendicitis, leading to unnecessary surgical laparotomies or anticoagulation. Chest radiographs and serum troponin levels remain normal, and management is purely supportive with analgesics, as symptoms typically resolve spontaneously within 4 to 7 days without long-term sequelae.",
    "prompt": "Patients with Bornholm disease typically show markedly elevated serum troponin levels.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Troponin remains normal",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF19"
  },
  {
    "id": "VR-TF094",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Epidemic pleurodynia, known as Bornholm disease after the Danish island where an outbreak was described in 1930, is an acute febrile illness characterized by paroxysms of severe, stabbing lower thoracic or upper abdominal pain that worsen with deep inspiration. Caused primarily by Coxsackievirus B enteroviruses transmitted via the faecal-oral route, the condition frequently mimics life-threatening emergencies such as pulmonary embolism, myocardial infarction, or acute perforated appendicitis, leading to unnecessary surgical laparotomies or anticoagulation. Chest radiographs and serum troponin levels remain normal, and management is purely supportive with analgesics, as symptoms typically resolve spontaneously within 4 to 7 days without long-term sequelae.",
    "prompt": "Bornholm disease usually resolves on its own within one week using symptomatic pain relief.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "4–7 days",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF19"
  },
  {
    "id": "VR-TF095",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "Epidemic pleurodynia, known as Bornholm disease after the Danish island where an outbreak was described in 1930, is an acute febrile illness characterized by paroxysms of severe, stabbing lower thoracic or upper abdominal pain that worsen with deep inspiration. Caused primarily by Coxsackievirus B enteroviruses transmitted via the faecal-oral route, the condition frequently mimics life-threatening emergencies such as pulmonary embolism, myocardial infarction, or acute perforated appendicitis, leading to unnecessary surgical laparotomies or anticoagulation. Chest radiographs and serum troponin levels remain normal, and management is purely supportive with analgesics, as symptoms typically resolve spontaneously within 4 to 7 days without long-term sequelae.",
    "prompt": "Coxsackievirus B spreads primarily through respiratory aerosols in air-conditioned hospitals.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Faecal-oral route",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF19"
  },
  {
    "id": "VR-TF096",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "According to Goodale and Milner's two-streams hypothesis of visual processing, visual signals leaving the primary occipital cortex diverge into two distinct pathways: a ventral \"what\" stream projecting to the inferotemporal cortex for conscious object recognition, and a dorsal \"where/how\" stream projecting to the posterior parietal cortex for unconscious visuomotor action guidance. Compelling evidence comes from patients with visual form agnosia caused by bilateral ventral stream lesions: unable to verbally identify a pencil or orient a card to match the angle of a slot, these patients nonetheless reach out and grasp the pencil with accurate finger aperture and smoothly insert the card into the slot when instructed to act automatically.",
    "prompt": "The ventral visual stream projects from the occipital cortex to the posterior parietal cortex.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Projects to inferotemporal cortex",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF20"
  },
  {
    "id": "VR-TF097",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "According to Goodale and Milner's two-streams hypothesis of visual processing, visual signals leaving the primary occipital cortex diverge into two distinct pathways: a ventral \"what\" stream projecting to the inferotemporal cortex for conscious object recognition, and a dorsal \"where/how\" stream projecting to the posterior parietal cortex for unconscious visuomotor action guidance. Compelling evidence comes from patients with visual form agnosia caused by bilateral ventral stream lesions: unable to verbally identify a pencil or orient a card to match the angle of a slot, these patients nonetheless reach out and grasp the pencil with accurate finger aperture and smoothly insert the card into the slot when instructed to act automatically.",
    "prompt": "Patients with visual form agnosia have damage affecting the ventral object-recognition pathway.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF20"
  },
  {
    "id": "VR-TF098",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "According to Goodale and Milner's two-streams hypothesis of visual processing, visual signals leaving the primary occipital cortex diverge into two distinct pathways: a ventral \"what\" stream projecting to the inferotemporal cortex for conscious object recognition, and a dorsal \"where/how\" stream projecting to the posterior parietal cortex for unconscious visuomotor action guidance. Compelling evidence comes from patients with visual form agnosia caused by bilateral ventral stream lesions: unable to verbally identify a pencil or orient a card to match the angle of a slot, these patients nonetheless reach out and grasp the pencil with accurate finger aperture and smoothly insert the card into the slot when instructed to act automatically.",
    "prompt": "Visual form agnosia patients cannot accurately adjust their hand grip when reaching to pick up a pencil.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Grasp aperture remains accurate",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF20"
  },
  {
    "id": "VR-TF099",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "According to Goodale and Milner's two-streams hypothesis of visual processing, visual signals leaving the primary occipital cortex diverge into two distinct pathways: a ventral \"what\" stream projecting to the inferotemporal cortex for conscious object recognition, and a dorsal \"where/how\" stream projecting to the posterior parietal cortex for unconscious visuomotor action guidance. Compelling evidence comes from patients with visual form agnosia caused by bilateral ventral stream lesions: unable to verbally identify a pencil or orient a card to match the angle of a slot, these patients nonetheless reach out and grasp the pencil with accurate finger aperture and smoothly insert the card into the slot when instructed to act automatically.",
    "prompt": "The dorsal stream guides real-time motor actions such as grasping objects.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "The statement restates the information in the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF20"
  },
  {
    "id": "VR-TF100",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "According to Goodale and Milner's two-streams hypothesis of visual processing, visual signals leaving the primary occipital cortex diverge into two distinct pathways: a ventral \"what\" stream projecting to the inferotemporal cortex for conscious object recognition, and a dorsal \"where/how\" stream projecting to the posterior parietal cortex for unconscious visuomotor action guidance. Compelling evidence comes from patients with visual form agnosia caused by bilateral ventral stream lesions: unable to verbally identify a pencil or orient a card to match the angle of a slot, these patients nonetheless reach out and grasp the pencil with accurate finger aperture and smoothly insert the card into the slot when instructed to act automatically.",
    "prompt": "Patients with bilateral dorsal stream lesions lose all conscious ability to name common objects.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "Passage only discusses bilateral ventral lesions, not bilateral dorsal lesions",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "TF20"
  },
  {
    "id": "VR-INF001",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Chronic prosthetic joint infections are notoriously refractory to systemic antibiotics because bacteria encase themselves within a dense extracellular polymeric matrix—a biofilm—while entering a metabolically dormant \"persister\" state. Because most conventional antibiotics target active cell-wall synthesis or protein translation, dormant persister cells survive lethal drug concentrations intact. Certain lytic bacteriophages, however, encode depolymerase enzymes on their tail spikes that degrade capsular polysaccharides, allowing the phage to bore through the biofilm matrix and infect even metabolically quiescent bacteria. Once inside, the phage hijacks host machinery—or waits until metabolic reactivation—to lyse the cell and release progeny virions locally.",
    "prompt": "What can be inferred about why conventional antibiotics fail against prosthetic joint biofilms?",
    "options": [
      "Conventional antibiotics stimulate bacteria to produce tail-spike depolymerases.",
      "Antibiotics chemically react with prosthetic metal alloys and lose potency.",
      "Dormant bacteria lack the active metabolic targets that conventional antibiotics require to kill them.",
      "Biofilm matrices actively pump antibiotics back into the patient's bloodstream."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Dormant bacteria lack the active metabolic targets that conventional antibiotics require to kill them. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF1"
  },
  {
    "id": "VR-INF002",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Chronic prosthetic joint infections are notoriously refractory to systemic antibiotics because bacteria encase themselves within a dense extracellular polymeric matrix—a biofilm—while entering a metabolically dormant \"persister\" state. Because most conventional antibiotics target active cell-wall synthesis or protein translation, dormant persister cells survive lethal drug concentrations intact. Certain lytic bacteriophages, however, encode depolymerase enzymes on their tail spikes that degrade capsular polysaccharides, allowing the phage to bore through the biofilm matrix and infect even metabolically quiescent bacteria. Once inside, the phage hijacks host machinery—or waits until metabolic reactivation—to lyse the cell and release progeny virions locally.",
    "prompt": "Which inference about phage depolymerase enzymes is best supported by the text?",
    "options": [
      "They convert dormant persister bacteria into rapidly dividing planktonic cells.",
      "They are produced by human neutrophils during acute joint inflammation.",
      "They directly dissolve titanium joint implants if used in high concentrations.",
      "They break down the structural sugar polymers that shield bacteria inside biofilms."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: They break down the structural sugar polymers that shield bacteria inside biofilms. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF1"
  },
  {
    "id": "VR-INF003",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Chronic prosthetic joint infections are notoriously refractory to systemic antibiotics because bacteria encase themselves within a dense extracellular polymeric matrix—a biofilm—while entering a metabolically dormant \"persister\" state. Because most conventional antibiotics target active cell-wall synthesis or protein translation, dormant persister cells survive lethal drug concentrations intact. Certain lytic bacteriophages, however, encode depolymerase enzymes on their tail spikes that degrade capsular polysaccharides, allowing the phage to bore through the biofilm matrix and infect even metabolically quiescent bacteria. Once inside, the phage hijacks host machinery—or waits until metabolic reactivation—to lyse the cell and release progeny virions locally.",
    "prompt": "Based on the passage, how does phage therapy differ mechanistically from standard antibiotics in dormant infections?",
    "options": [
      "Phages exclusively target human macrophages surrounding the infected prosthesis.",
      "Phages require bacteria to be dividing every 20 minutes in order to attach to cell walls.",
      "Phages sterilize prosthetic joints without destroying any bacterial cells.",
      "Phages may act locally at target bacteria and can exploit metabolic reactivation."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Phages may act locally at target bacteria and can exploit metabolic reactivation. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF1"
  },
  {
    "id": "VR-INF004",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Chronic prosthetic joint infections are notoriously refractory to systemic antibiotics because bacteria encase themselves within a dense extracellular polymeric matrix—a biofilm—while entering a metabolically dormant \"persister\" state. Because most conventional antibiotics target active cell-wall synthesis or protein translation, dormant persister cells survive lethal drug concentrations intact. Certain lytic bacteriophages, however, encode depolymerase enzymes on their tail spikes that degrade capsular polysaccharides, allowing the phage to bore through the biofilm matrix and infect even metabolically quiescent bacteria. Once inside, the phage hijacks host machinery—or waits until metabolic reactivation—to lyse the cell and release progeny virions locally.",
    "prompt": "What would likely happen if a lytic phage lacked tail-spike depolymerase enzymes?",
    "options": [
      "It would immediately transform into a broad-spectrum antibiotic.",
      "It would struggle to penetrate the dense extracellular polymeric matrix of a mature biofilm.",
      "It would infect human osteoblasts instead of bacterial persister cells.",
      "It would replicate faster inside dormant bacteria than inside active bacteria."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: It would struggle to penetrate the dense extracellular polymeric matrix of a mature biofilm. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF1"
  },
  {
    "id": "VR-INF005",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Chronic prosthetic joint infections are notoriously refractory to systemic antibiotics because bacteria encase themselves within a dense extracellular polymeric matrix—a biofilm—while entering a metabolically dormant \"persister\" state. Because most conventional antibiotics target active cell-wall synthesis or protein translation, dormant persister cells survive lethal drug concentrations intact. Certain lytic bacteriophages, however, encode depolymerase enzymes on their tail spikes that degrade capsular polysaccharides, allowing the phage to bore through the biofilm matrix and infect even metabolically quiescent bacteria. Once inside, the phage hijacks host machinery—or waits until metabolic reactivation—to lyse the cell and release progeny virions locally.",
    "prompt": "Which conclusion about treating prosthetic joint infections follows from the passage?",
    "options": [
      "Combining phage therapy with surgical debridement is already the universal standard of care.",
      "Targeting the physical biofilm barrier is critical to eliminating dormant bacterial reservoirs.",
      "Systemic antibiotics never penetrate any tissue surrounding a prosthetic joint.",
      "All bacteriophages naturally possess depolymerase tail spikes."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Targeting the physical biofilm barrier is critical to eliminating dormant bacterial reservoirs. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF1"
  },
  {
    "id": "VR-INF006",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "When infection-control teams manually audit hand-hygiene compliance by standing visibly in hospital corridors with clipboards, observed compliance rates routinely exceed 85%. Yet when hospitals install automated electronic badge-tracking dispensers that record soap and alcohol-gel usage unobtrusively around the clock, true baseline compliance often drops below 45%. This discrepancy illustrates the Hawthorne effect—the tendency of individuals to modify their behaviour temporarily when aware they are being watched. Relying solely on overt human audits can therefore lull hospital administrators into a false sense of security while leaving patients exposed to preventable nosocomial transmission.",
    "prompt": "What can be inferred about manual clipboard audits of hand hygiene?",
    "options": [
      "They are more expensive to run than automated electronic badge systems.",
      "They accurately reflect staff behaviour during overnight and weekend shifts.",
      "They inflate apparent compliance because staff alter their habits when visibly observed.",
      "They underestimate true compliance because auditors miss fast hand-rubbing events."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: They inflate apparent compliance because staff alter their habits when visibly observed. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF2"
  },
  {
    "id": "VR-INF007",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "When infection-control teams manually audit hand-hygiene compliance by standing visibly in hospital corridors with clipboards, observed compliance rates routinely exceed 85%. Yet when hospitals install automated electronic badge-tracking dispensers that record soap and alcohol-gel usage unobtrusively around the clock, true baseline compliance often drops below 45%. This discrepancy illustrates the Hawthorne effect—the tendency of individuals to modify their behaviour temporarily when aware they are being watched. Relying solely on overt human audits can therefore lull hospital administrators into a false sense of security while leaving patients exposed to preventable nosocomial transmission.",
    "prompt": "Which conclusion is best supported by comparing overt audits with electronic badge tracking?",
    "options": [
      "Hospital staff wash their hands more frequently when nobody is watching them.",
      "Nosocomial infections disappear completely once electronic dispensers are installed.",
      "Electronic dispensers frequently malfunction and fail to record valid handwashes.",
      "Unobserved hand-hygiene compliance is substantially lower than overt observation suggests."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Unobserved hand-hygiene compliance is substantially lower than overt observation suggests. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF2"
  },
  {
    "id": "VR-INF008",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "When infection-control teams manually audit hand-hygiene compliance by standing visibly in hospital corridors with clipboards, observed compliance rates routinely exceed 85%. Yet when hospitals install automated electronic badge-tracking dispensers that record soap and alcohol-gel usage unobtrusively around the clock, true baseline compliance often drops below 45%. This discrepancy illustrates the Hawthorne effect—the tendency of individuals to modify their behaviour temporarily when aware they are being watched. Relying solely on overt human audits can therefore lull hospital administrators into a false sense of security while leaving patients exposed to preventable nosocomial transmission.",
    "prompt": "Why might hospital administrators make flawed policy decisions if they rely only on visible audits?",
    "options": [
      "They will fire clinical staff who score above 85% on overt audits.",
      "They will ban all visitors from entering hospital wards.",
      "They will replace alcohol gel with plain water across all clinical areas.",
      "They may divert infection-control funding elsewhere, believing compliance is already high."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: They may divert infection-control funding elsewhere, believing compliance is already high. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF2"
  },
  {
    "id": "VR-INF009",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "When infection-control teams manually audit hand-hygiene compliance by standing visibly in hospital corridors with clipboards, observed compliance rates routinely exceed 85%. Yet when hospitals install automated electronic badge-tracking dispensers that record soap and alcohol-gel usage unobtrusively around the clock, true baseline compliance often drops below 45%. This discrepancy illustrates the Hawthorne effect—the tendency of individuals to modify their behaviour temporarily when aware they are being watched. Relying solely on overt human audits can therefore lull hospital administrators into a false sense of security while leaving patients exposed to preventable nosocomial transmission.",
    "prompt": "What does the passage imply about electronic badge-tracking dispensers?",
    "options": [
      "They may reduce the observer effect by measuring behaviour without a visible human observer.",
      "They automatically lock ward doors if a clinician forgets to wash their hands.",
      "They violate patient confidentiality by recording bedside conversations.",
      "They raise true compliance above 85% within the first week of installation."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: They may reduce the observer effect by measuring behaviour without a visible human observer. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF2"
  },
  {
    "id": "VR-INF010",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "When infection-control teams manually audit hand-hygiene compliance by standing visibly in hospital corridors with clipboards, observed compliance rates routinely exceed 85%. Yet when hospitals install automated electronic badge-tracking dispensers that record soap and alcohol-gel usage unobtrusively around the clock, true baseline compliance often drops below 45%. This discrepancy illustrates the Hawthorne effect—the tendency of individuals to modify their behaviour temporarily when aware they are being watched. Relying solely on overt human audits can therefore lull hospital administrators into a false sense of security while leaving patients exposed to preventable nosocomial transmission.",
    "prompt": "Which statement is an accurate inference regarding nosocomial transmission?",
    "options": [
      "High audit scores guarantee zero hospital-acquired infections.",
      "Gaps between observed and unobserved hygiene practices sustain ongoing transmission risks.",
      "Only physicians, not nurses, exhibit the Hawthorne effect during audits.",
      "Manual audits should be conducted every 15 minutes to maintain 85% compliance."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Gaps between observed and unobserved hygiene practices sustain ongoing transmission risks. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF2"
  },
  {
    "id": "VR-INF011",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A drug's therapeutic index (TI) represents the ratio between the dose that produces toxicity and the dose required for clinical efficacy. Medications with a wide TI, such as amoxicillin, tolerate substantial variations in plasma concentration without harming the patient. Conversely, narrow therapeutic index (NTI) drugs—including warfarin, lithium, digoxin, and tacrolimus—exhibit steep dose-response curves where minor fluctuations in absorption, hepatic metabolism, or renal clearance can tip a patient from subtherapeutic treatment failure into life-threatening toxicity. Consequently, switching an NTI drug between different generic manufacturers without therapeutic drug monitoring can destabilize previously well-controlled patients.",
    "prompt": "What can be inferred about patients taking amoxicillin compared to those taking lithium?",
    "options": [
      "Amoxicillin has a much steeper dose-response curve than lithium.",
      "Amoxicillin requires weekly blood-level monitoring to prevent fatal toxicity.",
      "Small variations in amoxicillin absorption are far less likely to cause severe toxicity than similar variations in lithium.",
      "Lithium is eliminated exclusively by the lungs rather than the kidneys."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Small variations in amoxicillin absorption are far less likely to cause severe toxicity than similar variations in lithium. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF3"
  },
  {
    "id": "VR-INF012",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A drug's therapeutic index (TI) represents the ratio between the dose that produces toxicity and the dose required for clinical efficacy. Medications with a wide TI, such as amoxicillin, tolerate substantial variations in plasma concentration without harming the patient. Conversely, narrow therapeutic index (NTI) drugs—including warfarin, lithium, digoxin, and tacrolimus—exhibit steep dose-response curves where minor fluctuations in absorption, hepatic metabolism, or renal clearance can tip a patient from subtherapeutic treatment failure into life-threatening toxicity. Consequently, switching an NTI drug between different generic manufacturers without therapeutic drug monitoring can destabilize previously well-controlled patients.",
    "prompt": "Why does the passage warn against unmonitored generic substitution for NTI drugs?",
    "options": [
      "Generic NTI drugs are always less potent than branded originals.",
      "Therapeutic drug monitoring is illegal for generic medications.",
      "Generic manufacturers use toxic fillers in all NTI formulations.",
      "Slight differences in bioavailability between formulations can push plasma levels outside the narrow safe range."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Slight differences in bioavailability between formulations can push plasma levels outside the narrow safe range. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF3"
  },
  {
    "id": "VR-INF013",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A drug's therapeutic index (TI) represents the ratio between the dose that produces toxicity and the dose required for clinical efficacy. Medications with a wide TI, such as amoxicillin, tolerate substantial variations in plasma concentration without harming the patient. Conversely, narrow therapeutic index (NTI) drugs—including warfarin, lithium, digoxin, and tacrolimus—exhibit steep dose-response curves where minor fluctuations in absorption, hepatic metabolism, or renal clearance can tip a patient from subtherapeutic treatment failure into life-threatening toxicity. Consequently, switching an NTI drug between different generic manufacturers without therapeutic drug monitoring can destabilize previously well-controlled patients.",
    "prompt": "Which inference about a patient with declining kidney function taking digoxin is supported?",
    "options": [
      "They will automatically require double their usual digoxin dose.",
      "Digoxin's wide therapeutic index protects them from accumulation.",
      "Their plasma digoxin concentration will fall into the subtherapeutic zone.",
      "Reduced clearance may make concentrations less predictable and increase accumulation risk."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Reduced clearance may make concentrations less predictable and increase accumulation risk. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF3"
  },
  {
    "id": "VR-INF014",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A drug's therapeutic index (TI) represents the ratio between the dose that produces toxicity and the dose required for clinical efficacy. Medications with a wide TI, such as amoxicillin, tolerate substantial variations in plasma concentration without harming the patient. Conversely, narrow therapeutic index (NTI) drugs—including warfarin, lithium, digoxin, and tacrolimus—exhibit steep dose-response curves where minor fluctuations in absorption, hepatic metabolism, or renal clearance can tip a patient from subtherapeutic treatment failure into life-threatening toxicity. Consequently, switching an NTI drug between different generic manufacturers without therapeutic drug monitoring can destabilize previously well-controlled patients.",
    "prompt": "What characterizes a medication with a \"steep dose-response curve\"?",
    "options": [
      "Large increases in dose produce almost no change in clinical effect.",
      "Small changes in drug concentration trigger large shifts in therapeutic or toxic effects.",
      "The drug takes several months to reach steady-state levels in the blood.",
      "Toxicity occurs only when the dose exceeds 100 times the therapeutic level."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Small changes in drug concentration trigger large shifts in therapeutic or toxic effects. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF3"
  },
  {
    "id": "VR-INF015",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A drug's therapeutic index (TI) represents the ratio between the dose that produces toxicity and the dose required for clinical efficacy. Medications with a wide TI, such as amoxicillin, tolerate substantial variations in plasma concentration without harming the patient. Conversely, narrow therapeutic index (NTI) drugs—including warfarin, lithium, digoxin, and tacrolimus—exhibit steep dose-response curves where minor fluctuations in absorption, hepatic metabolism, or renal clearance can tip a patient from subtherapeutic treatment failure into life-threatening toxicity. Consequently, switching an NTI drug between different generic manufacturers without therapeutic drug monitoring can destabilize previously well-controlled patients.",
    "prompt": "Based on the passage, what is the primary clinical goal of therapeutic drug monitoring for tacrolimus?",
    "options": [
      "To ensure patients never receive generic immunosuppressive drugs.",
      "To keep plasma drug concentrations within the narrow window between rejection and toxicity.",
      "To convert tacrolimus into a wide therapeutic index medication.",
      "To eliminate the need for liver or kidney function blood tests."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: To keep plasma drug concentrations within the narrow window between rejection and toxicity. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF3"
  },
  {
    "id": "VR-INF016",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During intrauterine life, the foetus relies on fetal haemoglobin (HbF, α₂γ₂), which possesses a higher affinity for oxygen than adult haemoglobin (HbA, α₂β₂) because γ-globin chains bind 2,3-bisphosphoglycerate (2,3-BPG) less avidly. This oxygen-affinity gradient enables efficient oxygen transfer across the placenta from maternal blood to fetal circulation. Shortly after birth, the transcription factor BCL11A represses γ-globin gene expression and activates β-globin synthesis, completing the switch from HbF to HbA by roughly six months of age. In patients with β-thalassaemia or sickle cell disease—disorders caused by defective β-globin—rare individuals who retain elevated HbF into adulthood experience markedly milder clinical disease.",
    "prompt": "What can be inferred about why HbF binds oxygen more tightly than HbA?",
    "options": [
      "β-globin chains actively repel oxygen molecules in the placenta.",
      "HbF contains four iron atoms per haem group instead of two.",
      "Weaker interaction with 2,3-BPG stabilizes HbF in its high-oxygen-affinity state.",
      "Maternal blood contains zero 2,3-BPG during pregnancy."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Weaker interaction with 2,3-BPG stabilizes HbF in its high-oxygen-affinity state. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF4"
  },
  {
    "id": "VR-INF017",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During intrauterine life, the foetus relies on fetal haemoglobin (HbF, α₂γ₂), which possesses a higher affinity for oxygen than adult haemoglobin (HbA, α₂β₂) because γ-globin chains bind 2,3-bisphosphoglycerate (2,3-BPG) less avidly. This oxygen-affinity gradient enables efficient oxygen transfer across the placenta from maternal blood to fetal circulation. Shortly after birth, the transcription factor BCL11A represses γ-globin gene expression and activates β-globin synthesis, completing the switch from HbF to HbA by roughly six months of age. In patients with β-thalassaemia or sickle cell disease—disorders caused by defective β-globin—rare individuals who retain elevated HbF into adulthood experience markedly milder clinical disease.",
    "prompt": "Why do infants with sickle cell disease rarely display severe vaso-occlusive crises in the first two months of life?",
    "options": [
      "Maternal antibodies destroy all sickled red blood cells during breastfeeding.",
      "Neonatal red blood cells lack haemoglobin entirely until weaning.",
      "Sickle cell mutations do not exist until a child reaches six months of age.",
      "High residual levels of protective HbF are still present before BCL11A completes the globin switch."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: High residual levels of protective HbF are still present before BCL11A completes the globin switch. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF4"
  },
  {
    "id": "VR-INF018",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During intrauterine life, the foetus relies on fetal haemoglobin (HbF, α₂γ₂), which possesses a higher affinity for oxygen than adult haemoglobin (HbA, α₂β₂) because γ-globin chains bind 2,3-bisphosphoglycerate (2,3-BPG) less avidly. This oxygen-affinity gradient enables efficient oxygen transfer across the placenta from maternal blood to fetal circulation. Shortly after birth, the transcription factor BCL11A represses γ-globin gene expression and activates β-globin synthesis, completing the switch from HbF to HbA by roughly six months of age. In patients with β-thalassaemia or sickle cell disease—disorders caused by defective β-globin—rare individuals who retain elevated HbF into adulthood experience markedly milder clinical disease.",
    "prompt": "What would be the expected biological consequence of inhibiting BCL11A in an adult with β-thalassaemia?",
    "options": [
      "Reactivation of γ-globin synthesis and increased HbF levels, alleviating disease severity.",
      "Immediate conversion of HbF into defective β-globin chains.",
      "A sharp drop in oxygen affinity across all circulating erythrocytes.",
      "Complete cessation of all red blood cell production in the bone marrow."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Reactivation of γ-globin synthesis and increased HbF levels, alleviating disease severity. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF4"
  },
  {
    "id": "VR-INF019",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During intrauterine life, the foetus relies on fetal haemoglobin (HbF, α₂γ₂), which possesses a higher affinity for oxygen than adult haemoglobin (HbA, α₂β₂) because γ-globin chains bind 2,3-bisphosphoglycerate (2,3-BPG) less avidly. This oxygen-affinity gradient enables efficient oxygen transfer across the placenta from maternal blood to fetal circulation. Shortly after birth, the transcription factor BCL11A represses γ-globin gene expression and activates β-globin synthesis, completing the switch from HbF to HbA by roughly six months of age. In patients with β-thalassaemia or sickle cell disease—disorders caused by defective β-globin—rare individuals who retain elevated HbF into adulthood experience markedly milder clinical disease.",
    "prompt": "Which inference about placental oxygen transport follows from the passage?",
    "options": [
      "If maternal and fetal haemoglobin had identical oxygen affinities, oxygen transfer across the placenta would be less efficient.",
      "Oxygen flows from fetal blood into maternal blood due to 2,3-BPG gradients.",
      "HbA binds oxygen more strongly than HbF at low partial pressures.",
      "The placenta synthesizes BCL11A to block fetal oxygen uptake."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: If maternal and fetal haemoglobin had identical oxygen affinities, oxygen transfer across the placenta would be less efficient. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF4"
  },
  {
    "id": "VR-INF020",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During intrauterine life, the foetus relies on fetal haemoglobin (HbF, α₂γ₂), which possesses a higher affinity for oxygen than adult haemoglobin (HbA, α₂β₂) because γ-globin chains bind 2,3-bisphosphoglycerate (2,3-BPG) less avidly. This oxygen-affinity gradient enables efficient oxygen transfer across the placenta from maternal blood to fetal circulation. Shortly after birth, the transcription factor BCL11A represses γ-globin gene expression and activates β-globin synthesis, completing the switch from HbF to HbA by roughly six months of age. In patients with β-thalassaemia or sickle cell disease—disorders caused by defective β-globin—rare individuals who retain elevated HbF into adulthood experience markedly milder clinical disease.",
    "prompt": "Why does HbF protect patients who carry mutated β-globin genes?",
    "options": [
      "HbF uses γ-globin chains rather than β-globin chains, bypassing the genetic defect.",
      "HbF repairs point mutations inside the β-globin gene sequence.",
      "HbF eliminates the need for oxygen transport in peripheral tissues.",
      "HbF permanently destroys BCL11A proteins in adult erythroblasts."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: HbF uses γ-globin chains rather than β-globin chains, bypassing the genetic defect. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF4"
  },
  {
    "id": "VR-INF021",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During World War II, statistician Abraham Wald examined returning bombers riddled with bullet holes concentrated along the fuselage and wingtips, while the engines had remarkably few hits. Whereas military engineers initially proposed reinforcing the heavily damaged fuselage, Wald realized they were looking only at planes that survived; bombers hit in the engines never made it back. In modern trauma epidemiology, the same survivorship bias distorts retrospective hospital registries: patients who die at the scene of a collision never enter emergency department databases, making certain high-velocity injury patterns appear falsely benign if pre-hospital fatalities are omitted.",
    "prompt": "What was the core flaw in the military engineers' initial recommendation?",
    "options": [
      "They included enemy fighter planes in their damage calculations.",
      "They miscounted the number of bullet holes on the wingtips.",
      "They ignored the unobserved sample of aircraft that crashed due to engine hits.",
      "They assumed bomber engines were already completely bulletproof."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: They ignored the unobserved sample of aircraft that crashed due to engine hits. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF5"
  },
  {
    "id": "VR-INF022",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During World War II, statistician Abraham Wald examined returning bombers riddled with bullet holes concentrated along the fuselage and wingtips, while the engines had remarkably few hits. Whereas military engineers initially proposed reinforcing the heavily damaged fuselage, Wald realized they were looking only at planes that survived; bombers hit in the engines never made it back. In modern trauma epidemiology, the same survivorship bias distorts retrospective hospital registries: patients who die at the scene of a collision never enter emergency department databases, making certain high-velocity injury patterns appear falsely benign if pre-hospital fatalities are omitted.",
    "prompt": "How does Wald's insight apply to modern hospital trauma registries?",
    "options": [
      "Trauma surgeons should reinforce ambulance engines before transporting patients.",
      "Patients with severe head injuries always survive long enough to reach the emergency department.",
      "Hospital registries overestimate fatality rates because minor injuries are never recorded.",
      "Excluding on-scene fatalities skews hospital data toward injuries compatible with surviving transport."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Excluding on-scene fatalities skews hospital data toward injuries compatible with surviving transport. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF5"
  },
  {
    "id": "VR-INF023",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During World War II, statistician Abraham Wald examined returning bombers riddled with bullet holes concentrated along the fuselage and wingtips, while the engines had remarkably few hits. Whereas military engineers initially proposed reinforcing the heavily damaged fuselage, Wald realized they were looking only at planes that survived; bombers hit in the engines never made it back. In modern trauma epidemiology, the same survivorship bias distorts retrospective hospital registries: patients who die at the scene of a collision never enter emergency department databases, making certain high-velocity injury patterns appear falsely benign if pre-hospital fatalities are omitted.",
    "prompt": "Suppose a hospital trauma database shows 95% survival for aortic transection among admitted patients. Based on the passage, what is the most likely explanation?",
    "options": [
      "The admitted sample may exclude cases that did not survive transport.",
      "Emergency department triage nurses misclassify sprained ankles as aortic transections.",
      "Ambulance paramedics perform full aortic replacement surgery at the roadside.",
      "Aortic transection is a minor injury that rarely causes fatal bleeding."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: The admitted sample may exclude cases that did not survive transport. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF5"
  },
  {
    "id": "VR-INF024",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During World War II, statistician Abraham Wald examined returning bombers riddled with bullet holes concentrated along the fuselage and wingtips, while the engines had remarkably few hits. Whereas military engineers initially proposed reinforcing the heavily damaged fuselage, Wald realized they were looking only at planes that survived; bombers hit in the engines never made it back. In modern trauma epidemiology, the same survivorship bias distorts retrospective hospital registries: patients who die at the scene of a collision never enter emergency department databases, making certain high-velocity injury patterns appear falsely benign if pre-hospital fatalities are omitted.",
    "prompt": "What methodological step is implied to eliminate survivorship bias in trauma research?",
    "options": [
      "Analyze only patients who survive at least 30 days after hospital discharge.",
      "Integrate pre-hospital coroner and ambulance scene deaths with inpatient hospital records.",
      "Exclude all high-velocity motor vehicle collisions from epidemiological studies.",
      "Focus exclusively on injuries that occur inside hospital corridors."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Integrate pre-hospital coroner and ambulance scene deaths with inpatient hospital records. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF5"
  },
  {
    "id": "VR-INF025",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During World War II, statistician Abraham Wald examined returning bombers riddled with bullet holes concentrated along the fuselage and wingtips, while the engines had remarkably few hits. Whereas military engineers initially proposed reinforcing the heavily damaged fuselage, Wald realized they were looking only at planes that survived; bombers hit in the engines never made it back. In modern trauma epidemiology, the same survivorship bias distorts retrospective hospital registries: patients who die at the scene of a collision never enter emergency department databases, making certain high-velocity injury patterns appear falsely benign if pre-hospital fatalities are omitted.",
    "prompt": "Which statement best summarizes the principle illustrated by Wald's analysis?",
    "options": [
      "Visible data from survivors often conceal fatal vulnerabilities present in non-survivors.",
      "Statistical anomalies in wartime aviation do not apply to clinical medicine.",
      "Heavily damaged systems are always more resilient than undamaged ones.",
      "Pre-hospital mortality has no impact on public health policy."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Visible data from survivors often conceal fatal vulnerabilities present in non-survivors. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF5"
  },
  {
    "id": "VR-INF026",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "In a fictional industrial process, material entering by route A must first pass through a filter that removes most of the active component. Route B bypasses the filter and reaches the destination directly. If the filter operates less efficiently, more active material reaches the destination. Recovery fraction means the fraction of the initial material that reaches the destination.",
    "prompt": "Why is route B more efficient?",
    "options": [
      "Route A never reaches the destination.",
      "The filter adds more active material.",
      "Route B avoids initial filtering losses.",
      "Route B always doubles input mass."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Route B avoids initial filtering losses. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF6"
  },
  {
    "id": "VR-INF027",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "In a fictional industrial process, material entering by route A must first pass through a filter that removes most of the active component. Route B bypasses the filter and reaches the destination directly. If the filter operates less efficiently, more active material reaches the destination. Recovery fraction means the fraction of the initial material that reaches the destination.",
    "prompt": "What follows if the filter removes less material?",
    "options": [
      "Route A becomes impossible.",
      "Recovery fraction must be zero.",
      "More active material can reach the destination.",
      "All material disappears."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: More active material can reach the destination. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF6"
  },
  {
    "id": "VR-INF028",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "In a fictional industrial process, material entering by route A must first pass through a filter that removes most of the active component. Route B bypasses the filter and reaches the destination directly. If the filter operates less efficiently, more active material reaches the destination. Recovery fraction means the fraction of the initial material that reaches the destination.",
    "prompt": "Which alternative route has the same advantage?",
    "options": [
      "A direct bypass route.",
      "A route ending before the destination.",
      "A route with an extra filter.",
      "A route through the same filter twice."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: A direct bypass route. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF6"
  },
  {
    "id": "VR-INF029",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "In a fictional industrial process, material entering by route A must first pass through a filter that removes most of the active component. Route B bypasses the filter and reaches the destination directly. If the filter operates less efficiently, more active material reaches the destination. Recovery fraction means the fraction of the initial material that reaches the destination.",
    "prompt": "A recovery fraction below 10% means what?",
    "options": [
      "Less than 10% of the input reaches the destination in active form.",
      "More than 90% of inputs are defective.",
      "Exactly 10% enters the filter.",
      "The process takes 10 hours."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Less than 10% of the input reaches the destination in active form. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF6"
  },
  {
    "id": "VR-INF030",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "In a fictional industrial process, material entering by route A must first pass through a filter that removes most of the active component. Route B bypasses the filter and reaches the destination directly. If the filter operates less efficiently, more active material reaches the destination. Recovery fraction means the fraction of the initial material that reaches the destination.",
    "prompt": "Why could route B be faster?",
    "options": [
      "It avoids an intermediate processing stage.",
      "It requires all material to be filtered twice.",
      "It never transmits material.",
      "It operates only on weekends."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: It avoids an intermediate processing stage. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF6"
  },
  {
    "id": "VR-INF031",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Identical statistical outcomes can elicit sharply divergent treatment choices depending on whether risks are framed as survival gains or mortality losses—a cognitive phenomenon termed the \"framing effect.\" In a classic experiment, patients and physicians presented with hypothetical lung cancer treatments overwhelmingly preferred surgery over radiation when told surgery had a \"90% one-month survival rate,\" yet support for surgery dropped sharply when the exact same outcome was described as a \"10% one-month mortality rate.\" Because numerical framing subtly steers patient preferences, clinical decision aids increasingly present both positive and negative frames alongside visual icon arrays to support autonomous informed consent.",
    "prompt": "What can be inferred about how patients evaluate medical statistics?",
    "options": [
      "Radiation therapy has a higher long-term cure rate than lung cancer surgery.",
      "Patients perform exact Bayesian calculations regardless of how numbers are phrased.",
      "Emotional reactions to words like \"mortality\" versus \"survival\" alter choices even when the underlying math is identical.",
      "Physicians are completely immune to framing effects due to their statistical training."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Emotional reactions to words like \"mortality\" versus \"survival\" alter choices even when the underlying math is identical. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF7"
  },
  {
    "id": "VR-INF032",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Identical statistical outcomes can elicit sharply divergent treatment choices depending on whether risks are framed as survival gains or mortality losses—a cognitive phenomenon termed the \"framing effect.\" In a classic experiment, patients and physicians presented with hypothetical lung cancer treatments overwhelmingly preferred surgery over radiation when told surgery had a \"90% one-month survival rate,\" yet support for surgery dropped sharply when the exact same outcome was described as a \"10% one-month mortality rate.\" Because numerical framing subtly steers patient preferences, clinical decision aids increasingly present both positive and negative frames alongside visual icon arrays to support autonomous informed consent.",
    "prompt": "How can a clinician unintentionally manipulate a patient's decision during consent discussions?",
    "options": [
      "By using visual icon arrays showing 100 shaded figures.",
      "By giving the patient 48 hours to discuss options with family members.",
      "By presenting both survival percentages and mortality percentages side by side.",
      "By framing their preferred treatment in terms of survival gains while describing alternatives in terms of mortality risk."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: By framing their preferred treatment in terms of survival gains while describing alternatives in terms of mortality risk. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF7"
  },
  {
    "id": "VR-INF033",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Identical statistical outcomes can elicit sharply divergent treatment choices depending on whether risks are framed as survival gains or mortality losses—a cognitive phenomenon termed the \"framing effect.\" In a classic experiment, patients and physicians presented with hypothetical lung cancer treatments overwhelmingly preferred surgery over radiation when told surgery had a \"90% one-month survival rate,\" yet support for surgery dropped sharply when the exact same outcome was described as a \"10% one-month mortality rate.\" Because numerical framing subtly steers patient preferences, clinical decision aids increasingly present both positive and negative frames alongside visual icon arrays to support autonomous informed consent.",
    "prompt": "Why do modern clinical decision aids include visual icon arrays?",
    "options": [
      "To make proportions transparent and counterbalance the psychological distortion of single-frame wording.",
      "To replace verbal discussions between doctors and patients entirely.",
      "To prove that surgery is always superior to radiation therapy.",
      "To distract anxious patients from reading consent forms."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: To make proportions transparent and counterbalance the psychological distortion of single-frame wording. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF7"
  },
  {
    "id": "VR-INF034",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Identical statistical outcomes can elicit sharply divergent treatment choices depending on whether risks are framed as survival gains or mortality losses—a cognitive phenomenon termed the \"framing effect.\" In a classic experiment, patients and physicians presented with hypothetical lung cancer treatments overwhelmingly preferred surgery over radiation when told surgery had a \"90% one-month survival rate,\" yet support for surgery dropped sharply when the exact same outcome was described as a \"10% one-month mortality rate.\" Because numerical framing subtly steers patient preferences, clinical decision aids increasingly present both positive and negative frames alongside visual icon arrays to support autonomous informed consent.",
    "prompt": "Which statement best reflects the ethical implication of the framing effect?",
    "options": [
      "Doctors should withhold mortality statistics so patients remain optimistic.",
      "Balanced, dual-frame communication is essential to uphold genuine patient autonomy.",
      "Informed consent is impossible whenever numerical probabilities are discussed.",
      "Patients should never be informed of one-month surgical risks."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Balanced, dual-frame communication is essential to uphold genuine patient autonomy. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF7"
  },
  {
    "id": "VR-INF035",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Identical statistical outcomes can elicit sharply divergent treatment choices depending on whether risks are framed as survival gains or mortality losses—a cognitive phenomenon termed the \"framing effect.\" In a classic experiment, patients and physicians presented with hypothetical lung cancer treatments overwhelmingly preferred surgery over radiation when told surgery had a \"90% one-month survival rate,\" yet support for surgery dropped sharply when the exact same outcome was described as a \"10% one-month mortality rate.\" Because numerical framing subtly steers patient preferences, clinical decision aids increasingly present both positive and negative frames alongside visual icon arrays to support autonomous informed consent.",
    "prompt": "Which wording uses a positive survival frame?",
    "options": [
      "\"This drug leaves you with a 2% chance of dying.\"",
      "\"This drug cuts your risk of death by 50% and gives you a 98% survival rate.\"",
      "\"Two out of every hundred treated patients will still die.\"",
      "\"There is a 1 in 50 mortality rate despite taking this medication.\""
    ],
    "answer": 1,
    "explanation": "Best-supported inference: \"This drug cuts your risk of death by 50% and gives you a 98% survival rate.\" The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF7"
  },
  {
    "id": "VR-INF036",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The human colon hosts a dense, diverse anaerobic microbiome that provides \"colonization resistance,\" outcompeting opportunistic pathogens for nutrients and mucosal attachment sites. When a patient receives broad-spectrum antibiotics such as clindamycin or third-generation cephalosporins, commensal anaerobes are wiped out, disrupting bile-acid metabolism. Normally, commensal bacteria convert primary bile acids into secondary bile acids that inhibit Clostridioides difficile vegetative growth. Without these protective microbes, dormant C. difficile spores germinate unchecked, secreting enterotoxins A and B that cause severe pseudomembranous colitis. Faecal microbiota transplantation (FMT) cures over 85% of recurrent cases by restoring microbial diversity.",
    "prompt": "What can be inferred about why C. difficile rarely causes disease in healthy adults with intact gut flora?",
    "options": [
      "Broad-spectrum antibiotics are naturally produced by human intestinal cells.",
      "Healthy colons contain zero C. difficile spores at any time.",
      "Commensal anaerobes maintain secondary bile acids and compete for ecological niches, keeping spores dormant.",
      "Stomach acid permanently sterilizes all swallowed C. difficile spores."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Commensal anaerobes maintain secondary bile acids and compete for ecological niches, keeping spores dormant. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF8"
  },
  {
    "id": "VR-INF037",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The human colon hosts a dense, diverse anaerobic microbiome that provides \"colonization resistance,\" outcompeting opportunistic pathogens for nutrients and mucosal attachment sites. When a patient receives broad-spectrum antibiotics such as clindamycin or third-generation cephalosporins, commensal anaerobes are wiped out, disrupting bile-acid metabolism. Normally, commensal bacteria convert primary bile acids into secondary bile acids that inhibit Clostridioides difficile vegetative growth. Without these protective microbes, dormant C. difficile spores germinate unchecked, secreting enterotoxins A and B that cause severe pseudomembranous colitis. Faecal microbiota transplantation (FMT) cures over 85% of recurrent cases by restoring microbial diversity.",
    "prompt": "Why do narrow-spectrum antibiotics carry a lower risk of C. difficile colitis than clindamycin?",
    "options": [
      "Clindamycin stimulates C. difficile to produce secondary bile acids.",
      "Narrow-spectrum antibiotics are never absorbed from the gastrointestinal tract.",
      "Narrow-spectrum agents directly destroy C. difficile spores in the colon.",
      "Narrow-spectrum agents spare a larger proportion of protective commensal anaerobes."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Narrow-spectrum agents spare a larger proportion of protective commensal anaerobes. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF8"
  },
  {
    "id": "VR-INF038",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The human colon hosts a dense, diverse anaerobic microbiome that provides \"colonization resistance,\" outcompeting opportunistic pathogens for nutrients and mucosal attachment sites. When a patient receives broad-spectrum antibiotics such as clindamycin or third-generation cephalosporins, commensal anaerobes are wiped out, disrupting bile-acid metabolism. Normally, commensal bacteria convert primary bile acids into secondary bile acids that inhibit Clostridioides difficile vegetative growth. Without these protective microbes, dormant C. difficile spores germinate unchecked, secreting enterotoxins A and B that cause severe pseudomembranous colitis. Faecal microbiota transplantation (FMT) cures over 85% of recurrent cases by restoring microbial diversity.",
    "prompt": "What is the key biochemical trigger allowing C. difficile spores to germinate after antibiotic exposure?",
    "options": [
      "Loss of commensal bacteria that normally convert primary bile acids into growth-inhibiting secondary bile acids.",
      "Complete absence of primary bile acids in the small intestine.",
      "Direct activation of enterotoxins A and B by cephalosporin molecules.",
      "A surge in secondary bile acids produced by clindamycin."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Loss of commensal bacteria that normally convert primary bile acids into growth-inhibiting secondary bile acids. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF8"
  },
  {
    "id": "VR-INF039",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The human colon hosts a dense, diverse anaerobic microbiome that provides \"colonization resistance,\" outcompeting opportunistic pathogens for nutrients and mucosal attachment sites. When a patient receives broad-spectrum antibiotics such as clindamycin or third-generation cephalosporins, commensal anaerobes are wiped out, disrupting bile-acid metabolism. Normally, commensal bacteria convert primary bile acids into secondary bile acids that inhibit Clostridioides difficile vegetative growth. Without these protective microbes, dormant C. difficile spores germinate unchecked, secreting enterotoxins A and B that cause severe pseudomembranous colitis. Faecal microbiota transplantation (FMT) cures over 85% of recurrent cases by restoring microbial diversity.",
    "prompt": "Why might restoring the microbiome help in recurrent cases?",
    "options": [
      "FMT sterilizes the colon completely so no bacteria can ever grow again.",
      "FMT rebuilds the native anaerobic ecosystem and colonization resistance rather than further depleting it.",
      "FMT contains high concentrations of synthetic broad-spectrum cephalosporins.",
      "FMT neutralizes enterotoxins A and B by raising gastric pH."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: FMT rebuilds the native anaerobic ecosystem and colonization resistance rather than further depleting it. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF8"
  },
  {
    "id": "VR-INF040",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The human colon hosts a dense, diverse anaerobic microbiome that provides \"colonization resistance,\" outcompeting opportunistic pathogens for nutrients and mucosal attachment sites. When a patient receives broad-spectrum antibiotics such as clindamycin or third-generation cephalosporins, commensal anaerobes are wiped out, disrupting bile-acid metabolism. Normally, commensal bacteria convert primary bile acids into secondary bile acids that inhibit Clostridioides difficile vegetative growth. Without these protective microbes, dormant C. difficile spores germinate unchecked, secreting enterotoxins A and B that cause severe pseudomembranous colitis. Faecal microbiota transplantation (FMT) cures over 85% of recurrent cases by restoring microbial diversity.",
    "prompt": "Which patient is at highest risk of developing C. difficile colitis based on the passage?",
    "options": [
      "A healthy marathon runner taking daily probiotic yogurt.",
      "A hospitalized elderly patient completing a 10-day course of broad-spectrum cephalosporins.",
      "A patient receiving topical antifungal cream for athlete's foot.",
      "A donor undergoing screening for faecal microbiota transplantation."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: A hospitalized elderly patient completing a 10-day course of broad-spectrum cephalosporins. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF8"
  },
  {
    "id": "VR-INF041",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Diagnostic reasoning has traditionally been guided by Ockham's razor—the principle of parsimony stating that when a patient presents with multiple symptoms, a single unifying diagnosis is more likely than several unrelated conditions. For example, fatigue, weight gain, cold intolerance, and bradycardia in a 35-year-old are far more likely to reflect primary hypothyroidism than four separate organ pathologies. However, modern geriatric medicine increasingly invokes Hickam's dictum: \"A patient can have as many diseases as they damn well please.\" Because multimorbidity rises sharply with age, forcing complex symptoms in an 85-year-old into a single diagnosis risks missing coexisting treatable illnesses.",
    "prompt": "When is Ockham's razor most reliable as a diagnostic heuristic?",
    "options": [
      "In patients with confirmed multi-organ metastatic cancer.",
      "In frail elderly patients taking twelve daily medications.",
      "In younger patients with few comorbidities presenting with a classic constellation of linked symptoms.",
      "Whenever a patient presents with two completely unrelated traumatic injuries."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: In younger patients with few comorbidities presenting with a classic constellation of linked symptoms. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF9"
  },
  {
    "id": "VR-INF042",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Diagnostic reasoning has traditionally been guided by Ockham's razor—the principle of parsimony stating that when a patient presents with multiple symptoms, a single unifying diagnosis is more likely than several unrelated conditions. For example, fatigue, weight gain, cold intolerance, and bradycardia in a 35-year-old are far more likely to reflect primary hypothyroidism than four separate organ pathologies. However, modern geriatric medicine increasingly invokes Hickam's dictum: \"A patient can have as many diseases as they damn well please.\" Because multimorbidity rises sharply with age, forcing complex symptoms in an 85-year-old into a single diagnosis risks missing coexisting treatable illnesses.",
    "prompt": "Why does Hickam's dictum gain importance in geriatric medicine?",
    "options": [
      "Ockham's razor is legally prohibited in hospital geriatric wards.",
      "Diagnostic tests are completely inaccurate in patients over age 80.",
      "Older adults rarely develop common chronic diseases like hypothyroidism.",
      "Elderly patients frequently accumulate multiple simultaneous conditions whose symptoms overlap."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Elderly patients frequently accumulate multiple simultaneous conditions whose symptoms overlap. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF9"
  },
  {
    "id": "VR-INF043",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Diagnostic reasoning has traditionally been guided by Ockham's razor—the principle of parsimony stating that when a patient presents with multiple symptoms, a single unifying diagnosis is more likely than several unrelated conditions. For example, fatigue, weight gain, cold intolerance, and bradycardia in a 35-year-old are far more likely to reflect primary hypothyroidism than four separate organ pathologies. However, modern geriatric medicine increasingly invokes Hickam's dictum: \"A patient can have as many diseases as they damn well please.\" Because multimorbidity rises sharply with age, forcing complex symptoms in an 85-year-old into a single diagnosis risks missing coexisting treatable illnesses.",
    "prompt": "What diagnostic error occurs if a clinician applies Ockham's razor too rigidly to an 85-year-old patient?",
    "options": [
      "Attributing all symptoms to one known condition while overlooking a second, independent pathology.",
      "Prescribing antibiotics for every viral upper respiratory infection.",
      "Ignoring all laboratory blood test results in favour of physical examination.",
      "Over-testing the patient for dozens of ultra-rare genetic syndromes."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Attributing all symptoms to one known condition while overlooking a second, independent pathology. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF9"
  },
  {
    "id": "VR-INF044",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Diagnostic reasoning has traditionally been guided by Ockham's razor—the principle of parsimony stating that when a patient presents with multiple symptoms, a single unifying diagnosis is more likely than several unrelated conditions. For example, fatigue, weight gain, cold intolerance, and bradycardia in a 35-year-old are far more likely to reflect primary hypothyroidism than four separate organ pathologies. However, modern geriatric medicine increasingly invokes Hickam's dictum: \"A patient can have as many diseases as they damn well please.\" Because multimorbidity rises sharply with age, forcing complex symptoms in an 85-year-old into a single diagnosis risks missing coexisting treatable illnesses.",
    "prompt": "Which scenario best illustrates Hickam's dictum in clinical practice?",
    "options": [
      "Diagnosing systemic lupus erythematosus to explain joint pain, facial rash, and nephritis in a 24-year-old.",
      "Discovering that an 82-year-old's shortness of breath is caused simultaneously by heart failure, COPD, and iron-deficiency anaemia.",
      "Concluding that a patient's fever and cough are both caused by influenza.",
      "Using a single antibiotic to treat a polymicrobial wound infection."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Discovering that an 82-year-old's shortness of breath is caused simultaneously by heart failure, COPD, and iron-deficiency anaemia. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF9"
  },
  {
    "id": "VR-INF045",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Diagnostic reasoning has traditionally been guided by Ockham's razor—the principle of parsimony stating that when a patient presents with multiple symptoms, a single unifying diagnosis is more likely than several unrelated conditions. For example, fatigue, weight gain, cold intolerance, and bradycardia in a 35-year-old are far more likely to reflect primary hypothyroidism than four separate organ pathologies. However, modern geriatric medicine increasingly invokes Hickam's dictum: \"A patient can have as many diseases as they damn well please.\" Because multimorbidity rises sharply with age, forcing complex symptoms in an 85-year-old into a single diagnosis risks missing coexisting treatable illnesses.",
    "prompt": "What is the overarching lesson for clinicians comparing these two principles?",
    "options": [
      "Hickam's dictum has completely replaced Ockham's razor across all age groups.",
      "Diagnostic parsimony is a useful starting point, but clinicians must remain alert to multimorbidity in older or complex patients.",
      "Single unifying diagnoses never occur in patients over the age of 65.",
      "Multiple simultaneous diseases are always rarer than a single rare syndrome."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Diagnostic parsimony is a useful starting point, but clinicians must remain alert to multimorbidity in older or complex patients. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF9"
  },
  {
    "id": "VR-INF046",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Working memory—the cognitive system responsible for temporarily holding and manipulating information during reasoning—has a severely limited capacity of roughly four to seven discrete chunks of information at any moment. During high-stress hospital shift handovers, clinicians frequently bombard incoming colleagues with unstructured, verbose narratives mixing irrelevant social trivia with critical unstable vital signs. Under such extraneous cognitive load, working memory saturates, causing vital action items (such as pending potassium results or sepsis blood cultures) to be dropped. Standardized structured communication tools like SBAR (Situation, Background, Assessment, Recommendation) reduce extraneous load by organizing data into predictable schemas.",
    "prompt": "What can be inferred about why unstructured shift handovers lead to medical errors?",
    "options": [
      "Hospital shifts are too short for clinicians to remember patient names.",
      "Incoming clinicians deliberately ignore verbal reports from outgoing staff.",
      "Excessive, disorganized details exceed working memory limits, displacing critical clinical tasks.",
      "Working memory can store unlimited facts as long as clinicians take handwritten notes."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Excessive, disorganized details exceed working memory limits, displacing critical clinical tasks. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF10"
  },
  {
    "id": "VR-INF047",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Working memory—the cognitive system responsible for temporarily holding and manipulating information during reasoning—has a severely limited capacity of roughly four to seven discrete chunks of information at any moment. During high-stress hospital shift handovers, clinicians frequently bombard incoming colleagues with unstructured, verbose narratives mixing irrelevant social trivia with critical unstable vital signs. Under such extraneous cognitive load, working memory saturates, causing vital action items (such as pending potassium results or sepsis blood cultures) to be dropped. Standardized structured communication tools like SBAR (Situation, Background, Assessment, Recommendation) reduce extraneous load by organizing data into predictable schemas.",
    "prompt": "How does the SBAR framework improve patient safety according to Cognitive Load Theory?",
    "options": [
      "It increases the total volume of background trivia shared per patient.",
      "It trains clinicians to memorize 50 distinct chunks of data simultaneously.",
      "It eliminates the need for clinicians to communicate during shift changes.",
      "It groups information into standardized categories, freeing cognitive capacity for clinical decision-making."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: It groups information into standardized categories, freeing cognitive capacity for clinical decision-making. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF10"
  },
  {
    "id": "VR-INF048",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Working memory—the cognitive system responsible for temporarily holding and manipulating information during reasoning—has a severely limited capacity of roughly four to seven discrete chunks of information at any moment. During high-stress hospital shift handovers, clinicians frequently bombard incoming colleagues with unstructured, verbose narratives mixing irrelevant social trivia with critical unstable vital signs. Under such extraneous cognitive load, working memory saturates, causing vital action items (such as pending potassium results or sepsis blood cultures) to be dropped. Standardized structured communication tools like SBAR (Situation, Background, Assessment, Recommendation) reduce extraneous load by organizing data into predictable schemas.",
    "prompt": "Which handover practice would increase \"extraneous cognitive load\"?",
    "options": [
      "Rambling through chronological admission details without highlighting abnormal lab values or pending actions.",
      "Using a printed SBAR checklist during ward rounds.",
      "Summarizing unstable patients before stable ones.",
      "Stating the patient's acute diagnosis and urgent airway risk first."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Rambling through chronological admission details without highlighting abnormal lab values or pending actions. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF10"
  },
  {
    "id": "VR-INF049",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Working memory—the cognitive system responsible for temporarily holding and manipulating information during reasoning—has a severely limited capacity of roughly four to seven discrete chunks of information at any moment. During high-stress hospital shift handovers, clinicians frequently bombard incoming colleagues with unstructured, verbose narratives mixing irrelevant social trivia with critical unstable vital signs. Under such extraneous cognitive load, working memory saturates, causing vital action items (such as pending potassium results or sepsis blood cultures) to be dropped. Standardized structured communication tools like SBAR (Situation, Background, Assessment, Recommendation) reduce extraneous load by organizing data into predictable schemas.",
    "prompt": "What happens when a clinician's working memory becomes saturated during an emergency?",
    "options": [
      "Long-term procedural memory permanently erases their medical training.",
      "Recently heard details—such as critical lab values—are forgotten before they can be acted upon.",
      "Their cognitive capacity automatically doubles to handle the crisis.",
      "They become immune to distraction and environmental noise."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Recently heard details—such as critical lab values—are forgotten before they can be acted upon. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF10"
  },
  {
    "id": "VR-INF050",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Working memory—the cognitive system responsible for temporarily holding and manipulating information during reasoning—has a severely limited capacity of roughly four to seven discrete chunks of information at any moment. During high-stress hospital shift handovers, clinicians frequently bombard incoming colleagues with unstructured, verbose narratives mixing irrelevant social trivia with critical unstable vital signs. Under such extraneous cognitive load, working memory saturates, causing vital action items (such as pending potassium results or sepsis blood cultures) to be dropped. Standardized structured communication tools like SBAR (Situation, Background, Assessment, Recommendation) reduce extraneous load by organizing data into predictable schemas.",
    "prompt": "Which inference about clinical training follows from the passage?",
    "options": [
      "Teaching structured communication schemas is an evidence-based way to protect against human memory limits.",
      "Clinicians with strong memories do not need standardized handover protocols.",
      "Written medical records should be replaced entirely by oral storytelling.",
      "Working memory capacity expands with every additional hour of sleep deprivation."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Teaching structured communication schemas is an evidence-based way to protect against human memory limits. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF10"
  },
  {
    "id": "VR-INF051",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-1 oncology trials traditionally aim to determine the Maximum Tolerated Dose (MTD) of cytotoxic chemotherapy under the assumption that \"more is better\"—that higher doses yield greater tumour shrinkage. While valid for conventional DNA-damaging agents, this paradigm falters for modern molecularly targeted kinase inhibitors and immunotherapies. Targeted agents often saturate their receptor pathways well below the MTD, meaning escalating doses further increases off-target toxicity without improving clinical efficacy. Regulatory initiatives like FDA's Project Optimus now urge sponsors to identify the Optimal Biological Dose (OBD) rather than reflexively pushing to the MTD.",
    "prompt": "Why is the traditional MTD model poorly suited for targeted kinase inhibitors?",
    "options": [
      "Regulatory agencies have banned all Phase-1 oncology trials.",
      "Kinase inhibitors cause zero side effects at any dose.",
      "Target receptors become fully saturated at lower doses, so higher doses add toxicity without extra benefit.",
      "Traditional cytotoxic chemotherapy never causes dose-limiting toxicity."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Target receptors become fully saturated at lower doses, so higher doses add toxicity without extra benefit. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF11"
  },
  {
    "id": "VR-INF052",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-1 oncology trials traditionally aim to determine the Maximum Tolerated Dose (MTD) of cytotoxic chemotherapy under the assumption that \"more is better\"—that higher doses yield greater tumour shrinkage. While valid for conventional DNA-damaging agents, this paradigm falters for modern molecularly targeted kinase inhibitors and immunotherapies. Targeted agents often saturate their receptor pathways well below the MTD, meaning escalating doses further increases off-target toxicity without improving clinical efficacy. Regulatory initiatives like FDA's Project Optimus now urge sponsors to identify the Optimal Biological Dose (OBD) rather than reflexively pushing to the MTD.",
    "prompt": "What can be inferred about the Optimal Biological Dose (OBD) compared to the MTD for immunotherapy?",
    "options": [
      "The OBD ignores patient side effects completely.",
      "The OBD applies only to surgical procedures rather than drugs.",
      "The OBD is typically lower than the MTD while achieving equivalent therapeutic activity.",
      "The OBD is always ten times higher than the MTD."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: The OBD is typically lower than the MTD while achieving equivalent therapeutic activity. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF11"
  },
  {
    "id": "VR-INF053",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-1 oncology trials traditionally aim to determine the Maximum Tolerated Dose (MTD) of cytotoxic chemotherapy under the assumption that \"more is better\"—that higher doses yield greater tumour shrinkage. While valid for conventional DNA-damaging agents, this paradigm falters for modern molecularly targeted kinase inhibitors and immunotherapies. Targeted agents often saturate their receptor pathways well below the MTD, meaning escalating doses further increases off-target toxicity without improving clinical efficacy. Regulatory initiatives like FDA's Project Optimus now urge sponsors to identify the Optimal Biological Dose (OBD) rather than reflexively pushing to the MTD.",
    "prompt": "Which flaw occurs if a sponsor uses the MTD paradigm for a receptor-saturating drug?",
    "options": [
      "The drug will fail to bind to its intended target receptor.",
      "Tumour shrinkage will double at toxic doses.",
      "Clinical trials will require fewer patients to prove efficacy.",
      "Patients in Phase-3 trials may discontinue treatment due to avoidable toxicity."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Patients in Phase-3 trials may discontinue treatment due to avoidable toxicity. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF11"
  },
  {
    "id": "VR-INF054",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-1 oncology trials traditionally aim to determine the Maximum Tolerated Dose (MTD) of cytotoxic chemotherapy under the assumption that \"more is better\"—that higher doses yield greater tumour shrinkage. While valid for conventional DNA-damaging agents, this paradigm falters for modern molecularly targeted kinase inhibitors and immunotherapies. Targeted agents often saturate their receptor pathways well below the MTD, meaning escalating doses further increases off-target toxicity without improving clinical efficacy. Regulatory initiatives like FDA's Project Optimus now urge sponsors to identify the Optimal Biological Dose (OBD) rather than reflexively pushing to the MTD.",
    "prompt": "What does Project Optimus imply about historical drug development?",
    "options": [
      "Many targeted cancer drugs may have been approved at unnecessarily toxic doses.",
      "Cytotoxic chemotherapy was never effective against solid tumours.",
      "Phase-1 trials are no longer required before marketing cancer drugs.",
      "Higher doses always produce superior survival in immunotherapy."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Many targeted cancer drugs may have been approved at unnecessarily toxic doses. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF11"
  },
  {
    "id": "VR-INF055",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-1 oncology trials traditionally aim to determine the Maximum Tolerated Dose (MTD) of cytotoxic chemotherapy under the assumption that \"more is better\"—that higher doses yield greater tumour shrinkage. While valid for conventional DNA-damaging agents, this paradigm falters for modern molecularly targeted kinase inhibitors and immunotherapies. Targeted agents often saturate their receptor pathways well below the MTD, meaning escalating doses further increases off-target toxicity without improving clinical efficacy. Regulatory initiatives like FDA's Project Optimus now urge sponsors to identify the Optimal Biological Dose (OBD) rather than reflexively pushing to the MTD.",
    "prompt": "Which statement is best supported by the passage?",
    "options": [
      "Dose-finding strategies must align with a drug's mechanism of action rather than a one-size-fits-all toxicity ceiling.",
      "Immunotherapies never cause off-target adverse events.",
      "Receptor saturation occurs only in healthy tissues.",
      "Cytotoxic drugs should always be dosed below their effective threshold."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Dose-finding strategies must align with a drug's mechanism of action rather than a one-size-fits-all toxicity ceiling. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF11"
  },
  {
    "id": "VR-INF056",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Although randomized controlled trials (RCTs) sit atop the hierarchy of clinical evidence due to their ability to eliminate selection bias, strict eligibility criteria frequently exclude pregnant women, frail older adults, and patients with renal impairment or multiple comorbidities. Consequently, a drug demonstrating 85% efficacy in a pristine RCT cohort may exhibit markedly lower effectiveness and higher adverse event rates when prescribed in routine primary care—a gap epidemiologists term the \"efficacy-effectiveness gap.\" Pragmatic trials embedded within electronic health records seek to bridge this divide by studying diverse real-world patient populations.",
    "prompt": "What causes the \"efficacy-effectiveness gap\" described in the passage?",
    "options": [
      "Electronic health records deleting patient prescriptions.",
      "Fraudulent data manipulation by RCT investigators.",
      "Systematic differences between tightly selected trial participants and complex real-world patients.",
      "Patients in primary care refusing to take free medications."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Systematic differences between tightly selected trial participants and complex real-world patients. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF12"
  },
  {
    "id": "VR-INF057",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Although randomized controlled trials (RCTs) sit atop the hierarchy of clinical evidence due to their ability to eliminate selection bias, strict eligibility criteria frequently exclude pregnant women, frail older adults, and patients with renal impairment or multiple comorbidities. Consequently, a drug demonstrating 85% efficacy in a pristine RCT cohort may exhibit markedly lower effectiveness and higher adverse event rates when prescribed in routine primary care—a gap epidemiologists term the \"efficacy-effectiveness gap.\" Pragmatic trials embedded within electronic health records seek to bridge this divide by studying diverse real-world patient populations.",
    "prompt": "What can be inferred about prescribing a new anticoagulant tested exclusively in adults under age 65 with normal kidney function to an 84-year-old with chronic kidney disease?",
    "options": [
      "Chronic kidney disease enhances the safety of all anticoagulants.",
      "RCT results apply identically to every demographic subgroup.",
      "The trial does not establish safety or effectiveness for this patient group.",
      "The drug will be 100% effective in the 84-year-old without dose adjustment."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: The trial does not establish safety or effectiveness for this patient group. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF12"
  },
  {
    "id": "VR-INF058",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Although randomized controlled trials (RCTs) sit atop the hierarchy of clinical evidence due to their ability to eliminate selection bias, strict eligibility criteria frequently exclude pregnant women, frail older adults, and patients with renal impairment or multiple comorbidities. Consequently, a drug demonstrating 85% efficacy in a pristine RCT cohort may exhibit markedly lower effectiveness and higher adverse event rates when prescribed in routine primary care—a gap epidemiologists term the \"efficacy-effectiveness gap.\" Pragmatic trials embedded within electronic health records seek to bridge this divide by studying diverse real-world patient populations.",
    "prompt": "How do pragmatic trials address the limitations of traditional RCTs?",
    "options": [
      "By evaluating interventions across broad, representative patient populations in routine care settings.",
      "By eliminating randomization entirely in favour of anecdotal case reports.",
      "By testing drugs exclusively in healthy medical students.",
      "By excluding all patients with comorbidities to ensure clean data."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: By evaluating interventions across broad, representative patient populations in routine care settings. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF12"
  },
  {
    "id": "VR-INF059",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Although randomized controlled trials (RCTs) sit atop the hierarchy of clinical evidence due to their ability to eliminate selection bias, strict eligibility criteria frequently exclude pregnant women, frail older adults, and patients with renal impairment or multiple comorbidities. Consequently, a drug demonstrating 85% efficacy in a pristine RCT cohort may exhibit markedly lower effectiveness and higher adverse event rates when prescribed in routine primary care—a gap epidemiologists term the \"efficacy-effectiveness gap.\" Pragmatic trials embedded within electronic health records seek to bridge this divide by studying diverse real-world patient populations.",
    "prompt": "Why do traditional RCTs use strict exclusion criteria in the first place?",
    "options": [
      "To isolate the causal effect of the intervention with minimal confounding noise (\"internal validity\").",
      "Because pregnant women and elderly patients never develop chronic diseases.",
      "To ensure drugs fail when released to the general public.",
      "Because electronic health records cannot track elderly patients."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: To isolate the causal effect of the intervention with minimal confounding noise (\"internal validity\"). The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF12"
  },
  {
    "id": "VR-INF060",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Although randomized controlled trials (RCTs) sit atop the hierarchy of clinical evidence due to their ability to eliminate selection bias, strict eligibility criteria frequently exclude pregnant women, frail older adults, and patients with renal impairment or multiple comorbidities. Consequently, a drug demonstrating 85% efficacy in a pristine RCT cohort may exhibit markedly lower effectiveness and higher adverse event rates when prescribed in routine primary care—a gap epidemiologists term the \"efficacy-effectiveness gap.\" Pragmatic trials embedded within electronic health records seek to bridge this divide by studying diverse real-world patient populations.",
    "prompt": "Which conclusion follows from the passage?",
    "options": [
      "High internal validity in an RCT does not automatically guarantee external generalizability.",
      "Pragmatic trials are inferior to case series for measuring real-world effectiveness.",
      "Selection bias is worse in randomized trials than in observational surveys.",
      "Primary care patients always respond better to medications than RCT volunteers."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: High internal validity in an RCT does not automatically guarantee external generalizability. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF12"
  },
  {
    "id": "VR-INF061",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Human papillomavirus (HPV) vaccination programs initially targeted adolescent girls to prevent cervical cancer, as persistent infection with high-risk strains HPV-16 and HPV-18 accounts for roughly 70% of cervical malignancies. However, epidemiological surveillance revealed a sharp rise in HPV-driven oropharyngeal squamous cell carcinomas—predominantly affecting men—alongside anal and penile cancers. Furthermore, vaccinating only girls leaves men who have sex with men unprotected by heterosexual herd immunity. Expanding national immunization schedules to gender-neutral vaccination of both boys and girls accelerates population-level viral eradication and ensures equitable cancer prevention.",
    "prompt": "Why did early HPV vaccination policies fail to protect all men through herd immunity?",
    "options": [
      "Oropharyngeal cancers are caused exclusively by tobacco smoking.",
      "Men cannot be infected by HPV-16 or HPV-18.",
      "Herd immunity from female-only vaccination protects heterosexual men, not men who have sex with men.",
      "The HPV vaccine causes severe infertility in adolescent boys."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Herd immunity from female-only vaccination protects heterosexual men, not men who have sex with men. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF13"
  },
  {
    "id": "VR-INF062",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Human papillomavirus (HPV) vaccination programs initially targeted adolescent girls to prevent cervical cancer, as persistent infection with high-risk strains HPV-16 and HPV-18 accounts for roughly 70% of cervical malignancies. However, epidemiological surveillance revealed a sharp rise in HPV-driven oropharyngeal squamous cell carcinomas—predominantly affecting men—alongside anal and penile cancers. Furthermore, vaccinating only girls leaves men who have sex with men unprotected by heterosexual herd immunity. Expanding national immunization schedules to gender-neutral vaccination of both boys and girls accelerates population-level viral eradication and ensures equitable cancer prevention.",
    "prompt": "What can be inferred about the remaining 30% of cervical cancers not caused by HPV-16 or HPV-18?",
    "options": [
      "They cannot be detected by cervical screening programs.",
      "They affect men at higher rates than women.",
      "They are caused by other high-risk HPV strains or non-HPV factors.",
      "They occur exclusively in women who received the HPV vaccine."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: They are caused by other high-risk HPV strains or non-HPV factors. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF13"
  },
  {
    "id": "VR-INF063",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Human papillomavirus (HPV) vaccination programs initially targeted adolescent girls to prevent cervical cancer, as persistent infection with high-risk strains HPV-16 and HPV-18 accounts for roughly 70% of cervical malignancies. However, epidemiological surveillance revealed a sharp rise in HPV-driven oropharyngeal squamous cell carcinomas—predominantly affecting men—alongside anal and penile cancers. Furthermore, vaccinating only girls leaves men who have sex with men unprotected by heterosexual herd immunity. Expanding national immunization schedules to gender-neutral vaccination of both boys and girls accelerates population-level viral eradication and ensures equitable cancer prevention.",
    "prompt": "How does gender-neutral HPV vaccination benefit even unvaccinated women?",
    "options": [
      "By eliminating the need for Pap smears or HPV DNA screening.",
      "By conferring passive maternal antibodies across generations.",
      "By curing pre-existing cervical malignancies.",
      "By reducing overall community transmission of high-risk HPV strains faster."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: By reducing overall community transmission of high-risk HPV strains faster. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF13"
  },
  {
    "id": "VR-INF064",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Human papillomavirus (HPV) vaccination programs initially targeted adolescent girls to prevent cervical cancer, as persistent infection with high-risk strains HPV-16 and HPV-18 accounts for roughly 70% of cervical malignancies. However, epidemiological surveillance revealed a sharp rise in HPV-driven oropharyngeal squamous cell carcinomas—predominantly affecting men—alongside anal and penile cancers. Furthermore, vaccinating only girls leaves men who have sex with men unprotected by heterosexual herd immunity. Expanding national immunization schedules to gender-neutral vaccination of both boys and girls accelerates population-level viral eradication and ensures equitable cancer prevention.",
    "prompt": "Which trend prompted policymakers to reconsider female-only HPV vaccination?",
    "options": [
      "A decline in cervical cancer rates in unvaccinated countries.",
      "Rising incidence of HPV-related oropharyngeal cancers in men and equity concerns.",
      "Evidence that HPV-16 no longer infects female cervical tissue.",
      "Complete eradication of anal and penile cancers worldwide."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Rising incidence of HPV-related oropharyngeal cancers in men and equity concerns. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF13"
  },
  {
    "id": "VR-INF065",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Human papillomavirus (HPV) vaccination programs initially targeted adolescent girls to prevent cervical cancer, as persistent infection with high-risk strains HPV-16 and HPV-18 accounts for roughly 70% of cervical malignancies. However, epidemiological surveillance revealed a sharp rise in HPV-driven oropharyngeal squamous cell carcinomas—predominantly affecting men—alongside anal and penile cancers. Furthermore, vaccinating only girls leaves men who have sex with men unprotected by heterosexual herd immunity. Expanding national immunization schedules to gender-neutral vaccination of both boys and girls accelerates population-level viral eradication and ensures equitable cancer prevention.",
    "prompt": "What is the central argument of the passage?",
    "options": [
      "Gender-neutral HPV vaccination is both epidemiologically more effective and ethically more equitable than female-only programs.",
      "HPV vaccines should only be given to adults over age 40.",
      "Oropharyngeal cancer is less serious than cervical cancer.",
      "Herd immunity makes male vaccination unnecessary in all populations."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Gender-neutral HPV vaccination is both epidemiologically more effective and ethically more equitable than female-only programs. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF13"
  },
  {
    "id": "VR-INF066",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A fictional water-distribution network was historically managed by opening all pumps at maximum capacity when supply fell. Engineers found that this could overload damaged pipes and create additional leaks. New policies use targeted delivery, monitor pressure and prioritize repairs. A high concentration of an unwanted mineral also degrades filters, whereas a balanced supply reduces this risk.",
    "prompt": "What causes filter degradation?",
    "options": [
      "Targeted repairs.",
      "Excess concentration of the unwanted mineral.",
      "Low ambient light.",
      "The monitoring software."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Excess concentration of the unwanted mineral. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF14"
  },
  {
    "id": "VR-INF067",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A fictional water-distribution network was historically managed by opening all pumps at maximum capacity when supply fell. Engineers found that this could overload damaged pipes and create additional leaks. New policies use targeted delivery, monitor pressure and prioritize repairs. A high concentration of an unwanted mineral also degrades filters, whereas a balanced supply reduces this risk.",
    "prompt": "Why avoid maximum pressure before repairing a damaged pipe?",
    "options": [
      "It removes all minerals.",
      "Repairs cannot occur at low pressure.",
      "It always cleans the pipe.",
      "High pressure can worsen existing leaks."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: High pressure can worsen existing leaks. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF14"
  },
  {
    "id": "VR-INF068",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A fictional water-distribution network was historically managed by opening all pumps at maximum capacity when supply fell. Engineers found that this could overload damaged pipes and create additional leaks. New policies use targeted delivery, monitor pressure and prioritize repairs. A high concentration of an unwanted mineral also degrades filters, whereas a balanced supply reduces this risk.",
    "prompt": "What advantage does balanced supply have?",
    "options": [
      "It contains no water.",
      "It doubles every pump's capacity.",
      "It eliminates the need to monitor pressure.",
      "It reduces mineral-related filter degradation."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: It reduces mineral-related filter degradation. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF14"
  },
  {
    "id": "VR-INF069",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A fictional water-distribution network was historically managed by opening all pumps at maximum capacity when supply fell. Engineers found that this could overload damaged pipes and create additional leaks. New policies use targeted delivery, monitor pressure and prioritize repairs. A high concentration of an unwanted mineral also degrades filters, whereas a balanced supply reduces this risk.",
    "prompt": "Which result is linked to excessive mineral concentration?",
    "options": [
      "Filter degradation.",
      "Immediate elimination of leaks.",
      "Lower electricity prices.",
      "Improved software."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Filter degradation. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF14"
  },
  {
    "id": "VR-INF070",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "A fictional water-distribution network was historically managed by opening all pumps at maximum capacity when supply fell. Engineers found that this could overload damaged pipes and create additional leaks. New policies use targeted delivery, monitor pressure and prioritize repairs. A high concentration of an unwanted mineral also degrades filters, whereas a balanced supply reduces this risk.",
    "prompt": "How has the management strategy evolved?",
    "options": [
      "From indiscriminate maximum pumping to targeted delivery and monitoring.",
      "From repairs to no repairs.",
      "From monitoring to ignoring leaks.",
      "From balanced supply to mandatory mineral excess."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: From indiscriminate maximum pumping to targeted delivery and monitoring. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF14"
  },
  {
    "id": "VR-INF071",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The \"healthy worker effect\" is a well-documented selection bias in occupational epidemiology: cohorts of employed workers consistently exhibit lower overall mortality and chronic disease rates than the general population. This occurs because individuals with severe chronic illnesses, physical disabilities, or debilitating psychiatric conditions are systematically excluded from active employment or leave the workforce early. Consequently, comparing cancer or cardiovascular mortality in factory workers directly against national census averages can mask genuine workplace toxin hazards unless researchers use an internal unexposed worker comparison group.",
    "prompt": "Why do employed cohorts appear healthier than the general population even without workplace health programs?",
    "options": [
      "National census averages exclude all healthy adults under age 50.",
      "Factory work provides superior cardiovascular exercise compared to retirement.",
      "Severely ill individuals are filtered out of employment, inflating the baseline health of active workers.",
      "Employers provide free private health insurance to all temporary staff."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Severely ill individuals are filtered out of employment, inflating the baseline health of active workers. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF15"
  },
  {
    "id": "VR-INF072",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The \"healthy worker effect\" is a well-documented selection bias in occupational epidemiology: cohorts of employed workers consistently exhibit lower overall mortality and chronic disease rates than the general population. This occurs because individuals with severe chronic illnesses, physical disabilities, or debilitating psychiatric conditions are systematically excluded from active employment or leave the workforce early. Consequently, comparing cancer or cardiovascular mortality in factory workers directly against national census averages can mask genuine workplace toxin hazards unless researchers use an internal unexposed worker comparison group.",
    "prompt": "What dangerous error can result if an epidemiologist ignores the healthy worker effect?",
    "options": [
      "Concluding that unemployment cures chronic cardiovascular disease.",
      "Double-counting retired workers in national mortality statistics.",
      "Overestimating the toxicity of harmless office environments.",
      "Failing to detect a real occupational carcinogen because worker mortality still looks better than the general public's."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Failing to detect a real occupational carcinogen because worker mortality still looks better than the general public's. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF15"
  },
  {
    "id": "VR-INF073",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The \"healthy worker effect\" is a well-documented selection bias in occupational epidemiology: cohorts of employed workers consistently exhibit lower overall mortality and chronic disease rates than the general population. This occurs because individuals with severe chronic illnesses, physical disabilities, or debilitating psychiatric conditions are systematically excluded from active employment or leave the workforce early. Consequently, comparing cancer or cardiovascular mortality in factory workers directly against national census averages can mask genuine workplace toxin hazards unless researchers use an internal unexposed worker comparison group.",
    "prompt": "How can researchers best control for the healthy worker effect when studying chemical plant employees?",
    "options": [
      "Compare exposed chemical operators against hospitalized nursing home residents.",
      "Exclude all workers who develop chronic illnesses during the study.",
      "Use national infant mortality rates as the baseline comparator.",
      "Compare exposed chemical operators against unexposed administrative workers within the same company."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Compare exposed chemical operators against unexposed administrative workers within the same company. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF15"
  },
  {
    "id": "VR-INF074",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The \"healthy worker effect\" is a well-documented selection bias in occupational epidemiology: cohorts of employed workers consistently exhibit lower overall mortality and chronic disease rates than the general population. This occurs because individuals with severe chronic illnesses, physical disabilities, or debilitating psychiatric conditions are systematically excluded from active employment or leave the workforce early. Consequently, comparing cancer or cardiovascular mortality in factory workers directly against national census averages can mask genuine workplace toxin hazards unless researchers use an internal unexposed worker comparison group.",
    "prompt": "Which statement is an accurate inference about long-term occupational studies?",
    "options": [
      "Initial selection bias may persist even in a long study.",
      "Every workplace toxin reduces worker mortality below national averages.",
      "Unemployed individuals have identical baseline health to active workers.",
      "Internal comparison groups always introduce more bias than general population norms."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Initial selection bias may persist even in a long study. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF15"
  },
  {
    "id": "VR-INF075",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "The \"healthy worker effect\" is a well-documented selection bias in occupational epidemiology: cohorts of employed workers consistently exhibit lower overall mortality and chronic disease rates than the general population. This occurs because individuals with severe chronic illnesses, physical disabilities, or debilitating psychiatric conditions are systematically excluded from active employment or leave the workforce early. Consequently, comparing cancer or cardiovascular mortality in factory workers directly against national census averages can mask genuine workplace toxin hazards unless researchers use an internal unexposed worker comparison group.",
    "prompt": "The healthy worker effect is best classified as a form of:",
    "options": [
      "Selection bias in the comparator population.",
      "Recall bias during patient interviews.",
      "Publication bias in medical journals.",
      "Instrumental measurement calibration error."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Selection bias in the comparator population. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF15"
  },
  {
    "id": "VR-INF076",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "An engineering ventilation system directs airflow toward zones that can exchange heat effectively. A controller that simply maximizes output may instead send extra airflow into blocked zones, reducing overall efficiency. A second mechanism changes the capacity of the circulating fluid to carry waste heat. Engineers therefore target a suitable operating range rather than the maximum possible setting.",
    "prompt": "What is the primary problem with simply maximizing output?",
    "options": [
      "The fluid freezes.",
      "The controller deletes its settings.",
      "Flow may be diverted into poorly functioning zones.",
      "All fans stop immediately."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: Flow may be diverted into poorly functioning zones. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF16"
  },
  {
    "id": "VR-INF077",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "An engineering ventilation system directs airflow toward zones that can exchange heat effectively. A controller that simply maximizes output may instead send extra airflow into blocked zones, reducing overall efficiency. A second mechanism changes the capacity of the circulating fluid to carry waste heat. Engineers therefore target a suitable operating range rather than the maximum possible setting.",
    "prompt": "What is the function of directing flow away from blocked zones?",
    "options": [
      "It disables all sensors.",
      "It raises the input voltage.",
      "It favours zones that can exchange heat effectively.",
      "It traps all heat."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: It favours zones that can exchange heat effectively. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF16"
  },
  {
    "id": "VR-INF078",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "An engineering ventilation system directs airflow toward zones that can exchange heat effectively. A controller that simply maximizes output may instead send extra airflow into blocked zones, reducing overall efficiency. A second mechanism changes the capacity of the circulating fluid to carry waste heat. Engineers therefore target a suitable operating range rather than the maximum possible setting.",
    "prompt": "How can a change in carrying capacity matter?",
    "options": [
      "It creates new fans.",
      "It makes every zone unblocked.",
      "It removes the need for maintenance.",
      "Less waste heat can be carried by the circulating fluid."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Less waste heat can be carried by the circulating fluid. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF16"
  },
  {
    "id": "VR-INF079",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "An engineering ventilation system directs airflow toward zones that can exchange heat effectively. A controller that simply maximizes output may instead send extra airflow into blocked zones, reducing overall efficiency. A second mechanism changes the capacity of the circulating fluid to carry waste heat. Engineers therefore target a suitable operating range rather than the maximum possible setting.",
    "prompt": "Why choose a suitable range rather than maximum output?",
    "options": [
      "To eliminate measurement.",
      "To balance adequate performance against adverse effects.",
      "The sensors cannot measure higher settings.",
      "Maximum output always destroys the system instantly."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: To balance adequate performance against adverse effects. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF16"
  },
  {
    "id": "VR-INF080",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "An engineering ventilation system directs airflow toward zones that can exchange heat effectively. A controller that simply maximizes output may instead send extra airflow into blocked zones, reducing overall efficiency. A second mechanism changes the capacity of the circulating fluid to carry waste heat. Engineers therefore target a suitable operating range rather than the maximum possible setting.",
    "prompt": "What can be inferred about increasing output in an already inefficient system?",
    "options": [
      "It may worsen the mismatch rather than improve performance.",
      "It is guaranteed to solve the problem.",
      "It instantly repairs every blocked zone.",
      "It removes all waste heat."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: It may worsen the mismatch rather than improve performance. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF16"
  },
  {
    "id": "VR-INF081",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Antimicrobial stewardship programs frequently track \"days of therapy\" (DOT) per 1,000 patient-days rather than Defined Daily Doses (DDD). While DDD relies on an assumed average adult maintenance dose, it distorts consumption metrics in paediatrics (where weight-based doses are small) and in patients with renal impairment (who receive reduced doses). Because DOT counts each day a patient receives any dose of a given antibiotic regardless of milligram strength, it provides an unbiased measure of antimicrobial exposure across diverse patient populations, though it can overcount combination regimens using two narrow-spectrum drugs versus one broad-spectrum agent.",
    "prompt": "Why is Defined Daily Dose (DDD) inaccurate when comparing antibiotic use between a paediatric ward and an adult ward?",
    "options": [
      "DDD measures only intravenous medications and ignores oral syrups.",
      "Children receive smaller weight-adjusted doses, making paediatric DDD totals appear artificially low despite equivalent treatment duration.",
      "Paediatricians never prescribe antibiotics for bacterial infections.",
      "Adult wards do not record patient-days accurately."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Children receive smaller weight-adjusted doses, making paediatric DDD totals appear artificially low despite equivalent treatment duration. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF17"
  },
  {
    "id": "VR-INF082",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Antimicrobial stewardship programs frequently track \"days of therapy\" (DOT) per 1,000 patient-days rather than Defined Daily Doses (DDD). While DDD relies on an assumed average adult maintenance dose, it distorts consumption metrics in paediatrics (where weight-based doses are small) and in patients with renal impairment (who receive reduced doses). Because DOT counts each day a patient receives any dose of a given antibiotic regardless of milligram strength, it provides an unbiased measure of antimicrobial exposure across diverse patient populations, though it can overcount combination regimens using two narrow-spectrum drugs versus one broad-spectrum agent.",
    "prompt": "What is a disadvantage of using Days of Therapy (DOT) as an antibiotic metric?",
    "options": [
      "It cannot be calculated from electronic prescribing records.",
      "It varies depending on the patient's body weight in kilograms.",
      "It underestimates antibiotic exposure in patients with renal failure.",
      "It penalizes narrow-spectrum dual-drug regimens by counting two DOTs per day compared to one DOT for a broad-spectrum monotherapy."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: It penalizes narrow-spectrum dual-drug regimens by counting two DOTs per day compared to one DOT for a broad-spectrum monotherapy. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF17"
  },
  {
    "id": "VR-INF083",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Antimicrobial stewardship programs frequently track \"days of therapy\" (DOT) per 1,000 patient-days rather than Defined Daily Doses (DDD). While DDD relies on an assumed average adult maintenance dose, it distorts consumption metrics in paediatrics (where weight-based doses are small) and in patients with renal impairment (who receive reduced doses). Because DOT counts each day a patient receives any dose of a given antibiotic regardless of milligram strength, it provides an unbiased measure of antimicrobial exposure across diverse patient populations, though it can overcount combination regimens using two narrow-spectrum drugs versus one broad-spectrum agent.",
    "prompt": "In a patient with severe chronic kidney disease receiving half-dose meropenem for 7 days, how do DDD and DOT compare?",
    "options": [
      "Both DDD and DOT count exactly 14 days of therapy.",
      "DOT counts 3.5 days, whereas DDD counts 7 days.",
      "Neither metric records renally adjusted doses.",
      "DDD counts 3.5 days of therapy, whereas DOT counts 7 days of therapy."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: DDD counts 3.5 days of therapy, whereas DOT counts 7 days of therapy. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF17"
  },
  {
    "id": "VR-INF084",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Antimicrobial stewardship programs frequently track \"days of therapy\" (DOT) per 1,000 patient-days rather than Defined Daily Doses (DDD). While DDD relies on an assumed average adult maintenance dose, it distorts consumption metrics in paediatrics (where weight-based doses are small) and in patients with renal impairment (who receive reduced doses). Because DOT counts each day a patient receives any dose of a given antibiotic regardless of milligram strength, it provides an unbiased measure of antimicrobial exposure across diverse patient populations, though it can overcount combination regimens using two narrow-spectrum drugs versus one broad-spectrum agent.",
    "prompt": "Which hospital setting benefits most from switching from DDD to DOT surveillance?",
    "options": [
      "A children's hospital with a large neonatal intensive care unit.",
      "A private cosmetic surgery clinic performing only local-anaesthetic procedures.",
      "A blood transfusion laboratory with no inpatient beds.",
      "An outpatient optometry practice."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: A children's hospital with a large neonatal intensive care unit. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF17"
  },
  {
    "id": "VR-INF085",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Antimicrobial stewardship programs frequently track \"days of therapy\" (DOT) per 1,000 patient-days rather than Defined Daily Doses (DDD). While DDD relies on an assumed average adult maintenance dose, it distorts consumption metrics in paediatrics (where weight-based doses are small) and in patients with renal impairment (who receive reduced doses). Because DOT counts each day a patient receives any dose of a given antibiotic regardless of milligram strength, it provides an unbiased measure of antimicrobial exposure across diverse patient populations, though it can overcount combination regimens using two narrow-spectrum drugs versus one broad-spectrum agent.",
    "prompt": "What can be inferred about selecting antibiotic stewardship metrics?",
    "options": [
      "No single metric is flawless; stewardship teams must understand how patient demographics and combination therapy bias each measure.",
      "DOT is legally required in all hospitals worldwide.",
      "Broad-spectrum monotherapy is always clinically superior to narrow-spectrum combination therapy.",
      "DDD should never be used in adult general medical wards."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: No single metric is flawless; stewardship teams must understand how patient demographics and combination therapy bias each measure. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF17"
  },
  {
    "id": "VR-INF086",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During the COVID-19 pandemic, early reports noted lower smoking prevalence among hospitalized patients than in the general population, sparking viral speculation that nicotine protected against SARS-CoV-2 infection. Subsequent epidemiological audits exposed multiple methodological flaws: smoking status was frequently missing from chaotic emergency admission records (and misclassified as \"non-smoker\"), former smokers who had quit due to smoking-related lung disease were grouped with never-smokers, and collider bias distorted hospitalized samples. When rigorous prospective cohort studies tracked outcomes properly, active smoking was shown to significantly increase severe disease and mortality risk.",
    "prompt": "How did missing data in emergency admission records distort early smoking-COVID studies?",
    "options": [
      "Emergency doctors refused to ask patients about tobacco use.",
      "Unrecorded smoking histories were defaulted to \"non-smoker,\" artificially deflating apparent smoking rates among patients.",
      "Hospital clerks recorded all non-smokers as heavy smokers.",
      "Missing records caused smokers to be discharged immediately without admission."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Unrecorded smoking histories were defaulted to \"non-smoker,\" artificially deflating apparent smoking rates among patients. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF18"
  },
  {
    "id": "VR-INF087",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During the COVID-19 pandemic, early reports noted lower smoking prevalence among hospitalized patients than in the general population, sparking viral speculation that nicotine protected against SARS-CoV-2 infection. Subsequent epidemiological audits exposed multiple methodological flaws: smoking status was frequently missing from chaotic emergency admission records (and misclassified as \"non-smoker\"), former smokers who had quit due to smoking-related lung disease were grouped with never-smokers, and collider bias distorted hospitalized samples. When rigorous prospective cohort studies tracked outcomes properly, active smoking was shown to significantly increase severe disease and mortality risk.",
    "prompt": "Why did grouping former smokers with never-smokers bias the results?",
    "options": [
      "Nicotine remains active in the bloodstream for 20 years after quitting.",
      "Never-smokers have lower lung capacity than former smokers.",
      "Former smokers never develop respiratory complications from viral infections.",
      "Many former smokers quit specifically because they already suffered from severe smoking-induced COPD or heart disease, inflating illness rates in the \"non-smoking\" comparison group."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Many former smokers quit specifically because they already suffered from severe smoking-induced COPD or heart disease, inflating illness rates in the \"non-smoking\" comparison group. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF18"
  },
  {
    "id": "VR-INF088",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During the COVID-19 pandemic, early reports noted lower smoking prevalence among hospitalized patients than in the general population, sparking viral speculation that nicotine protected against SARS-CoV-2 infection. Subsequent epidemiological audits exposed multiple methodological flaws: smoking status was frequently missing from chaotic emergency admission records (and misclassified as \"non-smoker\"), former smokers who had quit due to smoking-related lung disease were grouped with never-smokers, and collider bias distorted hospitalized samples. When rigorous prospective cohort studies tracked outcomes properly, active smoking was shown to significantly increase severe disease and mortality risk.",
    "prompt": "What does the passage imply about drawing causal conclusions from rapid, unadjusted hospital case series during a crisis?",
    "options": [
      "Rapid case series are always more reliable than prospective cohort studies.",
      "Nicotine patches prevent all viral respiratory infections.",
      "Collider bias affects only randomized controlled trials.",
      "Emergency clinical registries often suffer from misclassification and selection biases that can invert true causal relationships."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Emergency clinical registries often suffer from misclassification and selection biases that can invert true causal relationships. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF18"
  },
  {
    "id": "VR-INF089",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During the COVID-19 pandemic, early reports noted lower smoking prevalence among hospitalized patients than in the general population, sparking viral speculation that nicotine protected against SARS-CoV-2 infection. Subsequent epidemiological audits exposed multiple methodological flaws: smoking status was frequently missing from chaotic emergency admission records (and misclassified as \"non-smoker\"), former smokers who had quit due to smoking-related lung disease were grouped with never-smokers, and collider bias distorted hospitalized samples. When rigorous prospective cohort studies tracked outcomes properly, active smoking was shown to significantly increase severe disease and mortality risk.",
    "prompt": "Which study design resolved the contradiction between early hospital reports and true biological risk?",
    "options": [
      "Prospective population cohort studies with validated smoking histories.",
      "Anonymous online polls of social media users.",
      "Retrospective reviews of missing emergency department charts.",
      "Cross-sectional surveys of cigarette manufacturers."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Prospective population cohort studies with validated smoking histories. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF18"
  },
  {
    "id": "VR-INF090",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "During the COVID-19 pandemic, early reports noted lower smoking prevalence among hospitalized patients than in the general population, sparking viral speculation that nicotine protected against SARS-CoV-2 infection. Subsequent epidemiological audits exposed multiple methodological flaws: smoking status was frequently missing from chaotic emergency admission records (and misclassified as \"non-smoker\"), former smokers who had quit due to smoking-related lung disease were grouped with never-smokers, and collider bias distorted hospitalized samples. When rigorous prospective cohort studies tracked outcomes properly, active smoking was shown to significantly increase severe disease and mortality risk.",
    "prompt": "What is the central takeaway of this passage?",
    "options": [
      "Methodological artefacts such as misclassification and collider bias can make a harmful exposure appear protective in observational data.",
      "Smoking protects against hospitalization but increases outpatient symptoms.",
      "Electronic medical records are completely free of missing data.",
      "Epidemiologists should ignore prospective cohort studies when case series disagree."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: Methodological artefacts such as misclassification and collider bias can make a harmful exposure appear protective in observational data. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF18"
  },
  {
    "id": "VR-INF091",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Informed consent in clinical practice is often mistaken by trainees for obtaining a patient's signature on a standardized paper form. Legally and ethically, however, the signed form is merely evidence of an ongoing communicative process. Valid consent requires three elements: capacity (the ability to understand, retain, weigh, and communicate relevant information), voluntariness (freedom from coercion by clinicians or family), and adequate disclosure of material risks—defined in modern UK law (Montgomery v Lanarkshire) as any risk to which a reasonable person in the patient's position would attach significance, or which the doctor knows is significant to that particular patient.",
    "prompt": "Why is a signed consent form insufficient on its own to prove valid consent?",
    "options": [
      "Only verbal consent is recognized in modern hospital surgery.",
      "Signatures on paper forms expire after 24 hours.",
      "If the patient lacked capacity, was coerced, or was not informed of material risks, the signature is legally invalid.",
      "Doctors are prohibited from explaining surgical risks before a form is signed."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: If the patient lacked capacity, was coerced, or was not informed of material risks, the signature is legally invalid. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF19"
  },
  {
    "id": "VR-INF092",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Informed consent in clinical practice is often mistaken by trainees for obtaining a patient's signature on a standardized paper form. Legally and ethically, however, the signed form is merely evidence of an ongoing communicative process. Valid consent requires three elements: capacity (the ability to understand, retain, weigh, and communicate relevant information), voluntariness (freedom from coercion by clinicians or family), and adequate disclosure of material risks—defined in modern UK law (Montgomery v Lanarkshire) as any risk to which a reasonable person in the patient's position would attach significance, or which the doctor knows is significant to that particular patient.",
    "prompt": "Under the Montgomery standard described in the passage, how is a \"material risk\" determined?",
    "options": [
      "By whatever risks the operating surgeon feels comfortable discussing.",
      "By excluding all rare complications regardless of their severity.",
      "Solely by whether the complication occurs in more than 10% of patients.",
      "By what a reasonable person in the patient's shoes—or that specific individual patient—would consider important."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: By what a reasonable person in the patient's shoes—or that specific individual patient—would consider important. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF19"
  },
  {
    "id": "VR-INF093",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Informed consent in clinical practice is often mistaken by trainees for obtaining a patient's signature on a standardized paper form. Legally and ethically, however, the signed form is merely evidence of an ongoing communicative process. Valid consent requires three elements: capacity (the ability to understand, retain, weigh, and communicate relevant information), voluntariness (freedom from coercion by clinicians or family), and adequate disclosure of material risks—defined in modern UK law (Montgomery v Lanarkshire) as any risk to which a reasonable person in the patient's position would attach significance, or which the doctor knows is significant to that particular patient.",
    "prompt": "Consider a concert pianist undergoing hand surgery who is not warned of a 0.5% risk of minor finger stiffness because the surgeon considers 0.5% negligible. Based on the passage, why might this violate valid consent?",
    "options": [
      "Surgeons must list every single 0.0001% risk in medical textbooks for every procedure.",
      "Concert pianists lack legal capacity to consent to hand surgery.",
      "Hand surgery never carries any risk of stiffness.",
      "Even a 0.5% risk of finger stiffness is clearly material to a concert pianist's livelihood and identity."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: Even a 0.5% risk of finger stiffness is clearly material to a concert pianist's livelihood and identity. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF19"
  },
  {
    "id": "VR-INF094",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Informed consent in clinical practice is often mistaken by trainees for obtaining a patient's signature on a standardized paper form. Legally and ethically, however, the signed form is merely evidence of an ongoing communicative process. Valid consent requires three elements: capacity (the ability to understand, retain, weigh, and communicate relevant information), voluntariness (freedom from coercion by clinicians or family), and adequate disclosure of material risks—defined in modern UK law (Montgomery v Lanarkshire) as any risk to which a reasonable person in the patient's position would attach significance, or which the doctor knows is significant to that particular patient.",
    "prompt": "Which element of valid consent is violated if a family member threatens to disown a patient unless they refuse a blood transfusion?",
    "options": [
      "Capacity",
      "Voluntariness",
      "Material risk disclosure",
      "Retention of information"
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Voluntariness The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF19"
  },
  {
    "id": "VR-INF095",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Informed consent in clinical practice is often mistaken by trainees for obtaining a patient's signature on a standardized paper form. Legally and ethically, however, the signed form is merely evidence of an ongoing communicative process. Valid consent requires three elements: capacity (the ability to understand, retain, weigh, and communicate relevant information), voluntariness (freedom from coercion by clinicians or family), and adequate disclosure of material risks—defined in modern UK law (Montgomery v Lanarkshire) as any risk to which a reasonable person in the patient's position would attach significance, or which the doctor knows is significant to that particular patient.",
    "prompt": "What does the passage imply about a patient with mild dementia who understands the immediate procedure, weighs its pros and cons, retains the explanation long enough to decide, and communicates their choice?",
    "options": [
      "They automatically lack capacity because of their dementia diagnosis.",
      "They may have capacity for this specific decision; valid consent also requires voluntariness and adequate disclosure.",
      "A relative must sign the consent form on their behalf.",
      "They cannot legally refuse any medical intervention."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: They may have capacity for this specific decision; valid consent also requires voluntariness and adequate disclosure. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF19"
  },
  {
    "id": "VR-INF096",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-3 clinical trials frequently employ \"composite endpoints\"—combining multiple clinical outcomes such as cardiovascular death, non-fatal myocardial infarction, and hospitalization for unstable angina into a single primary measure. Composite endpoints boost statistical power by increasing event rates, allowing smaller sample sizes and shorter follow-up. However, interpretation becomes misleading when the overall benefit is driven almost entirely by the least clinically severe component (e.g., elective revascularization or brief hospitalization) while fatal endpoints show zero improvement or even a slight worsening. Clinicians must therefore inspect each individual component of a composite endpoint separately.",
    "prompt": "Why do clinical trial designers use composite endpoints?",
    "options": [
      "To guarantee that every drug tested achieves statistical significance.",
      "To hide serious adverse drug reactions from regulatory agencies.",
      "To accumulate more total clinical events, reducing the required sample size and trial duration.",
      "Because cardiovascular death and unstable angina have identical biological mechanisms."
    ],
    "answer": 2,
    "explanation": "Best-supported inference: To accumulate more total clinical events, reducing the required sample size and trial duration. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF20"
  },
  {
    "id": "VR-INF097",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-3 clinical trials frequently employ \"composite endpoints\"—combining multiple clinical outcomes such as cardiovascular death, non-fatal myocardial infarction, and hospitalization for unstable angina into a single primary measure. Composite endpoints boost statistical power by increasing event rates, allowing smaller sample sizes and shorter follow-up. However, interpretation becomes misleading when the overall benefit is driven almost entirely by the least clinically severe component (e.g., elective revascularization or brief hospitalization) while fatal endpoints show zero improvement or even a slight worsening. Clinicians must therefore inspect each individual component of a composite endpoint separately.",
    "prompt": "When can a statistically significant reduction in a composite endpoint mislead clinicians?",
    "options": [
      "When the trial enrolls over 20,000 patients across multiple continents.",
      "When mortality drops by 40% while hospitalization rates remain stable.",
      "When every single component of the composite improves by 50%.",
      "When a benign, subjective component accounts for nearly all the benefit while mortality remains unchanged."
    ],
    "answer": 3,
    "explanation": "Best-supported inference: When a benign, subjective component accounts for nearly all the benefit while mortality remains unchanged. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF20"
  },
  {
    "id": "VR-INF098",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-3 clinical trials frequently employ \"composite endpoints\"—combining multiple clinical outcomes such as cardiovascular death, non-fatal myocardial infarction, and hospitalization for unstable angina into a single primary measure. Composite endpoints boost statistical power by increasing event rates, allowing smaller sample sizes and shorter follow-up. However, interpretation becomes misleading when the overall benefit is driven almost entirely by the least clinically severe component (e.g., elective revascularization or brief hospitalization) while fatal endpoints show zero improvement or even a slight worsening. Clinicians must therefore inspect each individual component of a composite endpoint separately.",
    "prompt": "Suppose a trial reports a 25% reduction in \"Major Adverse Kidney Events\" (death, dialysis, or a transient 25% rise in serum creatinine), and analysis shows the benefit came solely from transient creatinine fluctuations. What should a clinician conclude?",
    "options": [
      "The drug has not been shown to prevent patient-important outcomes like dialysis or death.",
      "Serum creatinine fluctuations are more severe than death.",
      "The drug should immediately become mandatory for all nephrology patients.",
      "The drug prevents kidney failure and dialysis by 25%."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: The drug has not been shown to prevent patient-important outcomes like dialysis or death. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF20"
  },
  {
    "id": "VR-INF099",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-3 clinical trials frequently employ \"composite endpoints\"—combining multiple clinical outcomes such as cardiovascular death, non-fatal myocardial infarction, and hospitalization for unstable angina into a single primary measure. Composite endpoints boost statistical power by increasing event rates, allowing smaller sample sizes and shorter follow-up. However, interpretation becomes misleading when the overall benefit is driven almost entirely by the least clinically severe component (e.g., elective revascularization or brief hospitalization) while fatal endpoints show zero improvement or even a slight worsening. Clinicians must therefore inspect each individual component of a composite endpoint separately.",
    "prompt": "What is the recommended approach when reading a trial paper reporting a positive composite outcome?",
    "options": [
      "Accept the headline p-value without checking individual outcome tables.",
      "Disaggregate the composite endpoint to verify whether hard clinical outcomes improved alongside softer ones.",
      "Reject all clinical trials that use more than one endpoint.",
      "Multiply the composite risk reduction by the number of components."
    ],
    "answer": 1,
    "explanation": "Best-supported inference: Disaggregate the composite endpoint to verify whether hard clinical outcomes improved alongside softer ones. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF20"
  },
  {
    "id": "VR-INF100",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Phase-3 clinical trials frequently employ \"composite endpoints\"—combining multiple clinical outcomes such as cardiovascular death, non-fatal myocardial infarction, and hospitalization for unstable angina into a single primary measure. Composite endpoints boost statistical power by increasing event rates, allowing smaller sample sizes and shorter follow-up. However, interpretation becomes misleading when the overall benefit is driven almost entirely by the least clinically severe component (e.g., elective revascularization or brief hospitalization) while fatal endpoints show zero improvement or even a slight worsening. Clinicians must therefore inspect each individual component of a composite endpoint separately.",
    "prompt": "Which statement best summarizes the trade-off of composite endpoints?",
    "options": [
      "They enhance statistical efficiency at the risk of obscuring clinically unequal component effects.",
      "They eliminate all random error while doubling drug efficacy.",
      "They require larger sample sizes than single-endpoint mortality trials.",
      "They can only be used in Phase-1 healthy volunteer safety studies."
    ],
    "answer": 0,
    "explanation": "Best-supported inference: They enhance statistical efficiency at the risk of obscuring clinically unequal component effects. The other choices add unsupported claims, reverse the relationship or conflict with the passage.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "INF20"
  },
  {
    "id": "VR-VIEW01",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Medical schools increasingly boast of their \"consumer-centric\" curricula, replacing cadaveric dissection with sleek holographic tablets and substituting longitudinal ward apprenticeships with simulated standardized-patient actors. While administrators celebrate the cost savings and sterile predictability of simulation suites, something vital is quietly lost. Medicine is not a tidy multiple-choice algorithm; it is an uncertain, emotionally charged human encounter. When students spend three pre-clinical years interacting primarily with glowing screens and scripted actors who never vomit, bleed unexpectedly, or harbour unspoken fears, we risk graduating technically polished performers who are profoundly unprepared for the messy reality of real patients.",
    "prompt": "What is the author's overall attitude toward replacing cadaveric dissection and real ward apprenticeships with digital simulations?",
    "options": [
      "Outright hostility toward all forms of computer use in hospitals.",
      "Enthusiastic endorsement of technological modernization.",
      "Critical concern that administrative convenience is eroding authentic clinical preparation.",
      "Neutral reporting of equal educational outcomes."
    ],
    "answer": 2,
    "explanation": "The author's language and argument best support: Critical concern that administrative convenience is eroding authentic clinical preparation. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW1"
  },
  {
    "id": "VR-VIEW02",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Medical schools increasingly boast of their \"consumer-centric\" curricula, replacing cadaveric dissection with sleek holographic tablets and substituting longitudinal ward apprenticeships with simulated standardized-patient actors. While administrators celebrate the cost savings and sterile predictability of simulation suites, something vital is quietly lost. Medicine is not a tidy multiple-choice algorithm; it is an uncertain, emotionally charged human encounter. When students spend three pre-clinical years interacting primarily with glowing screens and scripted actors who never vomit, bleed unexpectedly, or harbour unspoken fears, we risk graduating technically polished performers who are profoundly unprepared for the messy reality of real patients.",
    "prompt": "Why does the author mention standardized-patient actors who \"never vomit, bleed unexpectedly, or harbour unspoken fears\"?",
    "options": [
      "To suggest that medical schools should hire better actors.",
      "To prove that cadaveric dissection is dangerous for junior students.",
      "To argue that real patients are overly dramatic during consultations.",
      "To highlight the sanitized artificiality of simulations compared to unpredictable bedside care."
    ],
    "answer": 3,
    "explanation": "The author's language and argument best support: To highlight the sanitized artificiality of simulations compared to unpredictable bedside care. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW1"
  },
  {
    "id": "VR-VIEW03",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Medical schools increasingly boast of their \"consumer-centric\" curricula, replacing cadaveric dissection with sleek holographic tablets and substituting longitudinal ward apprenticeships with simulated standardized-patient actors. While administrators celebrate the cost savings and sterile predictability of simulation suites, something vital is quietly lost. Medicine is not a tidy multiple-choice algorithm; it is an uncertain, emotionally charged human encounter. When students spend three pre-clinical years interacting primarily with glowing screens and scripted actors who never vomit, bleed unexpectedly, or harbour unspoken fears, we risk graduating technically polished performers who are profoundly unprepared for the messy reality of real patients.",
    "prompt": "Which phrase best captures the author's view of hospital administrators?",
    "options": [
      "Cost-conscious managers seduced by predictability at the expense of educational depth.",
      "Reluctant adopters forced by students to buy holographic tablets.",
      "Champions of traditional bedside apprenticeship.",
      "Visionary educators prioritizing deep clinical wisdom."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: Cost-conscious managers seduced by predictability at the expense of educational depth. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW1"
  },
  {
    "id": "VR-VIEW04",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Medical schools increasingly boast of their \"consumer-centric\" curricula, replacing cadaveric dissection with sleek holographic tablets and substituting longitudinal ward apprenticeships with simulated standardized-patient actors. While administrators celebrate the cost savings and sterile predictability of simulation suites, something vital is quietly lost. Medicine is not a tidy multiple-choice algorithm; it is an uncertain, emotionally charged human encounter. When students spend three pre-clinical years interacting primarily with glowing screens and scripted actors who never vomit, bleed unexpectedly, or harbour unspoken fears, we risk graduating technically polished performers who are profoundly unprepared for the messy reality of real patients.",
    "prompt": "What is the author's central thesis?",
    "options": [
      "Multiple-choice exams should be abolished from medical licensing.",
      "Over-reliance on simulated and digital learning produces graduates ill-equipped for real clinical ambiguity.",
      "Holographic tablets are more expensive than maintaining anatomy dissection labs.",
      "Medical school should be shortened to two years of online lectures."
    ],
    "answer": 1,
    "explanation": "The author's language and argument best support: Over-reliance on simulated and digital learning produces graduates ill-equipped for real clinical ambiguity. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW1"
  },
  {
    "id": "VR-VIEW05",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Medical schools increasingly boast of their \"consumer-centric\" curricula, replacing cadaveric dissection with sleek holographic tablets and substituting longitudinal ward apprenticeships with simulated standardized-patient actors. While administrators celebrate the cost savings and sterile predictability of simulation suites, something vital is quietly lost. Medicine is not a tidy multiple-choice algorithm; it is an uncertain, emotionally charged human encounter. When students spend three pre-clinical years interacting primarily with glowing screens and scripted actors who never vomit, bleed unexpectedly, or harbour unspoken fears, we risk graduating technically polished performers who are profoundly unprepared for the messy reality of real patients.",
    "prompt": "The author's tone in the final sentence can best be described as:",
    "options": [
      "Cautionary and critical.",
      "Sarcastic and dismissive.",
      "Detached and indifferent.",
      "Optimistic and celebratory."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: Cautionary and critical. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW1"
  },
  {
    "id": "VR-VIEW06",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Walk into any modern emergency department and you will witness a quiet epidemic of defensive medicine: whole-body CT scans ordered for minor low-velocity fender-benders, serial troponins drawn on healthy twenty-somethings with musculoskeletal chest wall tenderness, and defensive hospital admissions driven not by clinical probability, but by fear of litigation. Defenders insist that exhaustive testing leaves no stone unturned. Yet every unnecessary scan exposes patients to ionizing radiation, triggers cascades of invasive biopsies for harmless \"incidentalomas,\" and drains finite healthcare resources away from genuinely critically ill patients. True clinical courage lies not in ordering every available test, but in exercising disciplined diagnostic restraint.",
    "prompt": "What is the author's primary stance on defensive testing in emergency departments?",
    "options": [
      "It should be mandatory for all patients under age 30.",
      "It is an essential safeguard against medical malpractice lawsuits.",
      "It is a harmful, resource-draining practice driven by fear rather than sound clinical judgment.",
      "It significantly reduces emergency department waiting times."
    ],
    "answer": 2,
    "explanation": "The author's language and argument best support: It is a harmful, resource-draining practice driven by fear rather than sound clinical judgment. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW2"
  },
  {
    "id": "VR-VIEW07",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Walk into any modern emergency department and you will witness a quiet epidemic of defensive medicine: whole-body CT scans ordered for minor low-velocity fender-benders, serial troponins drawn on healthy twenty-somethings with musculoskeletal chest wall tenderness, and defensive hospital admissions driven not by clinical probability, but by fear of litigation. Defenders insist that exhaustive testing leaves no stone unturned. Yet every unnecessary scan exposes patients to ionizing radiation, triggers cascades of invasive biopsies for harmless \"incidentalomas,\" and drains finite healthcare resources away from genuinely critically ill patients. True clinical courage lies not in ordering every available test, but in exercising disciplined diagnostic restraint.",
    "prompt": "How does the author counter the argument that exhaustive testing \"leaves no stone unturned\"?",
    "options": [
      "By arguing that lawyers never sue doctors who order whole-body CT scans.",
      "By claiming that incidentalomas are always malignant tumours.",
      "By pointing out that diagnostic tests are inexpensive and completely harmless.",
      "By detailing downstream patient harms, including radiation exposure and invasive follow-ups for incidental findings."
    ],
    "answer": 3,
    "explanation": "The author's language and argument best support: By detailing downstream patient harms, including radiation exposure and invasive follow-ups for incidental findings. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW2"
  },
  {
    "id": "VR-VIEW08",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Walk into any modern emergency department and you will witness a quiet epidemic of defensive medicine: whole-body CT scans ordered for minor low-velocity fender-benders, serial troponins drawn on healthy twenty-somethings with musculoskeletal chest wall tenderness, and defensive hospital admissions driven not by clinical probability, but by fear of litigation. Defenders insist that exhaustive testing leaves no stone unturned. Yet every unnecessary scan exposes patients to ionizing radiation, triggers cascades of invasive biopsies for harmless \"incidentalomas,\" and drains finite healthcare resources away from genuinely critically ill patients. True clinical courage lies not in ordering every available test, but in exercising disciplined diagnostic restraint.",
    "prompt": "What does the author regard as \"true clinical courage\"?",
    "options": [
      "Relying on clinical reasoning to withhold low-value tests despite medicolegal anxiety.",
      "Refusing to admit any patients to hospital wards overnight.",
      "Ignoring all abnormal troponin results in elderly patients.",
      "Ordering a whole-body CT scan for every trauma patient regardless of mechanism."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: Relying on clinical reasoning to withhold low-value tests despite medicolegal anxiety. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW2"
  },
  {
    "id": "VR-VIEW09",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Walk into any modern emergency department and you will witness a quiet epidemic of defensive medicine: whole-body CT scans ordered for minor low-velocity fender-benders, serial troponins drawn on healthy twenty-somethings with musculoskeletal chest wall tenderness, and defensive hospital admissions driven not by clinical probability, but by fear of litigation. Defenders insist that exhaustive testing leaves no stone unturned. Yet every unnecessary scan exposes patients to ionizing radiation, triggers cascades of invasive biopsies for harmless \"incidentalomas,\" and drains finite healthcare resources away from genuinely critically ill patients. True clinical courage lies not in ordering every available test, but in exercising disciplined diagnostic restraint.",
    "prompt": "Which rhetorical device does the author use in describing defensive medicine as a \"quiet epidemic\"?",
    "options": [
      "Metaphor framing over-investigation as a widespread pathology harming the health system.",
      "Literal epidemiological reporting of an infectious outbreak.",
      "Statistical proof that CT scans cause bacterial infections.",
      "Humor intended to trivialize patient safety."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: Metaphor framing over-investigation as a widespread pathology harming the health system. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW2"
  },
  {
    "id": "VR-VIEW10",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "Walk into any modern emergency department and you will witness a quiet epidemic of defensive medicine: whole-body CT scans ordered for minor low-velocity fender-benders, serial troponins drawn on healthy twenty-somethings with musculoskeletal chest wall tenderness, and defensive hospital admissions driven not by clinical probability, but by fear of litigation. Defenders insist that exhaustive testing leaves no stone unturned. Yet every unnecessary scan exposes patients to ionizing radiation, triggers cascades of invasive biopsies for harmless \"incidentalomas,\" and drains finite healthcare resources away from genuinely critically ill patients. True clinical courage lies not in ordering every available test, but in exercising disciplined diagnostic restraint.",
    "prompt": "Who is the author's implied audience?",
    "options": [
      "Medical students, clinicians, and healthcare policymakers.",
      "Personal injury lawyers seeking malpractice clients.",
      "Manufacturers of CT scanning hardware.",
      "Patients demanding unnecessary blood tests."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: Medical students, clinicians, and healthcare policymakers. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW2"
  },
  {
    "id": "VR-VIEW11",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For generations, medical culture romanticized self-neglect as a badge of professional devotion: skipping meals, suppressing bathroom breaks, and boasting about surviving 36-hour hospital calls on black coffee. Whenever work-hour restrictions are proposed, traditionalists lament that younger trainees lack \"resilience\" and \"continuity of care.\" This nostalgia is both scientifically bankrupt and ethically indefensible. Decades of sleep-medicine research prove that 24 hours of sustained wakefulness impairs cognitive performance to the same degree as a blood alcohol concentration of 0.10%—well above the legal driving limit. No patient would knowingly consent to surgery performed by an intoxicated surgeon, yet hospitals routinely normalize the cognitive equivalent through gruelling rotas.",
    "prompt": "How does the author view traditionalists who oppose work-hour limits in the name of \"resilience\"?",
    "options": [
      "Neutrally, presenting their view as equally valid to sleep-medicine evidence.",
      "Respectfully, acknowledging their superior clinical stamina.",
      "Critically, dismissing their nostalgia as unscientific and ethically dangerous to patients.",
      "Sympathetically, agreeing that continuity of care requires 36-hour shifts."
    ],
    "answer": 2,
    "explanation": "The author's language and argument best support: Critically, dismissing their nostalgia as unscientific and ethically dangerous to patients. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW3"
  },
  {
    "id": "VR-VIEW12",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For generations, medical culture romanticized self-neglect as a badge of professional devotion: skipping meals, suppressing bathroom breaks, and boasting about surviving 36-hour hospital calls on black coffee. Whenever work-hour restrictions are proposed, traditionalists lament that younger trainees lack \"resilience\" and \"continuity of care.\" This nostalgia is both scientifically bankrupt and ethically indefensible. Decades of sleep-medicine research prove that 24 hours of sustained wakefulness impairs cognitive performance to the same degree as a blood alcohol concentration of 0.10%—well above the legal driving limit. No patient would knowingly consent to surgery performed by an intoxicated surgeon, yet hospitals routinely normalize the cognitive equivalent through gruelling rotas.",
    "prompt": "Why does the author compare 24 hours of wakefulness to a 0.10% blood alcohol concentration?",
    "options": [
      "To argue that breathalyzer tests should replace medical licensing exams.",
      "To prove that black coffee reverses the effects of alcohol.",
      "To accuse tired junior doctors of drinking alcohol during night shifts.",
      "To demonstrate vividly that severe fatigue impairs clinical safety just as much as legal intoxication."
    ],
    "answer": 3,
    "explanation": "The author's language and argument best support: To demonstrate vividly that severe fatigue impairs clinical safety just as much as legal intoxication. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW3"
  },
  {
    "id": "VR-VIEW13",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For generations, medical culture romanticized self-neglect as a badge of professional devotion: skipping meals, suppressing bathroom breaks, and boasting about surviving 36-hour hospital calls on black coffee. Whenever work-hour restrictions are proposed, traditionalists lament that younger trainees lack \"resilience\" and \"continuity of care.\" This nostalgia is both scientifically bankrupt and ethically indefensible. Decades of sleep-medicine research prove that 24 hours of sustained wakefulness impairs cognitive performance to the same degree as a blood alcohol concentration of 0.10%—well above the legal driving limit. No patient would knowingly consent to surgery performed by an intoxicated surgeon, yet hospitals routinely normalize the cognitive equivalent through gruelling rotas.",
    "prompt": "What is the author's main conclusion?",
    "options": [
      "Romanticizing extreme sleep deprivation harms patient safety and must be replaced by evidence-based rota limits.",
      "Surgeons should never work more than 4 hours per day.",
      "Continuity of care has zero value in modern hospital medicine.",
      "Junior doctors should receive free coffee during overnight shifts."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: Romanticizing extreme sleep deprivation harms patient safety and must be replaced by evidence-based rota limits. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW3"
  },
  {
    "id": "VR-VIEW14",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For generations, medical culture romanticized self-neglect as a badge of professional devotion: skipping meals, suppressing bathroom breaks, and boasting about surviving 36-hour hospital calls on black coffee. Whenever work-hour restrictions are proposed, traditionalists lament that younger trainees lack \"resilience\" and \"continuity of care.\" This nostalgia is both scientifically bankrupt and ethically indefensible. Decades of sleep-medicine research prove that 24 hours of sustained wakefulness impairs cognitive performance to the same degree as a blood alcohol concentration of 0.10%—well above the legal driving limit. No patient would knowingly consent to surgery performed by an intoxicated surgeon, yet hospitals routinely normalize the cognitive equivalent through gruelling rotas.",
    "prompt": "The author's characterization of medical culture's attitude toward self-neglect is best described as:",
    "options": [
      "Admiring of historical sacrifice.",
      "Condemning a toxic norm that equates exhaustion with virtue.",
      "Indifferent to trainee working conditions.",
      "Supportive of voluntary 36-hour shifts for senior consultants."
    ],
    "answer": 1,
    "explanation": "The author's language and argument best support: Condemning a toxic norm that equates exhaustion with virtue. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW3"
  },
  {
    "id": "VR-VIEW15",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For generations, medical culture romanticized self-neglect as a badge of professional devotion: skipping meals, suppressing bathroom breaks, and boasting about surviving 36-hour hospital calls on black coffee. Whenever work-hour restrictions are proposed, traditionalists lament that younger trainees lack \"resilience\" and \"continuity of care.\" This nostalgia is both scientifically bankrupt and ethically indefensible. Decades of sleep-medicine research prove that 24 hours of sustained wakefulness impairs cognitive performance to the same degree as a blood alcohol concentration of 0.10%—well above the legal driving limit. No patient would knowingly consent to surgery performed by an intoxicated surgeon, yet hospitals routinely normalize the cognitive equivalent through gruelling rotas.",
    "prompt": "Which assumption underlies the author's final sentence?",
    "options": [
      "Patient safety ethical standards should apply consistently regardless of whether cognitive impairment stems from alcohol or sleep loss.",
      "Patients prefer being operated on by sleep-deprived trainees.",
      "Blood alcohol testing is inaccurate after 24 hours of wakefulness.",
      "Hospitals deliberately intoxicate surgical staff."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: Patient safety ethical standards should apply consistently regardless of whether cognitive impairment stems from alcohol or sleep loss. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW3"
  },
  {
    "id": "VR-VIEW16",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For £99 and a tube of saliva, direct-to-consumer (DTC) genetic companies promise customers a crystal ball into their medical destiny, spitting out polygenic risk scores for everything from Alzheimer's disease to atrial fibrillation. While marketed as empowering preventive medicine, these commercial reports frequently sow unwarranted panic or false reassurance. Most consumer chips genotype only a tiny fraction of known pathogenic variants—missing over 80% of BRCA1/2 mutations in non-European populations—yet customers routinely interpret a \"negative\" report as a clean bill of health, skipping vital clinical screening. Conversely, ambiguous low-penetrance variants flood primary care clinics with anxious \"worried well\" patients demanding expensive specialist workups.",
    "prompt": "What is the author's overall assessment of direct-to-consumer genetic health reports?",
    "options": [
      "They have successfully eliminated late-stage breast cancer diagnoses.",
      "They are a reliable, low-cost substitute for clinical genetic counselling.",
      "They are flawed, potentially misleading products that burden public healthcare systems while misinforming consumers.",
      "They are most accurate in patients of non-European ancestry."
    ],
    "answer": 2,
    "explanation": "The author's language and argument best support: They are flawed, potentially misleading products that burden public healthcare systems while misinforming consumers. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW4"
  },
  {
    "id": "VR-VIEW17",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For £99 and a tube of saliva, direct-to-consumer (DTC) genetic companies promise customers a crystal ball into their medical destiny, spitting out polygenic risk scores for everything from Alzheimer's disease to atrial fibrillation. While marketed as empowering preventive medicine, these commercial reports frequently sow unwarranted panic or false reassurance. Most consumer chips genotype only a tiny fraction of known pathogenic variants—missing over 80% of BRCA1/2 mutations in non-European populations—yet customers routinely interpret a \"negative\" report as a clean bill of health, skipping vital clinical screening. Conversely, ambiguous low-penetrance variants flood primary care clinics with anxious \"worried well\" patients demanding expensive specialist workups.",
    "prompt": "Why does the author use the phrase \"a crystal ball into their medical destiny\"?",
    "options": [
      "To argue that genetic testing is forbidden by medical ethics.",
      "To suggest that fortune-telling is more accurate than DNA sequencing.",
      "To praise the predictive precision of polygenic risk scores.",
      "To satirize the exaggerated, pseudo-mystical marketing claims of commercial testing firms."
    ],
    "answer": 3,
    "explanation": "The author's language and argument best support: To satirize the exaggerated, pseudo-mystical marketing claims of commercial testing firms. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW4"
  },
  {
    "id": "VR-VIEW18",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For £99 and a tube of saliva, direct-to-consumer (DTC) genetic companies promise customers a crystal ball into their medical destiny, spitting out polygenic risk scores for everything from Alzheimer's disease to atrial fibrillation. While marketed as empowering preventive medicine, these commercial reports frequently sow unwarranted panic or false reassurance. Most consumer chips genotype only a tiny fraction of known pathogenic variants—missing over 80% of BRCA1/2 mutations in non-European populations—yet customers routinely interpret a \"negative\" report as a clean bill of health, skipping vital clinical screening. Conversely, ambiguous low-penetrance variants flood primary care clinics with anxious \"worried well\" patients demanding expensive specialist workups.",
    "prompt": "What dual harm does the author attribute to DTC genetic reports?",
    "options": [
      "False reassurance leading patients to skip screening, alongside false alarms driving unnecessary clinic visits.",
      "Breach of patient DNA privacy and mandatory life insurance bans.",
      "Over-diagnosis of infectious diseases and antibiotic resistance.",
      "High financial cost to insurers and painful blood draws."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: False reassurance leading patients to skip screening, alongside false alarms driving unnecessary clinic visits. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW4"
  },
  {
    "id": "VR-VIEW19",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For £99 and a tube of saliva, direct-to-consumer (DTC) genetic companies promise customers a crystal ball into their medical destiny, spitting out polygenic risk scores for everything from Alzheimer's disease to atrial fibrillation. While marketed as empowering preventive medicine, these commercial reports frequently sow unwarranted panic or false reassurance. Most consumer chips genotype only a tiny fraction of known pathogenic variants—missing over 80% of BRCA1/2 mutations in non-European populations—yet customers routinely interpret a \"negative\" report as a clean bill of health, skipping vital clinical screening. Conversely, ambiguous low-penetrance variants flood primary care clinics with anxious \"worried well\" patients demanding expensive specialist workups.",
    "prompt": "Why does the author highlight that consumer chips miss over 80% of BRCA1/2 mutations in non-European populations?",
    "options": [
      "To show that commercial tests are particularly hazardous for underrepresented ethnic groups who may falsely believe they carry no risk.",
      "To prove that BRCA1/2 mutations do not cause cancer in non-European populations.",
      "To argue that saliva samples cannot extract human DNA.",
      "To recommend that only European customers buy £99 genetic kits."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: To show that commercial tests are particularly hazardous for underrepresented ethnic groups who may falsely believe they carry no risk. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW4"
  },
  {
    "id": "VR-VIEW20",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For £99 and a tube of saliva, direct-to-consumer (DTC) genetic companies promise customers a crystal ball into their medical destiny, spitting out polygenic risk scores for everything from Alzheimer's disease to atrial fibrillation. While marketed as empowering preventive medicine, these commercial reports frequently sow unwarranted panic or false reassurance. Most consumer chips genotype only a tiny fraction of known pathogenic variants—missing over 80% of BRCA1/2 mutations in non-European populations—yet customers routinely interpret a \"negative\" report as a clean bill of health, skipping vital clinical screening. Conversely, ambiguous low-penetrance variants flood primary care clinics with anxious \"worried well\" patients demanding expensive specialist workups.",
    "prompt": "What would the author likely support regarding genetic risk testing?",
    "options": [
      "Conducting targeted genetic testing within regulated clinical pathways accompanied by professional genetic counselling.",
      "Making £99 saliva kits mandatory for all high school students.",
      "Abolishing all clinical cancer screening programs in favour of home DNA kits.",
      "Prohibiting primary care doctors from discussing genetics with patients."
    ],
    "answer": 0,
    "explanation": "The author's language and argument best support: Conducting targeted genetic testing within regulated clinical pathways accompanied by professional genetic counselling. The alternatives misrepresent the author's position or introduce a claim not made.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "VIEW4"
  },
  {
    "id": "VR-P01-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "In 1847, Hungarian physician Ignaz Semmelweis was appointed assistant to the director of the First Obstetrical Clinic at the Vienna General Hospital. At the time, the hospital operated two separate maternity divisions: the First Clinic, staffed by medical students and physicians, and the Second Clinic, staffed exclusively by midwives. Semmelweis was troubled by a stark disparity in maternal mortality from puerperal fever, commonly known as childbed fever. Between 1841 and 1846, the First Clinic recorded an average mortality rate of nearly 10 percent, occasionally spiking above 18 percent, whereas the Second Clinic consistently maintained a rate below 4 percent.\nContemporaries attributed this discrepancy to atmospheric miasmas, overcrowding, or even psychological terror induced in women by the sight of a priest administering last rites to dying patients. Semmelweis systematically eliminated these hypotheses, noting that the Second Clinic was actually more overcrowded than the first. The decisive breakthrough occurred after a close colleague, Jakob Kolletschka, died from a systemic infection after accidentally being pricked by a student’s scalpel during an autopsy. Semmelweis recognized that Kolletschka’s pathology mirrored that of women dying from puerperal fever. He deduced that medical students, who routinely walked directly from the dissecting room to the delivery ward, were carrying \"cadaverous particles\" on their hands.\nIn May 1847, Semmelweis instituted a mandatory policy requiring all staff and students to scrub their hands and instruments in a chlorinated lime solution before examining patients. Within months, mortality in the First Clinic plummeted to 1.27 percent, matching the midwives' clinic. Despite this empirical triumph, the Viennese medical establishment rejected his findings. Senior physicians took offence at the implication that their own unwashed hands were killing patients, and Semmelweis delayed publishing his data until 1861, by which time his combative tone had alienated potential allies.",
    "prompt": "Which of the following best explains why Semmelweis rejected overcrowding as the primary cause of higher mortality in the First Clinic?",
    "options": [
      "Overcrowding was shown to affect only patients treated by midwives rather than medical students.",
      "Both maternity clinics admitted an identical number of patients each month.",
      "Mortality rates in the First Clinic were highest during months when admissions were lowest.",
      "The Second Clinic experienced greater overcrowding yet maintained a significantly lower mortality rate."
    ],
    "answer": 3,
    "explanation": "Paragraph 2 explicitly states that Semmelweis ruled out overcrowding because \"the Second Clinic was actually more overcrowded than the first,\" yet had much lower mortality.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY1"
  },
  {
    "id": "VR-P01-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "In 1847, Hungarian physician Ignaz Semmelweis was appointed assistant to the director of the First Obstetrical Clinic at the Vienna General Hospital. At the time, the hospital operated two separate maternity divisions: the First Clinic, staffed by medical students and physicians, and the Second Clinic, staffed exclusively by midwives. Semmelweis was troubled by a stark disparity in maternal mortality from puerperal fever, commonly known as childbed fever. Between 1841 and 1846, the First Clinic recorded an average mortality rate of nearly 10 percent, occasionally spiking above 18 percent, whereas the Second Clinic consistently maintained a rate below 4 percent.\nContemporaries attributed this discrepancy to atmospheric miasmas, overcrowding, or even psychological terror induced in women by the sight of a priest administering last rites to dying patients. Semmelweis systematically eliminated these hypotheses, noting that the Second Clinic was actually more overcrowded than the first. The decisive breakthrough occurred after a close colleague, Jakob Kolletschka, died from a systemic infection after accidentally being pricked by a student’s scalpel during an autopsy. Semmelweis recognized that Kolletschka’s pathology mirrored that of women dying from puerperal fever. He deduced that medical students, who routinely walked directly from the dissecting room to the delivery ward, were carrying \"cadaverous particles\" on their hands.\nIn May 1847, Semmelweis instituted a mandatory policy requiring all staff and students to scrub their hands and instruments in a chlorinated lime solution before examining patients. Within months, mortality in the First Clinic plummeted to 1.27 percent, matching the midwives' clinic. Despite this empirical triumph, the Viennese medical establishment rejected his findings. Senior physicians took offence at the implication that their own unwashed hands were killing patients, and Semmelweis delayed publishing his data until 1861, by which time his combative tone had alienated potential allies.",
    "prompt": "According to the passage, what event directly prompted Semmelweis to connect autopsies with puerperal fever?",
    "options": [
      "The refusal of medical students to wash their instruments before entering the dissecting room.",
      "The discovery of bacterial pathogens under a microscope by Viennese pathologists.",
      "The sudden spike in First Clinic mortality rates above 18 percent in 1846.",
      "The fatal infection of Jakob Kolletschka following an accidental scalpel wound during a post-mortem examination."
    ],
    "answer": 3,
    "explanation": "Paragraph 2 explains that the death of Jakob Kolletschka from a scalpel prick during an autopsy mirrored puerperal fever pathology, leading Semmelweis to link cadaverous particles to the ward.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY1"
  },
  {
    "id": "VR-P01-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "In 1847, Hungarian physician Ignaz Semmelweis was appointed assistant to the director of the First Obstetrical Clinic at the Vienna General Hospital. At the time, the hospital operated two separate maternity divisions: the First Clinic, staffed by medical students and physicians, and the Second Clinic, staffed exclusively by midwives. Semmelweis was troubled by a stark disparity in maternal mortality from puerperal fever, commonly known as childbed fever. Between 1841 and 1846, the First Clinic recorded an average mortality rate of nearly 10 percent, occasionally spiking above 18 percent, whereas the Second Clinic consistently maintained a rate below 4 percent.\nContemporaries attributed this discrepancy to atmospheric miasmas, overcrowding, or even psychological terror induced in women by the sight of a priest administering last rites to dying patients. Semmelweis systematically eliminated these hypotheses, noting that the Second Clinic was actually more overcrowded than the first. The decisive breakthrough occurred after a close colleague, Jakob Kolletschka, died from a systemic infection after accidentally being pricked by a student’s scalpel during an autopsy. Semmelweis recognized that Kolletschka’s pathology mirrored that of women dying from puerperal fever. He deduced that medical students, who routinely walked directly from the dissecting room to the delivery ward, were carrying \"cadaverous particles\" on their hands.\nIn May 1847, Semmelweis instituted a mandatory policy requiring all staff and students to scrub their hands and instruments in a chlorinated lime solution before examining patients. Within months, mortality in the First Clinic plummeted to 1.27 percent, matching the midwives' clinic. Despite this empirical triumph, the Viennese medical establishment rejected his findings. Senior physicians took offence at the implication that their own unwashed hands were killing patients, and Semmelweis delayed publishing his data until 1861, by which time his combative tone had alienated potential allies.",
    "prompt": "Based on the passage, why did the Viennese medical establishment resist Semmelweis's chlorinated lime protocol?",
    "options": [
      "Senior doctors resented the suggestion that they were personally responsible for patient deaths, exacerbated by Semmelweis's abrasive communication.",
      "Statistical records from 1847 showed that mortality in the First Clinic remained higher than in the Second Clinic.",
      "Semmelweis refused to allow physicians in the Second Clinic to adopt the handwashing policy.",
      "Chlorinated lime caused severe chemical burns on the hands of physicians and students."
    ],
    "answer": 0,
    "explanation": "Paragraph 3 notes that senior doctors took offence at being blamed for patient deaths and were alienated by Semmelweis's combative tone.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY1"
  },
  {
    "id": "VR-P01-04",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "In 1847, Hungarian physician Ignaz Semmelweis was appointed assistant to the director of the First Obstetrical Clinic at the Vienna General Hospital. At the time, the hospital operated two separate maternity divisions: the First Clinic, staffed by medical students and physicians, and the Second Clinic, staffed exclusively by midwives. Semmelweis was troubled by a stark disparity in maternal mortality from puerperal fever, commonly known as childbed fever. Between 1841 and 1846, the First Clinic recorded an average mortality rate of nearly 10 percent, occasionally spiking above 18 percent, whereas the Second Clinic consistently maintained a rate below 4 percent.\nContemporaries attributed this discrepancy to atmospheric miasmas, overcrowding, or even psychological terror induced in women by the sight of a priest administering last rites to dying patients. Semmelweis systematically eliminated these hypotheses, noting that the Second Clinic was actually more overcrowded than the first. The decisive breakthrough occurred after a close colleague, Jakob Kolletschka, died from a systemic infection after accidentally being pricked by a student’s scalpel during an autopsy. Semmelweis recognized that Kolletschka’s pathology mirrored that of women dying from puerperal fever. He deduced that medical students, who routinely walked directly from the dissecting room to the delivery ward, were carrying \"cadaverous particles\" on their hands.\nIn May 1847, Semmelweis instituted a mandatory policy requiring all staff and students to scrub their hands and instruments in a chlorinated lime solution before examining patients. Within months, mortality in the First Clinic plummeted to 1.27 percent, matching the midwives' clinic. Despite this empirical triumph, the Viennese medical establishment rejected his findings. Senior physicians took offence at the implication that their own unwashed hands were killing patients, and Semmelweis delayed publishing his data until 1861, by which time his combative tone had alienated potential allies.",
    "prompt": "Which inference is best supported by the passage?",
    "options": [
      "Staff routines may have contributed to the different mortality rates.",
      "Semmelweis published his complete statistical findings immediately after mortality dropped in late 1847.",
      "The presence of a priest on the ward was the primary psychological trigger for childbed fever.",
      "Puerperal fever was completely eradicated across Europe before 1861."
    ],
    "answer": 0,
    "explanation": "The passage links the first clinic's staff routines and mortality without proving that no midwife ever performed an autopsy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY1"
  },
  {
    "id": "VR-P02-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "For decades, clinical trial methodology has treated the placebo effect as an inconvenient statistical baseline—a psychological artefact that novel pharmaceuticals must outperform to prove biological efficacy. Conventional wisdom held that placebos rely entirely on deception: a patient must believe an inert sugar pill contains an active compound for symptom relief to occur. However, a growing body of neurobiological research suggests that placebo responses are driven by measurable neurochemical cascades, including the release of endogenous opioids and dopamine, triggered by classical conditioning and the therapeutic ritual of clinical care.\nTo test whether deception is strictly necessary, researchers led by Ted Kaptchuk conducted a series of randomized controlled trials using \"open-label placebos\" (OLPs), in which patients were explicitly informed that their pills contained no active medication. In a landmark study on irritable bowel syndrome (IBS), participants were divided into a no-treatment control group and an OLP group. Patients in the OLP arm were told that placebo pills are inert substances that have been shown in rigorous studies to produce significant self-healing responses through mind-body conditioning. Remarkably, after three weeks, 59 percent of patients in the open-label placebo group reported adequate symptom relief, compared to just 35 percent in the no-treatment group.\nCritics caution that open-label placebos are unlikely to shrink tumours or lower cholesterol, as their benefits appear restricted to subjectively experienced symptoms such as chronic pain, fatigue, and nausea. Nevertheless, these findings challenge traditional medical ethics. If honest placebos can harness conditioned physiological responses without violating patient autonomy through deception, clinicians may eventually integrate transparent placebo regimens to reduce reliance on high-dose analgesics.",
    "prompt": "What was the traditional assumption about placebos that Kaptchuk's research sought to challenge?",
    "options": [
      "Open-label placebos can cure structural diseases such as malignant tumours.",
      "Placebos are more effective than active pharmaceuticals for treating chronic pain.",
      "Patients can only experience a placebo response if they are deceived into believing the treatment is active.",
      "Endogenous opioids are released only when a patient receives an active analgesic."
    ],
    "answer": 2,
    "explanation": "Paragraph 1 explains conventional wisdom assumed placebos required deception so the patient believed the pill was active, which Kaptchuk's open-label trials challenged.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY2"
  },
  {
    "id": "VR-P02-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "For decades, clinical trial methodology has treated the placebo effect as an inconvenient statistical baseline—a psychological artefact that novel pharmaceuticals must outperform to prove biological efficacy. Conventional wisdom held that placebos rely entirely on deception: a patient must believe an inert sugar pill contains an active compound for symptom relief to occur. However, a growing body of neurobiological research suggests that placebo responses are driven by measurable neurochemical cascades, including the release of endogenous opioids and dopamine, triggered by classical conditioning and the therapeutic ritual of clinical care.\nTo test whether deception is strictly necessary, researchers led by Ted Kaptchuk conducted a series of randomized controlled trials using \"open-label placebos\" (OLPs), in which patients were explicitly informed that their pills contained no active medication. In a landmark study on irritable bowel syndrome (IBS), participants were divided into a no-treatment control group and an OLP group. Patients in the OLP arm were told that placebo pills are inert substances that have been shown in rigorous studies to produce significant self-healing responses through mind-body conditioning. Remarkably, after three weeks, 59 percent of patients in the open-label placebo group reported adequate symptom relief, compared to just 35 percent in the no-treatment group.\nCritics caution that open-label placebos are unlikely to shrink tumours or lower cholesterol, as their benefits appear restricted to subjectively experienced symptoms such as chronic pain, fatigue, and nausea. Nevertheless, these findings challenge traditional medical ethics. If honest placebos can harness conditioned physiological responses without violating patient autonomy through deception, clinicians may eventually integrate transparent placebo regimens to reduce reliance on high-dose analgesics.",
    "prompt": "In the IBS trial described in the passage, what happened to participants in the open-label placebo group?",
    "options": [
      "They experienced higher rates of symptom relief than patients receiving standard prescription IBS drugs.",
      "They were unaware of which treatment arm they had been assigned to until the study concluded.",
      "They were told their pills contained a low dose of an experimental IBS medication.",
      "Nearly three-fifths reported adequate symptom relief after three weeks, outperforming the no-treatment group."
    ],
    "answer": 3,
    "explanation": "Paragraph 2 reports that 59% (nearly three-fifths) of OLP patients had adequate relief vs. 35% in the no-treatment group.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY2"
  },
  {
    "id": "VR-P02-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "For decades, clinical trial methodology has treated the placebo effect as an inconvenient statistical baseline—a psychological artefact that novel pharmaceuticals must outperform to prove biological efficacy. Conventional wisdom held that placebos rely entirely on deception: a patient must believe an inert sugar pill contains an active compound for symptom relief to occur. However, a growing body of neurobiological research suggests that placebo responses are driven by measurable neurochemical cascades, including the release of endogenous opioids and dopamine, triggered by classical conditioning and the therapeutic ritual of clinical care.\nTo test whether deception is strictly necessary, researchers led by Ted Kaptchuk conducted a series of randomized controlled trials using \"open-label placebos\" (OLPs), in which patients were explicitly informed that their pills contained no active medication. In a landmark study on irritable bowel syndrome (IBS), participants were divided into a no-treatment control group and an OLP group. Patients in the OLP arm were told that placebo pills are inert substances that have been shown in rigorous studies to produce significant self-healing responses through mind-body conditioning. Remarkably, after three weeks, 59 percent of patients in the open-label placebo group reported adequate symptom relief, compared to just 35 percent in the no-treatment group.\nCritics caution that open-label placebos are unlikely to shrink tumours or lower cholesterol, as their benefits appear restricted to subjectively experienced symptoms such as chronic pain, fatigue, and nausea. Nevertheless, these findings challenge traditional medical ethics. If honest placebos can harness conditioned physiological responses without violating patient autonomy through deception, clinicians may eventually integrate transparent placebo regimens to reduce reliance on high-dose analgesics.",
    "prompt": "According to the passage, what is a key limitation of open-label placebos?",
    "options": [
      "Their therapeutic effects appear confined to subjective symptoms rather than objective pathological markers.",
      "They require patients to undergo several weeks of painful conditioning before any benefit emerges.",
      "They are ineffective for patients suffering from nausea or chronic fatigue.",
      "They violate patient autonomy because patients cannot give informed consent to inert treatments."
    ],
    "answer": 0,
    "explanation": "Paragraph 3 explicitly states that open-label placebos \"appear restricted to subjectively experienced symptoms\" and are unlikely to shrink tumours or lower cholesterol.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY2"
  },
  {
    "id": "VR-P02-04",
    "section": "VR",
    "topic": "Author's viewpoint",
    "stimulus": "For decades, clinical trial methodology has treated the placebo effect as an inconvenient statistical baseline—a psychological artefact that novel pharmaceuticals must outperform to prove biological efficacy. Conventional wisdom held that placebos rely entirely on deception: a patient must believe an inert sugar pill contains an active compound for symptom relief to occur. However, a growing body of neurobiological research suggests that placebo responses are driven by measurable neurochemical cascades, including the release of endogenous opioids and dopamine, triggered by classical conditioning and the therapeutic ritual of clinical care.\nTo test whether deception is strictly necessary, researchers led by Ted Kaptchuk conducted a series of randomized controlled trials using \"open-label placebos\" (OLPs), in which patients were explicitly informed that their pills contained no active medication. In a landmark study on irritable bowel syndrome (IBS), participants were divided into a no-treatment control group and an OLP group. Patients in the OLP arm were told that placebo pills are inert substances that have been shown in rigorous studies to produce significant self-healing responses through mind-body conditioning. Remarkably, after three weeks, 59 percent of patients in the open-label placebo group reported adequate symptom relief, compared to just 35 percent in the no-treatment group.\nCritics caution that open-label placebos are unlikely to shrink tumours or lower cholesterol, as their benefits appear restricted to subjectively experienced symptoms such as chronic pain, fatigue, and nausea. Nevertheless, these findings challenge traditional medical ethics. If honest placebos can harness conditioned physiological responses without violating patient autonomy through deception, clinicians may eventually integrate transparent placebo regimens to reduce reliance on high-dose analgesics.",
    "prompt": "Which of the following best describes the author's tone regarding the clinical potential of open-label placebos?",
    "options": [
      "Dismissive and sceptical of any neurobiological basis for placebo responses.",
      "Cautiously optimistic about their ethical use as an adjunct for subjective symptoms.",
      "Convinced that open-label placebos will soon replace all conventional painkillers.",
      "Indifferent to the ethical implications of deceptive prescribing."
    ],
    "answer": 1,
    "explanation": "The author notes both limitations (won't shrink tumours) and ethical clinical promise (reducing reliance on high-dose analgesics without deception)—a balanced, cautiously optimistic tone.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY2"
  },
  {
    "id": "VR-P03-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Human physiology is governed by an endogenous circadian clock located in the suprachiasmatic nucleus (SCN) of the hypothalamus, which synchronizes peripheral clocks in the liver, kidneys, and cardiovascular system to a roughly 24-hour light-dark cycle. Because hepatic enzyme activity, renal glomerular filtration, and target receptor expression fluctuate predictably across the day and night, the timing of drug administration can profoundly alter both therapeutic efficacy and toxicity—a discipline known as chronopharmacology.\nConsider statins, which inhibit HMG-CoA reductase, the rate-limiting enzyme in hepatic cholesterol synthesis. Because endogenous cholesterol production peaks during overnight fasting hours, short-acting statins such as simvastatin achieve significantly greater reductions in low-density lipoprotein (LDL) cholesterol when taken in the evening rather than the morning. Longer-acting statins like atorvastatin, however, maintain therapeutic plasma concentrations across a full 24-hour period, rendering the time of dosing clinically negligible.\nChronopharmacology also plays a critical role in oncology. Rapidly dividing healthy cells in the bone marrow and gastrointestinal mucosa exhibit distinct circadian peaks in DNA synthesis, whereas many malignant tumours lose synchronized circadian rhythmicity. Clinical trials in metastatic colorectal cancer have demonstrated that administering oxaliplatin and 5-fluorouracil via programmable infusion pumps timed to peak during nocturnal hours—when healthy mucosal cells are relatively quiescent—reduces severe mucositis fivefold compared to constant-rate infusions. Despite compelling evidence, chronotherapy remains underutilized in routine hospital practice, largely because rigid nursing shift schedules and standardized medication rounds prioritize administrative convenience over biological timing.",
    "prompt": "Why does evening dosing improve the efficacy of simvastatin compared to morning dosing?",
    "options": [
      "Renal glomerular filtration ceases completely during overnight sleep.",
      "Simvastatin is degraded by stomach acid when taken alongside morning meals.",
      "Hepatic cholesterol synthesis peaks overnight, aligning with simvastatin's short duration of action.",
      "Atorvastatin blocks HMG-CoA reductase only during daylight hours."
    ],
    "answer": 2,
    "explanation": "Paragraph 2 states endogenous cholesterol synthesis peaks overnight, so short-acting simvastatin works significantly better when dosed in the evening.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY3"
  },
  {
    "id": "VR-P03-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Human physiology is governed by an endogenous circadian clock located in the suprachiasmatic nucleus (SCN) of the hypothalamus, which synchronizes peripheral clocks in the liver, kidneys, and cardiovascular system to a roughly 24-hour light-dark cycle. Because hepatic enzyme activity, renal glomerular filtration, and target receptor expression fluctuate predictably across the day and night, the timing of drug administration can profoundly alter both therapeutic efficacy and toxicity—a discipline known as chronopharmacology.\nConsider statins, which inhibit HMG-CoA reductase, the rate-limiting enzyme in hepatic cholesterol synthesis. Because endogenous cholesterol production peaks during overnight fasting hours, short-acting statins such as simvastatin achieve significantly greater reductions in low-density lipoprotein (LDL) cholesterol when taken in the evening rather than the morning. Longer-acting statins like atorvastatin, however, maintain therapeutic plasma concentrations across a full 24-hour period, rendering the time of dosing clinically negligible.\nChronopharmacology also plays a critical role in oncology. Rapidly dividing healthy cells in the bone marrow and gastrointestinal mucosa exhibit distinct circadian peaks in DNA synthesis, whereas many malignant tumours lose synchronized circadian rhythmicity. Clinical trials in metastatic colorectal cancer have demonstrated that administering oxaliplatin and 5-fluorouracil via programmable infusion pumps timed to peak during nocturnal hours—when healthy mucosal cells are relatively quiescent—reduces severe mucositis fivefold compared to constant-rate infusions. Despite compelling evidence, chronotherapy remains underutilized in routine hospital practice, largely because rigid nursing shift schedules and standardized medication rounds prioritize administrative convenience over biological timing.",
    "prompt": "How does chronotherapy reduce gastrointestinal toxicity during colorectal cancer chemotherapy?",
    "options": [
      "It accelerates the circadian clock of malignant tumours so that they enter a dormant state.",
      "It uses constant-rate infusion pumps to prevent sudden spikes in plasma drug concentration.",
      "It lowers the total cumulative dose of oxaliplatin delivered to the patient over the treatment cycle.",
      "It times drug delivery to coincide with periods when healthy mucosal cells are dividing slowly, while tumour cells remain vulnerable."
    ],
    "answer": 3,
    "explanation": "Paragraph 3 explains that nocturnal infusion coincides with quiescence in healthy mucosal cells while malignant cells remain sensitive, cutting severe mucositis fivefold.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY3"
  },
  {
    "id": "VR-P03-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Human physiology is governed by an endogenous circadian clock located in the suprachiasmatic nucleus (SCN) of the hypothalamus, which synchronizes peripheral clocks in the liver, kidneys, and cardiovascular system to a roughly 24-hour light-dark cycle. Because hepatic enzyme activity, renal glomerular filtration, and target receptor expression fluctuate predictably across the day and night, the timing of drug administration can profoundly alter both therapeutic efficacy and toxicity—a discipline known as chronopharmacology.\nConsider statins, which inhibit HMG-CoA reductase, the rate-limiting enzyme in hepatic cholesterol synthesis. Because endogenous cholesterol production peaks during overnight fasting hours, short-acting statins such as simvastatin achieve significantly greater reductions in low-density lipoprotein (LDL) cholesterol when taken in the evening rather than the morning. Longer-acting statins like atorvastatin, however, maintain therapeutic plasma concentrations across a full 24-hour period, rendering the time of dosing clinically negligible.\nChronopharmacology also plays a critical role in oncology. Rapidly dividing healthy cells in the bone marrow and gastrointestinal mucosa exhibit distinct circadian peaks in DNA synthesis, whereas many malignant tumours lose synchronized circadian rhythmicity. Clinical trials in metastatic colorectal cancer have demonstrated that administering oxaliplatin and 5-fluorouracil via programmable infusion pumps timed to peak during nocturnal hours—when healthy mucosal cells are relatively quiescent—reduces severe mucositis fivefold compared to constant-rate infusions. Despite compelling evidence, chronotherapy remains underutilized in routine hospital practice, largely because rigid nursing shift schedules and standardized medication rounds prioritize administrative convenience over biological timing.",
    "prompt": "According to the passage, what is the main barrier preventing widespread adoption of chronopharmacology in hospitals?",
    "options": [
      "Inconclusive clinical trial results showing no reduction in drug side effects.",
      "Institutional reliance on standardized ward routines and fixed nursing schedules.",
      "The high cost of long-acting medications compared to short-acting alternatives.",
      "A lack of programmable infusion pumps capable of delivering nocturnal doses."
    ],
    "answer": 1,
    "explanation": "The final sentence states that rigid nursing shift schedules and standardized ward rounds prioritize administrative convenience over biological timing.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY3"
  },
  {
    "id": "VR-P03-04",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "Human physiology is governed by an endogenous circadian clock located in the suprachiasmatic nucleus (SCN) of the hypothalamus, which synchronizes peripheral clocks in the liver, kidneys, and cardiovascular system to a roughly 24-hour light-dark cycle. Because hepatic enzyme activity, renal glomerular filtration, and target receptor expression fluctuate predictably across the day and night, the timing of drug administration can profoundly alter both therapeutic efficacy and toxicity—a discipline known as chronopharmacology.\nConsider statins, which inhibit HMG-CoA reductase, the rate-limiting enzyme in hepatic cholesterol synthesis. Because endogenous cholesterol production peaks during overnight fasting hours, short-acting statins such as simvastatin achieve significantly greater reductions in low-density lipoprotein (LDL) cholesterol when taken in the evening rather than the morning. Longer-acting statins like atorvastatin, however, maintain therapeutic plasma concentrations across a full 24-hour period, rendering the time of dosing clinically negligible.\nChronopharmacology also plays a critical role in oncology. Rapidly dividing healthy cells in the bone marrow and gastrointestinal mucosa exhibit distinct circadian peaks in DNA synthesis, whereas many malignant tumours lose synchronized circadian rhythmicity. Clinical trials in metastatic colorectal cancer have demonstrated that administering oxaliplatin and 5-fluorouracil via programmable infusion pumps timed to peak during nocturnal hours—when healthy mucosal cells are relatively quiescent—reduces severe mucositis fivefold compared to constant-rate infusions. Despite compelling evidence, chronotherapy remains underutilized in routine hospital practice, largely because rigid nursing shift schedules and standardized medication rounds prioritize administrative convenience over biological timing.",
    "prompt": "Which statement is supported by the information in the passage?",
    "options": [
      "All peripheral organ clocks operate independently of the suprachiasmatic nucleus.",
      "Dosing time has little clinical impact on the efficacy of atorvastatin.",
      "Malignant tumours exhibit stronger circadian synchronization than healthy bone marrow cells.",
      "Chronopharmacology is currently the standard of care for all oncology infusions."
    ],
    "answer": 1,
    "explanation": "Paragraph 2 notes that because atorvastatin maintains therapeutic levels for 24 hours, \"the time of dosing [is] clinically negligible.\"",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY3"
  },
  {
    "id": "VR-P04-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Before Alexander Fleming’s discovery of penicillin in 1928, bacteriophages—viruses that selectively infect and lyse specific bacterial strains—were explored as therapeutic agents against bacterial infections. Discovered independently by Frederick Twort in 1915 and Félix d'Hérelle in 1917, phage therapy saw early commercial production in France and the Soviet Union. However, once broad-spectrum antibiotics became widely available in the 1940s, Western medicine largely abandoned phages. Unlike antibiotics, which could be prescribed empirically before identifying the causative pathogen, phages exhibit exquisite host specificity, often targeting only a single strain within a bacterial species.\nToday, the rapid emergence of multidrug-resistant (MDR) bacteria—such as carbapenem-resistant Acinetobacter baumannii and pan-resistant Pseudomonas aeruginosa—has reignited global interest in bacteriophages. Because phages replicate exponentially at the site of infection as long as target bacteria remain present, a single small dose can amplify locally and clear deep-seated biofilms that antibiotics fail to penetrate. Moreover, because phages do not infect eukaryotic human cells and spare beneficial commensal microbiota, they avoid secondary complications like Clostridioides difficile colitis.\nNevertheless, significant regulatory and biological hurdles remain. Bacteria can rapidly evolve surface receptor mutations to resist a single phage, necessitating customized \"phage cocktails\" tailored to an individual patient's isolate. Furthermore, existing pharmaceutical regulatory frameworks are designed for static, standardized chemical molecules rather than evolving biological entities whose composition must be continuously updated to match shifting bacterial populations.",
    "prompt": "Why did Western medicine largely abandon phage therapy in the mid-20th century?",
    "options": [
      "Bacteria developed immediate resistance to all known bacteriophages within days of treatment.",
      "Bacteriophages were found to infect human eukaryotic cells and cause severe viral illnesses.",
      "Broad-spectrum antibiotics could be administered without first pinpointing the exact bacterial strain.",
      "Phage production was banned by regulatory agencies in both the United States and the Soviet Union."
    ],
    "answer": 2,
    "explanation": "Paragraph 1 contrasts broad-spectrum antibiotics (which can be prescribed empirically before identifying the pathogen) with phages, which require identifying the specific bacterial strain first.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY4"
  },
  {
    "id": "VR-P04-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Before Alexander Fleming’s discovery of penicillin in 1928, bacteriophages—viruses that selectively infect and lyse specific bacterial strains—were explored as therapeutic agents against bacterial infections. Discovered independently by Frederick Twort in 1915 and Félix d'Hérelle in 1917, phage therapy saw early commercial production in France and the Soviet Union. However, once broad-spectrum antibiotics became widely available in the 1940s, Western medicine largely abandoned phages. Unlike antibiotics, which could be prescribed empirically before identifying the causative pathogen, phages exhibit exquisite host specificity, often targeting only a single strain within a bacterial species.\nToday, the rapid emergence of multidrug-resistant (MDR) bacteria—such as carbapenem-resistant Acinetobacter baumannii and pan-resistant Pseudomonas aeruginosa—has reignited global interest in bacteriophages. Because phages replicate exponentially at the site of infection as long as target bacteria remain present, a single small dose can amplify locally and clear deep-seated biofilms that antibiotics fail to penetrate. Moreover, because phages do not infect eukaryotic human cells and spare beneficial commensal microbiota, they avoid secondary complications like Clostridioides difficile colitis.\nNevertheless, significant regulatory and biological hurdles remain. Bacteria can rapidly evolve surface receptor mutations to resist a single phage, necessitating customized \"phage cocktails\" tailored to an individual patient's isolate. Furthermore, existing pharmaceutical regulatory frameworks are designed for static, standardized chemical molecules rather than evolving biological entities whose composition must be continuously updated to match shifting bacterial populations.",
    "prompt": "Which of the following is cited as a therapeutic advantage of bacteriophages over conventional antibiotics?",
    "options": [
      "Phages have a fixed chemical structure that never mutates or evolves.",
      "Phages can be mass-produced as a single universal pill effective against all bacterial species.",
      "Phages eliminate the need to identify the specific bacterial strain before starting treatment.",
      "Phages self-amplify at the infection site and preserve beneficial commensal gut bacteria."
    ],
    "answer": 3,
    "explanation": "Paragraph 2 highlights that phages replicate locally at the infection site and spare beneficial commensal microbiota.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY4"
  },
  {
    "id": "VR-P04-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Before Alexander Fleming’s discovery of penicillin in 1928, bacteriophages—viruses that selectively infect and lyse specific bacterial strains—were explored as therapeutic agents against bacterial infections. Discovered independently by Frederick Twort in 1915 and Félix d'Hérelle in 1917, phage therapy saw early commercial production in France and the Soviet Union. However, once broad-spectrum antibiotics became widely available in the 1940s, Western medicine largely abandoned phages. Unlike antibiotics, which could be prescribed empirically before identifying the causative pathogen, phages exhibit exquisite host specificity, often targeting only a single strain within a bacterial species.\nToday, the rapid emergence of multidrug-resistant (MDR) bacteria—such as carbapenem-resistant Acinetobacter baumannii and pan-resistant Pseudomonas aeruginosa—has reignited global interest in bacteriophages. Because phages replicate exponentially at the site of infection as long as target bacteria remain present, a single small dose can amplify locally and clear deep-seated biofilms that antibiotics fail to penetrate. Moreover, because phages do not infect eukaryotic human cells and spare beneficial commensal microbiota, they avoid secondary complications like Clostridioides difficile colitis.\nNevertheless, significant regulatory and biological hurdles remain. Bacteria can rapidly evolve surface receptor mutations to resist a single phage, necessitating customized \"phage cocktails\" tailored to an individual patient's isolate. Furthermore, existing pharmaceutical regulatory frameworks are designed for static, standardized chemical molecules rather than evolving biological entities whose composition must be continuously updated to match shifting bacterial populations.",
    "prompt": "Why do clinicians often use \"phage cocktails\" rather than a single bacteriophage?",
    "options": [
      "To counteract the rapid evolution of bacterial surface receptor resistance to individual phages.",
      "To comply with pharmaceutical regulations requiring at least three active ingredients per drug.",
      "To prevent phages from replicating too rapidly inside bacterial biofilms.",
      "To ensure the treatment also destroys fungal and viral co-infections."
    ],
    "answer": 0,
    "explanation": "Paragraph 3 notes that bacteria rapidly evolve surface receptor mutations to resist a single phage, requiring multi-phage cocktails.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY4"
  },
  {
    "id": "VR-P04-04",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Before Alexander Fleming’s discovery of penicillin in 1928, bacteriophages—viruses that selectively infect and lyse specific bacterial strains—were explored as therapeutic agents against bacterial infections. Discovered independently by Frederick Twort in 1915 and Félix d'Hérelle in 1917, phage therapy saw early commercial production in France and the Soviet Union. However, once broad-spectrum antibiotics became widely available in the 1940s, Western medicine largely abandoned phages. Unlike antibiotics, which could be prescribed empirically before identifying the causative pathogen, phages exhibit exquisite host specificity, often targeting only a single strain within a bacterial species.\nToday, the rapid emergence of multidrug-resistant (MDR) bacteria—such as carbapenem-resistant Acinetobacter baumannii and pan-resistant Pseudomonas aeruginosa—has reignited global interest in bacteriophages. Because phages replicate exponentially at the site of infection as long as target bacteria remain present, a single small dose can amplify locally and clear deep-seated biofilms that antibiotics fail to penetrate. Moreover, because phages do not infect eukaryotic human cells and spare beneficial commensal microbiota, they avoid secondary complications like Clostridioides difficile colitis.\nNevertheless, significant regulatory and biological hurdles remain. Bacteria can rapidly evolve surface receptor mutations to resist a single phage, necessitating customized \"phage cocktails\" tailored to an individual patient's isolate. Furthermore, existing pharmaceutical regulatory frameworks are designed for static, standardized chemical molecules rather than evolving biological entities whose composition must be continuously updated to match shifting bacterial populations.",
    "prompt": "What regulatory challenge does phage therapy face according to the final paragraph?",
    "options": [
      "Regulatory agencies prohibit the use of any therapy originally developed in the Soviet Union.",
      "Approval frameworks are built around fixed, uniform drugs rather than adaptable, bespoke biological mixtures.",
      "Phage therapy cannot be tested in clinical trials due to its inability to penetrate biofilms.",
      "Regulatory bodies require phages to be combined with broad-spectrum antibiotics before approval."
    ],
    "answer": 1,
    "explanation": "Paragraph 3 explains that current regulations are built for static, standardized chemical molecules rather than evolving, customized biological entities.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY4"
  },
  {
    "id": "VR-P05-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "In 1948, cardiovascular disease had become the leading cause of death in the United States, yet clinicians understood little about its underlying causes; high blood pressure and elevated cholesterol were widely viewed as inevitable, benign consequences of normal ageing. To uncover the determinants of heart disease, the US Public Health Service launched the Framingham Heart Study, enrolling 5,209 adult residents from the town of Framingham, Massachusetts, who were free of overt cardiovascular disease at baseline. Participants underwent comprehensive physical examinations, blood tests, and lifestyle interviews every two years.\nThe study revolutionized preventive medicine, coining the very term \"risk factor\" in a landmark 1961 publication. Over subsequent decades, Framingham researchers established the causal links between hypertension, hypercholesterolaemia, cigarette smoking, diabetes, and coronary heart disease, while demonstrating the protective role of high-density lipoprotein (HDL) cholesterol and physical activity. In 1971, the study enrolled the Offspring Cohort to investigate genetic and familial patterns of cardiovascular risk, followed later by a Third Generation Cohort.\nDespite its monumental contributions, the original Framingham cohort suffered from a notable demographic limitation: because Framingham in 1948 was overwhelmingly white and middle-class, risk prediction algorithms derived from the cohort—such as the Framingham Risk Score—initially overestimated or underestimated cardiovascular risk when applied to African American, Hispanic, and South Asian populations. Recognizing this gap, epidemiologists launched the Omni Cohorts in 1994 and 2003 to incorporate ethnically diverse residents, ensuring that preventive cardiology guidelines reflect broader population genetics and social determinants of health.",
    "prompt": "How was elevated blood pressure generally regarded by physicians prior to the Framingham Heart Study?",
    "options": [
      "As a direct consequence of cigarette smoking and sedentary lifestyles.",
      "As the primary reversible cause of myocardial infarction.",
      "As a normal, harmless accompaniment to growing older.",
      "As an inherited disorder restricted to specific ethnic groups."
    ],
    "answer": 2,
    "explanation": "Paragraph 1 states high blood pressure and cholesterol were widely viewed as \"inevitable, benign consequences of normal ageing.\"",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY5"
  },
  {
    "id": "VR-P05-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "In 1948, cardiovascular disease had become the leading cause of death in the United States, yet clinicians understood little about its underlying causes; high blood pressure and elevated cholesterol were widely viewed as inevitable, benign consequences of normal ageing. To uncover the determinants of heart disease, the US Public Health Service launched the Framingham Heart Study, enrolling 5,209 adult residents from the town of Framingham, Massachusetts, who were free of overt cardiovascular disease at baseline. Participants underwent comprehensive physical examinations, blood tests, and lifestyle interviews every two years.\nThe study revolutionized preventive medicine, coining the very term \"risk factor\" in a landmark 1961 publication. Over subsequent decades, Framingham researchers established the causal links between hypertension, hypercholesterolaemia, cigarette smoking, diabetes, and coronary heart disease, while demonstrating the protective role of high-density lipoprotein (HDL) cholesterol and physical activity. In 1971, the study enrolled the Offspring Cohort to investigate genetic and familial patterns of cardiovascular risk, followed later by a Third Generation Cohort.\nDespite its monumental contributions, the original Framingham cohort suffered from a notable demographic limitation: because Framingham in 1948 was overwhelmingly white and middle-class, risk prediction algorithms derived from the cohort—such as the Framingham Risk Score—initially overestimated or underestimated cardiovascular risk when applied to African American, Hispanic, and South Asian populations. Recognizing this gap, epidemiologists launched the Omni Cohorts in 1994 and 2003 to incorporate ethnically diverse residents, ensuring that preventive cardiology guidelines reflect broader population genetics and social determinants of health.",
    "prompt": "What was the primary methodological limitation of the original 1948 Framingham cohort?",
    "options": [
      "Its lack of racial and socioeconomic diversity limited the generalizability of its risk equations to other populations.",
      "It failed to collect any blood samples until the Offspring Cohort was added in 1971.",
      "Participants were only examined once every ten years, missing early signs of heart disease.",
      "The study enrolled patients who had already suffered at least one heart attack."
    ],
    "answer": 0,
    "explanation": "Paragraph 3 explains the 1948 cohort was overwhelmingly white and middle-class, limiting the accuracy of its risk algorithms in other racial/ethnic groups.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY5"
  },
  {
    "id": "VR-P05-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "In 1948, cardiovascular disease had become the leading cause of death in the United States, yet clinicians understood little about its underlying causes; high blood pressure and elevated cholesterol were widely viewed as inevitable, benign consequences of normal ageing. To uncover the determinants of heart disease, the US Public Health Service launched the Framingham Heart Study, enrolling 5,209 adult residents from the town of Framingham, Massachusetts, who were free of overt cardiovascular disease at baseline. Participants underwent comprehensive physical examinations, blood tests, and lifestyle interviews every two years.\nThe study revolutionized preventive medicine, coining the very term \"risk factor\" in a landmark 1961 publication. Over subsequent decades, Framingham researchers established the causal links between hypertension, hypercholesterolaemia, cigarette smoking, diabetes, and coronary heart disease, while demonstrating the protective role of high-density lipoprotein (HDL) cholesterol and physical activity. In 1971, the study enrolled the Offspring Cohort to investigate genetic and familial patterns of cardiovascular risk, followed later by a Third Generation Cohort.\nDespite its monumental contributions, the original Framingham cohort suffered from a notable demographic limitation: because Framingham in 1948 was overwhelmingly white and middle-class, risk prediction algorithms derived from the cohort—such as the Framingham Risk Score—initially overestimated or underestimated cardiovascular risk when applied to African American, Hispanic, and South Asian populations. Recognizing this gap, epidemiologists launched the Omni Cohorts in 1994 and 2003 to incorporate ethnically diverse residents, ensuring that preventive cardiology guidelines reflect broader population genetics and social determinants of health.",
    "prompt": "Why were the Omni Cohorts established in 1994 and 2003?",
    "options": [
      "To broaden ethnic representation so cardiovascular risk models would apply accurately across diverse groups.",
      "To prove that HDL cholesterol has no protective effect against coronary heart disease.",
      "To focus exclusively on infectious diseases rather than chronic cardiovascular conditions.",
      "To replace the Third Generation Cohort after funding for genetic testing expired."
    ],
    "answer": 0,
    "explanation": "Paragraph 3 notes the Omni Cohorts were launched to incorporate ethnically diverse residents so guidelines reflect broader genetics and social determinants.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY5"
  },
  {
    "id": "VR-P05-04",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "In 1948, cardiovascular disease had become the leading cause of death in the United States, yet clinicians understood little about its underlying causes; high blood pressure and elevated cholesterol were widely viewed as inevitable, benign consequences of normal ageing. To uncover the determinants of heart disease, the US Public Health Service launched the Framingham Heart Study, enrolling 5,209 adult residents from the town of Framingham, Massachusetts, who were free of overt cardiovascular disease at baseline. Participants underwent comprehensive physical examinations, blood tests, and lifestyle interviews every two years.\nThe study revolutionized preventive medicine, coining the very term \"risk factor\" in a landmark 1961 publication. Over subsequent decades, Framingham researchers established the causal links between hypertension, hypercholesterolaemia, cigarette smoking, diabetes, and coronary heart disease, while demonstrating the protective role of high-density lipoprotein (HDL) cholesterol and physical activity. In 1971, the study enrolled the Offspring Cohort to investigate genetic and familial patterns of cardiovascular risk, followed later by a Third Generation Cohort.\nDespite its monumental contributions, the original Framingham cohort suffered from a notable demographic limitation: because Framingham in 1948 was overwhelmingly white and middle-class, risk prediction algorithms derived from the cohort—such as the Framingham Risk Score—initially overestimated or underestimated cardiovascular risk when applied to African American, Hispanic, and South Asian populations. Recognizing this gap, epidemiologists launched the Omni Cohorts in 1994 and 2003 to incorporate ethnically diverse residents, ensuring that preventive cardiology guidelines reflect broader population genetics and social determinants of health.",
    "prompt": "Which statement is NOT supported by the passage?",
    "options": [
      "The term \"risk factor\" was introduced in a 1961 paper from the Framingham study.",
      "The original 1948 cohort included over 5,000 adults without diagnosed cardiovascular disease.",
      "Framingham researchers studied multiple generations of families from the town.",
      "The original Framingham Risk Score accurately predicted heart disease rates across all global populations without adjustment."
    ],
    "answer": 3,
    "explanation": "Paragraph 3 explicitly states the original Risk Score initially overestimated or underestimated risk in non-white populations, making D false.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY5"
  },
  {
    "id": "VR-P06-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "As machine learning algorithms achieve diagnostic accuracy comparable to human specialists in interpreting mammograms, retinal photographs, and chest radiographs, healthcare systems are rapidly integrating AI decision-support tools into clinical workflows. Proponents argue that pairing a human clinician with an AI assistant combines algorithmic consistency with human contextual judgment, producing fewer diagnostic errors than either working alone. However, behavioural psychology research warns of a counterintuitive cognitive hazard known as \"automation bias\"—the tendency of human operators to over-rely on automated recommendations and fail to detect algorithmic mistakes.\nIn a controlled diagnostic study, radiologists were asked to interpret screening mammograms assisted by an AI system that highlighted suspicious lesions. When the AI correctly flagged a malignancy, radiologists' sensitivity improved significantly. Conversely, when the AI was deliberately programmed to miss an obvious tumour or falsely flag benign tissue, even experienced radiologists frequently deferred to the algorithm's erroneous output, exhibiting lower diagnostic accuracy than when reading scans unassisted. Automation bias intensifies under high cognitive load, time pressure, and fatigue—precisely the conditions prevalent in busy emergency departments and high-volume screening clinics.\nMitigating automation bias requires thoughtful user-interface design and targeted clinician training. Rather than presenting a binary diagnosis or high-confidence percentage that encourages passive acceptance, AI tools can be designed to display underlying feature heatmaps, differential possibilities, and calibrated uncertainty intervals, prompting clinicians to verify algorithmic reasoning independently before finalizing a diagnosis.",
    "prompt": "What is \"automation bias\" as defined in the passage?",
    "options": [
      "The reluctance of experienced doctors to adopt new diagnostic technologies in clinical practice.",
      "The tendency of AI algorithms to misdiagnose patients from underrepresented minority groups.",
      "The inclination of human clinicians to place excessive trust in automated outputs and overlook algorithmic errors.",
      "The preference of hospital administrators for purchasing AI software rather than hiring radiologists."
    ],
    "answer": 2,
    "explanation": "Paragraph 1 defines automation bias as the tendency of human operators to over-rely on automated recommendations and fail to detect algorithmic mistakes.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY6"
  },
  {
    "id": "VR-P06-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "As machine learning algorithms achieve diagnostic accuracy comparable to human specialists in interpreting mammograms, retinal photographs, and chest radiographs, healthcare systems are rapidly integrating AI decision-support tools into clinical workflows. Proponents argue that pairing a human clinician with an AI assistant combines algorithmic consistency with human contextual judgment, producing fewer diagnostic errors than either working alone. However, behavioural psychology research warns of a counterintuitive cognitive hazard known as \"automation bias\"—the tendency of human operators to over-rely on automated recommendations and fail to detect algorithmic mistakes.\nIn a controlled diagnostic study, radiologists were asked to interpret screening mammograms assisted by an AI system that highlighted suspicious lesions. When the AI correctly flagged a malignancy, radiologists' sensitivity improved significantly. Conversely, when the AI was deliberately programmed to miss an obvious tumour or falsely flag benign tissue, even experienced radiologists frequently deferred to the algorithm's erroneous output, exhibiting lower diagnostic accuracy than when reading scans unassisted. Automation bias intensifies under high cognitive load, time pressure, and fatigue—precisely the conditions prevalent in busy emergency departments and high-volume screening clinics.\nMitigating automation bias requires thoughtful user-interface design and targeted clinician training. Rather than presenting a binary diagnosis or high-confidence percentage that encourages passive acceptance, AI tools can be designed to display underlying feature heatmaps, differential possibilities, and calibrated uncertainty intervals, prompting clinicians to verify algorithmic reasoning independently before finalizing a diagnosis.",
    "prompt": "What did the controlled mammography study reveal when the AI system made deliberate errors?",
    "options": [
      "Only junior trainees were misled by the AI's false flags, whereas senior radiologists remained unaffected.",
      "Automation bias disappeared when radiologists were given strict time limits per scan.",
      "Experienced radiologists immediately spotted and corrected every algorithmic mistake.",
      "Radiologists performed worse with faulty AI assistance than they did when interpreting mammograms entirely on their own."
    ],
    "answer": 3,
    "explanation": "Paragraph 2 states that when the AI made deliberate errors, radiologists exhibited \"lower diagnostic accuracy than when reading scans unassisted.\"",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY6"
  },
  {
    "id": "VR-P06-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "As machine learning algorithms achieve diagnostic accuracy comparable to human specialists in interpreting mammograms, retinal photographs, and chest radiographs, healthcare systems are rapidly integrating AI decision-support tools into clinical workflows. Proponents argue that pairing a human clinician with an AI assistant combines algorithmic consistency with human contextual judgment, producing fewer diagnostic errors than either working alone. However, behavioural psychology research warns of a counterintuitive cognitive hazard known as \"automation bias\"—the tendency of human operators to over-rely on automated recommendations and fail to detect algorithmic mistakes.\nIn a controlled diagnostic study, radiologists were asked to interpret screening mammograms assisted by an AI system that highlighted suspicious lesions. When the AI correctly flagged a malignancy, radiologists' sensitivity improved significantly. Conversely, when the AI was deliberately programmed to miss an obvious tumour or falsely flag benign tissue, even experienced radiologists frequently deferred to the algorithm's erroneous output, exhibiting lower diagnostic accuracy than when reading scans unassisted. Automation bias intensifies under high cognitive load, time pressure, and fatigue—precisely the conditions prevalent in busy emergency departments and high-volume screening clinics.\nMitigating automation bias requires thoughtful user-interface design and targeted clinician training. Rather than presenting a binary diagnosis or high-confidence percentage that encourages passive acceptance, AI tools can be designed to display underlying feature heatmaps, differential possibilities, and calibrated uncertainty intervals, prompting clinicians to verify algorithmic reasoning independently before finalizing a diagnosis.",
    "prompt": "According to the passage, under which workplace conditions is automation bias most likely to worsen?",
    "options": [
      "When algorithms display calibrated uncertainty intervals instead of binary conclusions.",
      "During periods of heavy workload, fatigue, and intense time pressure.",
      "When AI systems are restricted to interpreting retinal photographs rather than chest radiographs.",
      "When clinicians have ample time to review each case with a multidisciplinary team."
    ],
    "answer": 1,
    "explanation": "Paragraph 2 notes automation bias intensifies under \"high cognitive load, time pressure, and fatigue.\"",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY6"
  },
  {
    "id": "VR-P06-04",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "As machine learning algorithms achieve diagnostic accuracy comparable to human specialists in interpreting mammograms, retinal photographs, and chest radiographs, healthcare systems are rapidly integrating AI decision-support tools into clinical workflows. Proponents argue that pairing a human clinician with an AI assistant combines algorithmic consistency with human contextual judgment, producing fewer diagnostic errors than either working alone. However, behavioural psychology research warns of a counterintuitive cognitive hazard known as \"automation bias\"—the tendency of human operators to over-rely on automated recommendations and fail to detect algorithmic mistakes.\nIn a controlled diagnostic study, radiologists were asked to interpret screening mammograms assisted by an AI system that highlighted suspicious lesions. When the AI correctly flagged a malignancy, radiologists' sensitivity improved significantly. Conversely, when the AI was deliberately programmed to miss an obvious tumour or falsely flag benign tissue, even experienced radiologists frequently deferred to the algorithm's erroneous output, exhibiting lower diagnostic accuracy than when reading scans unassisted. Automation bias intensifies under high cognitive load, time pressure, and fatigue—precisely the conditions prevalent in busy emergency departments and high-volume screening clinics.\nMitigating automation bias requires thoughtful user-interface design and targeted clinician training. Rather than presenting a binary diagnosis or high-confidence percentage that encourages passive acceptance, AI tools can be designed to display underlying feature heatmaps, differential possibilities, and calibrated uncertainty intervals, prompting clinicians to verify algorithmic reasoning independently before finalizing a diagnosis.",
    "prompt": "How does the author suggest AI interfaces should be designed to reduce automation bias?",
    "options": [
      "By hiding confidence scores and displaying only a single definitive diagnosis.",
      "By presenting visual explanations, alternative diagnoses, and uncertainty ranges that encourage independent verification.",
      "By requiring clinicians to accept the AI's recommendation unless overruled by a department head.",
      "By limiting AI decision-support tools to non-urgent outpatient clinics."
    ],
    "answer": 1,
    "explanation": "Paragraph 3 recommends displaying feature heatmaps, differential possibilities, and calibrated uncertainty intervals to prompt independent verification.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY6"
  },
  {
    "id": "VR-P07-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "For much of the twentieth century, a central dogma of biology held that all infectious agents—whether bacteria, viruses, fungi, or parasites—must contain nucleic acids (DNA or RNA) to replicate and transmit disease. That paradigm was shattered by investigations into transmissible spongiform encephalopathies (TSEs), a group of invariably fatal neurodegenerative disorders that includes scrapie in sheep, bovine spongiform encephalopathy (BSE) in cattle, and Creutzfeldt-Jakob disease (CJD) in humans. Researchers observed that brain extracts from scrapie-infected animals remained infectious even after exposure to ionizing radiation and nucleases at doses sufficient to destroy all DNA and RNA.\nIn 1982, neurologist Stanley Prusiner proposed the \"protein-only\" hypothesis, coining the term prion (proteinaceous infectious particle). Prusiner demonstrated that the infectious agent consists solely of a misfolded isoform (\\(PrP^{Sc}\\)) of a normal host cellular protein (\\(PrP^{C}\\)) predominantly expressed on neuronal membranes. When an abnormal \\(PrP^{Sc}\\) molecule encounters a normal \\(PrP^{C}\\) protein, it acts as a structural template, inducing the healthy protein to refold into the pathogenic, beta-sheet-rich conformation. This triggers a self-propagating chain reaction that forms insoluble amyloid aggregates, causing progressive neuronal death and microscopic spongy vacuolation of brain tissue.\nBecause prions lack nucleic acids and are simply altered conformations of a host-encoded protein, they provoke no adaptive immune response and resist standard hospital autoclave sterilization protocols, posing unique infection-control challenges for neurosurgical instruments.",
    "prompt": "Why did early experiments on scrapie brain extracts challenge established biological principles?",
    "options": [
      "Infected sheep recovered spontaneously after developing high antibody titres.",
      "The infectious agent could be cultured easily on standard bacterial agar plates.",
      "The agent retained its infectivity even after treatments that obliterate DNA and RNA.",
      "Scrapie was shown to be transmitted exclusively through airborne respiratory droplets."
    ],
    "answer": 2,
    "explanation": "Paragraph 1 states scrapie extracts remained infectious after radiation and nuclease doses sufficient to destroy all DNA and RNA.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY7"
  },
  {
    "id": "VR-P07-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "For much of the twentieth century, a central dogma of biology held that all infectious agents—whether bacteria, viruses, fungi, or parasites—must contain nucleic acids (DNA or RNA) to replicate and transmit disease. That paradigm was shattered by investigations into transmissible spongiform encephalopathies (TSEs), a group of invariably fatal neurodegenerative disorders that includes scrapie in sheep, bovine spongiform encephalopathy (BSE) in cattle, and Creutzfeldt-Jakob disease (CJD) in humans. Researchers observed that brain extracts from scrapie-infected animals remained infectious even after exposure to ionizing radiation and nucleases at doses sufficient to destroy all DNA and RNA.\nIn 1982, neurologist Stanley Prusiner proposed the \"protein-only\" hypothesis, coining the term prion (proteinaceous infectious particle). Prusiner demonstrated that the infectious agent consists solely of a misfolded isoform (\\(PrP^{Sc}\\)) of a normal host cellular protein (\\(PrP^{C}\\)) predominantly expressed on neuronal membranes. When an abnormal \\(PrP^{Sc}\\) molecule encounters a normal \\(PrP^{C}\\) protein, it acts as a structural template, inducing the healthy protein to refold into the pathogenic, beta-sheet-rich conformation. This triggers a self-propagating chain reaction that forms insoluble amyloid aggregates, causing progressive neuronal death and microscopic spongy vacuolation of brain tissue.\nBecause prions lack nucleic acids and are simply altered conformations of a host-encoded protein, they provoke no adaptive immune response and resist standard hospital autoclave sterilization protocols, posing unique infection-control challenges for neurosurgical instruments.",
    "prompt": "According to the protein-only hypothesis, how does a prion replicate inside the host?",
    "options": [
      "It stimulates the host's adaptive immune system to produce toxic antibodies against brain tissue.",
      "It divides by binary fission inside microscopic vacuoles within the brain.",
      "It uses viral reverse transcriptase to insert its genetic code into host neuronal DNA.",
      "It forces normal host \\(PrP^{C}\\) proteins to misfold into the abnormal \\(PrP^{Sc}\\) shape upon contact."
    ],
    "answer": 3,
    "explanation": "Paragraph 2 describes \\(PrP^{Sc}\\) acting as a structural template that induces normal \\(PrP^{C}\\) proteins to refold into the pathogenic conformation.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY7"
  },
  {
    "id": "VR-P07-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "For much of the twentieth century, a central dogma of biology held that all infectious agents—whether bacteria, viruses, fungi, or parasites—must contain nucleic acids (DNA or RNA) to replicate and transmit disease. That paradigm was shattered by investigations into transmissible spongiform encephalopathies (TSEs), a group of invariably fatal neurodegenerative disorders that includes scrapie in sheep, bovine spongiform encephalopathy (BSE) in cattle, and Creutzfeldt-Jakob disease (CJD) in humans. Researchers observed that brain extracts from scrapie-infected animals remained infectious even after exposure to ionizing radiation and nucleases at doses sufficient to destroy all DNA and RNA.\nIn 1982, neurologist Stanley Prusiner proposed the \"protein-only\" hypothesis, coining the term prion (proteinaceous infectious particle). Prusiner demonstrated that the infectious agent consists solely of a misfolded isoform (\\(PrP^{Sc}\\)) of a normal host cellular protein (\\(PrP^{C}\\)) predominantly expressed on neuronal membranes. When an abnormal \\(PrP^{Sc}\\) molecule encounters a normal \\(PrP^{C}\\) protein, it acts as a structural template, inducing the healthy protein to refold into the pathogenic, beta-sheet-rich conformation. This triggers a self-propagating chain reaction that forms insoluble amyloid aggregates, causing progressive neuronal death and microscopic spongy vacuolation of brain tissue.\nBecause prions lack nucleic acids and are simply altered conformations of a host-encoded protein, they provoke no adaptive immune response and resist standard hospital autoclave sterilization protocols, posing unique infection-control challenges for neurosurgical instruments.",
    "prompt": "Why do prion diseases fail to trigger an adaptive immune response in infected humans or animals?",
    "options": [
      "Because \\(PrP^{Sc}\\) has the same amino acid sequence as a normal host protein, the immune system recognizes it as \"self.\"",
      "Prions reside exclusively inside red blood cells, which lack surface antigens.",
      "Prions rapidly mutate their surface RNA faster than antibodies can bind.",
      "Prions destroy all bone marrow stem cells within hours of infection."
    ],
    "answer": 0,
    "explanation": "Paragraph 3 explains that because prions lack nucleic acids and are altered conformations of a host-encoded protein, they provoke no adaptive immune response.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY7"
  },
  {
    "id": "VR-P07-04",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "For much of the twentieth century, a central dogma of biology held that all infectious agents—whether bacteria, viruses, fungi, or parasites—must contain nucleic acids (DNA or RNA) to replicate and transmit disease. That paradigm was shattered by investigations into transmissible spongiform encephalopathies (TSEs), a group of invariably fatal neurodegenerative disorders that includes scrapie in sheep, bovine spongiform encephalopathy (BSE) in cattle, and Creutzfeldt-Jakob disease (CJD) in humans. Researchers observed that brain extracts from scrapie-infected animals remained infectious even after exposure to ionizing radiation and nucleases at doses sufficient to destroy all DNA and RNA.\nIn 1982, neurologist Stanley Prusiner proposed the \"protein-only\" hypothesis, coining the term prion (proteinaceous infectious particle). Prusiner demonstrated that the infectious agent consists solely of a misfolded isoform (\\(PrP^{Sc}\\)) of a normal host cellular protein (\\(PrP^{C}\\)) predominantly expressed on neuronal membranes. When an abnormal \\(PrP^{Sc}\\) molecule encounters a normal \\(PrP^{C}\\) protein, it acts as a structural template, inducing the healthy protein to refold into the pathogenic, beta-sheet-rich conformation. This triggers a self-propagating chain reaction that forms insoluble amyloid aggregates, causing progressive neuronal death and microscopic spongy vacuolation of brain tissue.\nBecause prions lack nucleic acids and are simply altered conformations of a host-encoded protein, they provoke no adaptive immune response and resist standard hospital autoclave sterilization protocols, posing unique infection-control challenges for neurosurgical instruments.",
    "prompt": "Which practical hospital challenge is mentioned as a consequence of prion biology?",
    "options": [
      "Patients with CJD require permanent negative-pressure airborne isolation rooms.",
      "Routine autoclave sterilization procedures are insufficient to inactivate prions on surgical tools.",
      "Prions rapidly degrade neurosurgical instruments made of stainless steel.",
      "Standard blood pressure cuffs transmit CJD between outpatient clinics."
    ],
    "answer": 1,
    "explanation": "Paragraph 3 notes prions \"resist standard hospital autoclave sterilization protocols, posing unique infection-control challenges for neurosurgical instruments.\"",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY7"
  },
  {
    "id": "VR-P08-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "At the turn of the twentieth century, medical education in North America was largely unregulated and commercialized. Over 150 proprietary medical schools operated for profit, often admitting students without a high school diploma and graduating them after just two four-month terms of didactic lectures, with zero laboratory instruction or bedside clinical training. Alarmed by widespread incompetence, the Carnegie Foundation commissioned Abraham Flexner—an educator rather than a physician—to survey all 155 medical schools in the United States and Canada.\nPublished in 1910, the Flexner Report delivered a scathing critique of proprietary schools and held up the Johns Hopkins University School of Medicine as the gold standard. Flexner advocated a rigorous four-year curriculum: two years of laboratory-based biomedical sciences (anatomy, physiology, pathology, pharmacology) followed by two years of supervised clinical clerkships in a university-owned teaching hospital. He insisted that medical faculty should be full-time salaried clinician-scientists rather than busy private practitioners lecturing part-time for extra income.\nThe report's impact was swift and profound: within two decades, nearly half of North American medical schools closed or merged, raising scientific standards dramatically. However, historians note that Flexner’s reforms also had unintended exclusionary consequences. By recommending the closure of almost all historically Black medical schools—leaving only Howard and Meharry open—and favouring elite, expensive university programs, the post-Flexner era severely restricted access to the medical profession for women, racial minorities, and working-class students for generations.",
    "prompt": "What was a defining characteristic of most proprietary medical schools prior to 1910?",
    "options": [
      "They employed full-time salaried researchers who were prohibited from private practice.",
      "They required applicants to hold a four-year undergraduate science degree.",
      "They operated as profit-driven enterprises offering brief lecture courses without clinical or lab training.",
      "They were exclusively affiliated with publicly funded university teaching hospitals."
    ],
    "answer": 2,
    "explanation": "Paragraph 1 describes pre-1910 proprietary schools as for-profit institutions offering short lecture courses without lab or clinical training.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY8"
  },
  {
    "id": "VR-P08-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "At the turn of the twentieth century, medical education in North America was largely unregulated and commercialized. Over 150 proprietary medical schools operated for profit, often admitting students without a high school diploma and graduating them after just two four-month terms of didactic lectures, with zero laboratory instruction or bedside clinical training. Alarmed by widespread incompetence, the Carnegie Foundation commissioned Abraham Flexner—an educator rather than a physician—to survey all 155 medical schools in the United States and Canada.\nPublished in 1910, the Flexner Report delivered a scathing critique of proprietary schools and held up the Johns Hopkins University School of Medicine as the gold standard. Flexner advocated a rigorous four-year curriculum: two years of laboratory-based biomedical sciences (anatomy, physiology, pathology, pharmacology) followed by two years of supervised clinical clerkships in a university-owned teaching hospital. He insisted that medical faculty should be full-time salaried clinician-scientists rather than busy private practitioners lecturing part-time for extra income.\nThe report's impact was swift and profound: within two decades, nearly half of North American medical schools closed or merged, raising scientific standards dramatically. However, historians note that Flexner’s reforms also had unintended exclusionary consequences. By recommending the closure of almost all historically Black medical schools—leaving only Howard and Meharry open—and favouring elite, expensive university programs, the post-Flexner era severely restricted access to the medical profession for women, racial minorities, and working-class students for generations.",
    "prompt": "Which institution did Abraham Flexner propose as the ideal model for North American medical education?",
    "options": [
      "Johns Hopkins University School of Medicine",
      "The Vienna General Hospital",
      "The Carnegie Foundation Institute",
      "Howard University Medical School"
    ],
    "answer": 0,
    "explanation": "Paragraph 2 explicitly states Flexner \"held up the Johns Hopkins University School of Medicine as the gold standard.\"",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY8"
  },
  {
    "id": "VR-P08-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "At the turn of the twentieth century, medical education in North America was largely unregulated and commercialized. Over 150 proprietary medical schools operated for profit, often admitting students without a high school diploma and graduating them after just two four-month terms of didactic lectures, with zero laboratory instruction or bedside clinical training. Alarmed by widespread incompetence, the Carnegie Foundation commissioned Abraham Flexner—an educator rather than a physician—to survey all 155 medical schools in the United States and Canada.\nPublished in 1910, the Flexner Report delivered a scathing critique of proprietary schools and held up the Johns Hopkins University School of Medicine as the gold standard. Flexner advocated a rigorous four-year curriculum: two years of laboratory-based biomedical sciences (anatomy, physiology, pathology, pharmacology) followed by two years of supervised clinical clerkships in a university-owned teaching hospital. He insisted that medical faculty should be full-time salaried clinician-scientists rather than busy private practitioners lecturing part-time for extra income.\nThe report's impact was swift and profound: within two decades, nearly half of North American medical schools closed or merged, raising scientific standards dramatically. However, historians note that Flexner’s reforms also had unintended exclusionary consequences. By recommending the closure of almost all historically Black medical schools—leaving only Howard and Meharry open—and favouring elite, expensive university programs, the post-Flexner era severely restricted access to the medical profession for women, racial minorities, and working-class students for generations.",
    "prompt": "According to the passage, what was a major unintended negative consequence of the Flexner Report?",
    "options": [
      "The closure of almost all historically Black medical schools, reducing diversity in the physician workforce.",
      "An oversupply of poorly trained doctors graduating from profit-driven colleges.",
      "The elimination of bedside clinical clerkships during the final two years of training.",
      "A sharp decline in the scientific rigour of pre-clinical laboratory instruction."
    ],
    "answer": 0,
    "explanation": "Paragraph 3 notes Flexner's reforms closed almost all historically Black medical schools, severely restricting access for racial minorities, women, and working-class students.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY8"
  },
  {
    "id": "VR-P08-04",
    "section": "VR",
    "topic": "Inference",
    "stimulus": "At the turn of the twentieth century, medical education in North America was largely unregulated and commercialized. Over 150 proprietary medical schools operated for profit, often admitting students without a high school diploma and graduating them after just two four-month terms of didactic lectures, with zero laboratory instruction or bedside clinical training. Alarmed by widespread incompetence, the Carnegie Foundation commissioned Abraham Flexner—an educator rather than a physician—to survey all 155 medical schools in the United States and Canada.\nPublished in 1910, the Flexner Report delivered a scathing critique of proprietary schools and held up the Johns Hopkins University School of Medicine as the gold standard. Flexner advocated a rigorous four-year curriculum: two years of laboratory-based biomedical sciences (anatomy, physiology, pathology, pharmacology) followed by two years of supervised clinical clerkships in a university-owned teaching hospital. He insisted that medical faculty should be full-time salaried clinician-scientists rather than busy private practitioners lecturing part-time for extra income.\nThe report's impact was swift and profound: within two decades, nearly half of North American medical schools closed or merged, raising scientific standards dramatically. However, historians note that Flexner’s reforms also had unintended exclusionary consequences. By recommending the closure of almost all historically Black medical schools—leaving only Howard and Meharry open—and favouring elite, expensive university programs, the post-Flexner era severely restricted access to the medical profession for women, racial minorities, and working-class students for generations.",
    "prompt": "Which of the following statements about Abraham Flexner is true based on the passage?",
    "options": [
      "He was a practising surgeon at Johns Hopkins before joining the Carnegie Foundation.",
      "He recommended reducing medical school training from four years to two years.",
      "He was an educator who surveyed 155 schools in the US and Canada.",
      "He urged medical schools to expand admissions for working-class and female applicants."
    ],
    "answer": 2,
    "explanation": "The passage describes his role and the number of schools, but does not establish his exact qualifications.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY8"
  },
  {
    "id": "VR-P09-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Lower respiratory tract infections (LRTIs) are among the most common reasons for emergency hospital admission and antibiotic prescribing worldwide. Yet distinguishing bacterial pneumonia from self-limiting viral bronchitis poses a daily diagnostic dilemma: clinical symptoms such as cough, fever, and dyspnoea overlap substantially, and chest radiographs frequently yield ambiguous results. Faced with diagnostic uncertainty and fear of rapid clinical deterioration, physicians routinely prescribe empirical broad-spectrum antibiotics, driving antimicrobial resistance and unnecessary drug toxicity.\nProcalcitonin (PCT), a peptide precursor of the hormone calcitonin, has emerged as a valuable host-response biomarker to guide antibiotic stewardship. In healthy individuals, serum procalcitonin levels are virtually undetectable (<0.05 ng/mL). During systemic bacterial infections, bacterial endotoxins and inflammatory cytokines such as interleukin-1β strongly upregulate PCT synthesis across multiple parenchymal tissues. Conversely, viral infections trigger the release of interferon-gamma (IFN-γ), which actively inhibits PCT production, keeping serum levels low even in patients with severe viral symptoms.\nRandomized clinical trials have shown that using serial procalcitonin algorithms to guide antibiotic initiation and discontinuation in LRTIs reduces total antibiotic exposure by 30 to 40 percent without increasing mortality or treatment failure. However, clinicians must interpret PCT within clinical context: major trauma, extensive surgery, and severe cardiogenic shock can transiently elevate PCT in the absence of bacterial sepsis, meaning biomarkers must complement rather than replace bedside clinical judgment.",
    "prompt": "Why do physicians frequently prescribe antibiotics unnecessarily for lower respiratory tract infections?",
    "options": [
      "Hospital guidelines mandate empirical antibiotics for every patient presenting with a cough.",
      "Viral bronchitis responds rapidly to broad-spectrum antibiotics if treated early.",
      "Clinical symptoms and chest X-rays often cannot reliably distinguish viral from bacterial infections.",
      "Procalcitonin blood tests take over a week to return results from hospital laboratories."
    ],
    "answer": 2,
    "explanation": "Paragraph 1 explains symptoms overlap substantially and chest X-rays are often ambiguous, prompting empirical prescribing under uncertainty.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY9"
  },
  {
    "id": "VR-P09-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Lower respiratory tract infections (LRTIs) are among the most common reasons for emergency hospital admission and antibiotic prescribing worldwide. Yet distinguishing bacterial pneumonia from self-limiting viral bronchitis poses a daily diagnostic dilemma: clinical symptoms such as cough, fever, and dyspnoea overlap substantially, and chest radiographs frequently yield ambiguous results. Faced with diagnostic uncertainty and fear of rapid clinical deterioration, physicians routinely prescribe empirical broad-spectrum antibiotics, driving antimicrobial resistance and unnecessary drug toxicity.\nProcalcitonin (PCT), a peptide precursor of the hormone calcitonin, has emerged as a valuable host-response biomarker to guide antibiotic stewardship. In healthy individuals, serum procalcitonin levels are virtually undetectable (<0.05 ng/mL). During systemic bacterial infections, bacterial endotoxins and inflammatory cytokines such as interleukin-1β strongly upregulate PCT synthesis across multiple parenchymal tissues. Conversely, viral infections trigger the release of interferon-gamma (IFN-γ), which actively inhibits PCT production, keeping serum levels low even in patients with severe viral symptoms.\nRandomized clinical trials have shown that using serial procalcitonin algorithms to guide antibiotic initiation and discontinuation in LRTIs reduces total antibiotic exposure by 30 to 40 percent without increasing mortality or treatment failure. However, clinicians must interpret PCT within clinical context: major trauma, extensive surgery, and severe cardiogenic shock can transiently elevate PCT in the absence of bacterial sepsis, meaning biomarkers must complement rather than replace bedside clinical judgment.",
    "prompt": "What biological mechanism explains why serum procalcitonin remains low during viral infections?",
    "options": [
      "Bacterial endotoxins neutralize circulating procalcitonin in the bloodstream.",
      "Renal clearance of procalcitonin increases tenfold during viral fevers.",
      "Viruses destroy the thyroid cells responsible for synthesizing calcitonin precursors.",
      "Viral infections stimulate interferon-gamma, which suppresses procalcitonin production."
    ],
    "answer": 3,
    "explanation": "Paragraph 2 states viral infections trigger interferon-gamma (IFN-γ), which actively inhibits PCT production.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY9"
  },
  {
    "id": "VR-P09-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Lower respiratory tract infections (LRTIs) are among the most common reasons for emergency hospital admission and antibiotic prescribing worldwide. Yet distinguishing bacterial pneumonia from self-limiting viral bronchitis poses a daily diagnostic dilemma: clinical symptoms such as cough, fever, and dyspnoea overlap substantially, and chest radiographs frequently yield ambiguous results. Faced with diagnostic uncertainty and fear of rapid clinical deterioration, physicians routinely prescribe empirical broad-spectrum antibiotics, driving antimicrobial resistance and unnecessary drug toxicity.\nProcalcitonin (PCT), a peptide precursor of the hormone calcitonin, has emerged as a valuable host-response biomarker to guide antibiotic stewardship. In healthy individuals, serum procalcitonin levels are virtually undetectable (<0.05 ng/mL). During systemic bacterial infections, bacterial endotoxins and inflammatory cytokines such as interleukin-1β strongly upregulate PCT synthesis across multiple parenchymal tissues. Conversely, viral infections trigger the release of interferon-gamma (IFN-γ), which actively inhibits PCT production, keeping serum levels low even in patients with severe viral symptoms.\nRandomized clinical trials have shown that using serial procalcitonin algorithms to guide antibiotic initiation and discontinuation in LRTIs reduces total antibiotic exposure by 30 to 40 percent without increasing mortality or treatment failure. However, clinicians must interpret PCT within clinical context: major trauma, extensive surgery, and severe cardiogenic shock can transiently elevate PCT in the absence of bacterial sepsis, meaning biomarkers must complement rather than replace bedside clinical judgment.",
    "prompt": "What did randomized clinical trials demonstrate about procalcitonin-guided antibiotic protocols?",
    "options": [
      "They cut antibiotic usage by 30–40% with no adverse impact on patient survival or treatment success.",
      "They proved that antibiotics are never required for patients with elevated procalcitonin.",
      "They increased hospital length of stay due to repeated blood sampling.",
      "They eliminated all deaths from bacterial pneumonia in emergency departments."
    ],
    "answer": 0,
    "explanation": "Paragraph 3 reports serial PCT algorithms reduce antibiotic exposure by 30–40% without increasing mortality or treatment failure.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY9"
  },
  {
    "id": "VR-P09-04",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Lower respiratory tract infections (LRTIs) are among the most common reasons for emergency hospital admission and antibiotic prescribing worldwide. Yet distinguishing bacterial pneumonia from self-limiting viral bronchitis poses a daily diagnostic dilemma: clinical symptoms such as cough, fever, and dyspnoea overlap substantially, and chest radiographs frequently yield ambiguous results. Faced with diagnostic uncertainty and fear of rapid clinical deterioration, physicians routinely prescribe empirical broad-spectrum antibiotics, driving antimicrobial resistance and unnecessary drug toxicity.\nProcalcitonin (PCT), a peptide precursor of the hormone calcitonin, has emerged as a valuable host-response biomarker to guide antibiotic stewardship. In healthy individuals, serum procalcitonin levels are virtually undetectable (<0.05 ng/mL). During systemic bacterial infections, bacterial endotoxins and inflammatory cytokines such as interleukin-1β strongly upregulate PCT synthesis across multiple parenchymal tissues. Conversely, viral infections trigger the release of interferon-gamma (IFN-γ), which actively inhibits PCT production, keeping serum levels low even in patients with severe viral symptoms.\nRandomized clinical trials have shown that using serial procalcitonin algorithms to guide antibiotic initiation and discontinuation in LRTIs reduces total antibiotic exposure by 30 to 40 percent without increasing mortality or treatment failure. However, clinicians must interpret PCT within clinical context: major trauma, extensive surgery, and severe cardiogenic shock can transiently elevate PCT in the absence of bacterial sepsis, meaning biomarkers must complement rather than replace bedside clinical judgment.",
    "prompt": "Why does the author caution against relying exclusively on procalcitonin levels?",
    "options": [
      "Non-infectious physiological stressors like major trauma or surgery can also raise procalcitonin levels.",
      "Procalcitonin levels never rise in elderly patients with bacterial sepsis.",
      "Interferon-gamma causes false-positive procalcitonin spikes in mild viral colds.",
      "Procalcitonin is undetectable in patients who have already received a single dose of paracetamol."
    ],
    "answer": 0,
    "explanation": "Paragraph 3 warns that major trauma, extensive surgery, and severe cardiogenic shock can elevate PCT without bacterial infection.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY9"
  },
  {
    "id": "VR-P10-01",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Following the rapid expansion of virtual consultations during the early 2020s, healthcare policymakers hailed telemedicine as a transformative equalizer capable of bridging geographic disparities for rural and remote populations. For patients living hours away from tertiary specialists, video consultations eliminate costly travel, reduce time taken off work, and enable frequent remote monitoring of chronic conditions such as heart failure and type 2 diabetes. Studies in rural dermatology and psychiatry have shown high diagnostic concordance and patient satisfaction comparable to in-person visits.\nYet critics argue that uncritical reliance on digital healthcare risks widening a \"digital divide\" that disadvantages the very populations with the greatest medical need. High-speed broadband infrastructure remains patchy in isolated rural areas, and older adults, low-income households, and individuals with visual, hearing, or cognitive impairments often lack either the digital literacy or the hardware required to navigate video platforms. Furthermore, telemedicine inherently restricts physical examination: clinicians cannot palpate an acute abdomen, auscultate subtle cardiac murmurs, or assess nuanced neurological signs through a webcam.\nConsequently, health equity researchers advocate a hybrid \"digital-first, not digital-only\" model. By pairing local community health hubs equipped with high-speed internet and nurse-operated digital stethoscopes with remote specialist consultations, health systems can capture the convenience of telemedicine without sacrificing clinical thoroughness or excluding vulnerable patients.",
    "prompt": "Which benefit of telemedicine for rural patients is explicitly mentioned in the passage?",
    "options": [
      "It achieves higher diagnostic accuracy than in-person visits across all surgical specialties.",
      "It allows specialists to palpate abdominal masses remotely using home sensors.",
      "It saves travel expenses and lost work hours while facilitating regular chronic disease follow-up.",
      "It has completely eliminated the shortage of rural primary care physicians."
    ],
    "answer": 2,
    "explanation": "Paragraph 1 notes video consultations \"eliminate costly travel, reduce time taken off work, and enable frequent remote monitoring of chronic conditions.\"",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY10"
  },
  {
    "id": "VR-P10-02",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Following the rapid expansion of virtual consultations during the early 2020s, healthcare policymakers hailed telemedicine as a transformative equalizer capable of bridging geographic disparities for rural and remote populations. For patients living hours away from tertiary specialists, video consultations eliminate costly travel, reduce time taken off work, and enable frequent remote monitoring of chronic conditions such as heart failure and type 2 diabetes. Studies in rural dermatology and psychiatry have shown high diagnostic concordance and patient satisfaction comparable to in-person visits.\nYet critics argue that uncritical reliance on digital healthcare risks widening a \"digital divide\" that disadvantages the very populations with the greatest medical need. High-speed broadband infrastructure remains patchy in isolated rural areas, and older adults, low-income households, and individuals with visual, hearing, or cognitive impairments often lack either the digital literacy or the hardware required to navigate video platforms. Furthermore, telemedicine inherently restricts physical examination: clinicians cannot palpate an acute abdomen, auscultate subtle cardiac murmurs, or assess nuanced neurological signs through a webcam.\nConsequently, health equity researchers advocate a hybrid \"digital-first, not digital-only\" model. By pairing local community health hubs equipped with high-speed internet and nurse-operated digital stethoscopes with remote specialist consultations, health systems can capture the convenience of telemedicine without sacrificing clinical thoroughness or excluding vulnerable patients.",
    "prompt": "According to the passage, why might telemedicine inadvertently worsen health inequalities?",
    "options": [
      "Video consultations cost patients twice as much as traditional face-to-face appointments.",
      "Dermatologists and psychiatrists refuse to participate in virtual consultation networks.",
      "Rural patients prefer travelling long distances to urban hospitals rather than using video calls.",
      "Vulnerable groups—such as elderly, low-income, or disabled patients—often lack reliable broadband, devices, or digital skills."
    ],
    "answer": 3,
    "explanation": "Paragraph 2 highlights patchy rural broadband and lack of digital literacy/hardware among elderly, low-income, or disabled patients.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY10"
  },
  {
    "id": "VR-P10-03",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Following the rapid expansion of virtual consultations during the early 2020s, healthcare policymakers hailed telemedicine as a transformative equalizer capable of bridging geographic disparities for rural and remote populations. For patients living hours away from tertiary specialists, video consultations eliminate costly travel, reduce time taken off work, and enable frequent remote monitoring of chronic conditions such as heart failure and type 2 diabetes. Studies in rural dermatology and psychiatry have shown high diagnostic concordance and patient satisfaction comparable to in-person visits.\nYet critics argue that uncritical reliance on digital healthcare risks widening a \"digital divide\" that disadvantages the very populations with the greatest medical need. High-speed broadband infrastructure remains patchy in isolated rural areas, and older adults, low-income households, and individuals with visual, hearing, or cognitive impairments often lack either the digital literacy or the hardware required to navigate video platforms. Furthermore, telemedicine inherently restricts physical examination: clinicians cannot palpate an acute abdomen, auscultate subtle cardiac murmurs, or assess nuanced neurological signs through a webcam.\nConsequently, health equity researchers advocate a hybrid \"digital-first, not digital-only\" model. By pairing local community health hubs equipped with high-speed internet and nurse-operated digital stethoscopes with remote specialist consultations, health systems can capture the convenience of telemedicine without sacrificing clinical thoroughness or excluding vulnerable patients.",
    "prompt": "What clinical limitation of standard home telemedicine is highlighted by the author?",
    "options": [
      "Clinicians cannot perform hands-on physical examinations such as palpation or auscultation.",
      "Electronic prescriptions cannot be sent to rural community pharmacies.",
      "Remote monitoring increases hospital readmission rates for heart failure patients.",
      "Patients are reluctant to discuss psychiatric symptoms over a video link."
    ],
    "answer": 0,
    "explanation": "Paragraph 2 notes clinicians cannot palpate an abdomen, auscultate subtle heart murmurs, or assess nuanced neurological signs via webcam.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY10"
  },
  {
    "id": "VR-P10-04",
    "section": "VR",
    "topic": "Reading comprehension",
    "stimulus": "Following the rapid expansion of virtual consultations during the early 2020s, healthcare policymakers hailed telemedicine as a transformative equalizer capable of bridging geographic disparities for rural and remote populations. For patients living hours away from tertiary specialists, video consultations eliminate costly travel, reduce time taken off work, and enable frequent remote monitoring of chronic conditions such as heart failure and type 2 diabetes. Studies in rural dermatology and psychiatry have shown high diagnostic concordance and patient satisfaction comparable to in-person visits.\nYet critics argue that uncritical reliance on digital healthcare risks widening a \"digital divide\" that disadvantages the very populations with the greatest medical need. High-speed broadband infrastructure remains patchy in isolated rural areas, and older adults, low-income households, and individuals with visual, hearing, or cognitive impairments often lack either the digital literacy or the hardware required to navigate video platforms. Furthermore, telemedicine inherently restricts physical examination: clinicians cannot palpate an acute abdomen, auscultate subtle cardiac murmurs, or assess nuanced neurological signs through a webcam.\nConsequently, health equity researchers advocate a hybrid \"digital-first, not digital-only\" model. By pairing local community health hubs equipped with high-speed internet and nurse-operated digital stethoscopes with remote specialist consultations, health systems can capture the convenience of telemedicine without sacrificing clinical thoroughness or excluding vulnerable patients.",
    "prompt": "How does the proposed hybrid model address both technical and clinical barriers in rural areas?",
    "options": [
      "By replacing all specialist doctors with nurse practitioners trained in digital health.",
      "By establishing connected local clinics where nurses assist patients using specialized diagnostic tools during remote specialist consults.",
      "By providing free smartphones to every urban resident.",
      "By restricting telemedicine solely to patients under the age of 40."
    ],
    "answer": 1,
    "explanation": "Paragraph 3 describes pairing local community hubs equipped with high-speed internet and nurse-operated digital stethoscopes with remote specialists.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY10"
  },
  {
    "id": "VR-P11-01",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In 1932, the US Public Health Service initiated the \"Tuskegee Study of Untreated Syphilis in the Negro Male\" in Macon County, Alabama, enrolling 600 impoverished African American sharecroppers—399 with latent syphilis and 201 uninfected controls. Participants were never informed of their diagnosis; instead, researchers told them they were being treated for \"bad blood,\" a colloquial term encompassing anaemia, fatigue, and syphilis. In exchange for participation, the men received free medical exams, meals, and burial insurance, but were denied effective therapy.\nEven after penicillin became widely established as the safe, definitive cure for syphilis in the mid-1940s, study investigators actively prevented participants from accessing treatment, going so far as to circulate lists of study subjects to local physicians and military draft boards to ensure they would not receive antibiotics. The study continued uninterrupted for 40 years until a whistleblower leaked documents to the press in 1972. By that time, 128 participants had died directly of syphilis or related complications, 40 wives had been infected, and 19 children had been born with congenital syphilis.\nPublic outrage over the revelations led directly to the 1974 National Research Act and the 1979 Belmont Report, which established the foundational ethical pillars of modern human-subjects research: respect for persons (requiring genuine informed consent), beneficence, and justice, enforced through mandatory Institutional Review Boards (IRBs).",
    "prompt": "All 600 men enrolled in the Tuskegee Study had latent syphilis at the start of the investigation in 1932.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Paragraph 1 states that out of 600 men, 399 had latent syphilis and 201 were uninfected controls.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY11"
  },
  {
    "id": "VR-P11-02",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In 1932, the US Public Health Service initiated the \"Tuskegee Study of Untreated Syphilis in the Negro Male\" in Macon County, Alabama, enrolling 600 impoverished African American sharecroppers—399 with latent syphilis and 201 uninfected controls. Participants were never informed of their diagnosis; instead, researchers told them they were being treated for \"bad blood,\" a colloquial term encompassing anaemia, fatigue, and syphilis. In exchange for participation, the men received free medical exams, meals, and burial insurance, but were denied effective therapy.\nEven after penicillin became widely established as the safe, definitive cure for syphilis in the mid-1940s, study investigators actively prevented participants from accessing treatment, going so far as to circulate lists of study subjects to local physicians and military draft boards to ensure they would not receive antibiotics. The study continued uninterrupted for 40 years until a whistleblower leaked documents to the press in 1972. By that time, 128 participants had died directly of syphilis or related complications, 40 wives had been infected, and 19 children had been born with congenital syphilis.\nPublic outrage over the revelations led directly to the 1974 National Research Act and the 1979 Belmont Report, which established the foundational ethical pillars of modern human-subjects research: respect for persons (requiring genuine informed consent), beneficence, and justice, enforced through mandatory Institutional Review Boards (IRBs).",
    "prompt": "Study investigators deliberately intervened to stop participants from receiving penicillin after the drug became available in the 1940s.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "Paragraph 2 confirms investigators circulated lists of participants to local doctors and draft boards to prevent them from receiving penicillin.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY11"
  },
  {
    "id": "VR-P11-03",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In 1932, the US Public Health Service initiated the \"Tuskegee Study of Untreated Syphilis in the Negro Male\" in Macon County, Alabama, enrolling 600 impoverished African American sharecroppers—399 with latent syphilis and 201 uninfected controls. Participants were never informed of their diagnosis; instead, researchers told them they were being treated for \"bad blood,\" a colloquial term encompassing anaemia, fatigue, and syphilis. In exchange for participation, the men received free medical exams, meals, and burial insurance, but were denied effective therapy.\nEven after penicillin became widely established as the safe, definitive cure for syphilis in the mid-1940s, study investigators actively prevented participants from accessing treatment, going so far as to circulate lists of study subjects to local physicians and military draft boards to ensure they would not receive antibiotics. The study continued uninterrupted for 40 years until a whistleblower leaked documents to the press in 1972. By that time, 128 participants had died directly of syphilis or related complications, 40 wives had been infected, and 19 children had been born with congenital syphilis.\nPublic outrage over the revelations led directly to the 1974 National Research Act and the 1979 Belmont Report, which established the foundational ethical pillars of modern human-subjects research: respect for persons (requiring genuine informed consent), beneficence, and justice, enforced through mandatory Institutional Review Boards (IRBs).",
    "prompt": "The whistleblower who exposed the Tuskegee Study in 1972 was a physician employed by the US Public Health Service.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "Paragraph 2 mentions \"a whistleblower leaked documents to the press in 1972,\" without specifying their profession or employer.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY11"
  },
  {
    "id": "VR-P11-04",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In 1932, the US Public Health Service initiated the \"Tuskegee Study of Untreated Syphilis in the Negro Male\" in Macon County, Alabama, enrolling 600 impoverished African American sharecroppers—399 with latent syphilis and 201 uninfected controls. Participants were never informed of their diagnosis; instead, researchers told them they were being treated for \"bad blood,\" a colloquial term encompassing anaemia, fatigue, and syphilis. In exchange for participation, the men received free medical exams, meals, and burial insurance, but were denied effective therapy.\nEven after penicillin became widely established as the safe, definitive cure for syphilis in the mid-1940s, study investigators actively prevented participants from accessing treatment, going so far as to circulate lists of study subjects to local physicians and military draft boards to ensure they would not receive antibiotics. The study continued uninterrupted for 40 years until a whistleblower leaked documents to the press in 1972. By that time, 128 participants had died directly of syphilis or related complications, 40 wives had been infected, and 19 children had been born with congenital syphilis.\nPublic outrage over the revelations led directly to the 1974 National Research Act and the 1979 Belmont Report, which established the foundational ethical pillars of modern human-subjects research: respect for persons (requiring genuine informed consent), beneficence, and justice, enforced through mandatory Institutional Review Boards (IRBs).",
    "prompt": "More than 100 participants died from syphilis or its complications before the study was terminated in 1972.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "Paragraph 2 states that 128 participants (which is >100) had died directly of syphilis or related complications by 1972.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY11"
  },
  {
    "id": "VR-P11-05",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "In 1932, the US Public Health Service initiated the \"Tuskegee Study of Untreated Syphilis in the Negro Male\" in Macon County, Alabama, enrolling 600 impoverished African American sharecroppers—399 with latent syphilis and 201 uninfected controls. Participants were never informed of their diagnosis; instead, researchers told them they were being treated for \"bad blood,\" a colloquial term encompassing anaemia, fatigue, and syphilis. In exchange for participation, the men received free medical exams, meals, and burial insurance, but were denied effective therapy.\nEven after penicillin became widely established as the safe, definitive cure for syphilis in the mid-1940s, study investigators actively prevented participants from accessing treatment, going so far as to circulate lists of study subjects to local physicians and military draft boards to ensure they would not receive antibiotics. The study continued uninterrupted for 40 years until a whistleblower leaked documents to the press in 1972. By that time, 128 participants had died directly of syphilis or related complications, 40 wives had been infected, and 19 children had been born with congenital syphilis.\nPublic outrage over the revelations led directly to the 1974 National Research Act and the 1979 Belmont Report, which established the foundational ethical pillars of modern human-subjects research: respect for persons (requiring genuine informed consent), beneficence, and justice, enforced through mandatory Institutional Review Boards (IRBs).",
    "prompt": "The 1979 Belmont Report mandated that all human clinical trials must be approved by an Institutional Review Board.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "The passage discusses the ethical framework, but does not explicitly establish this universal rule for all clinical trials.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY11"
  },
  {
    "id": "VR-P12-01",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "For centuries, the biological necessity of sleep puzzled neuroscientists, given that unconsciousness leaves organisms vulnerable to predators and halts foraging. While sleep is known to consolidate declarative memories and regulate metabolic hormones, researchers at the University of Rochester uncovered a vital physiological housekeeping mechanism in 2013: the glymphatic system. Unlike peripheral organs, which rely on a network of lymphatic vessels to clear interstitial cellular waste, the brain is encased in a rigid skull and lacks conventional parenchymal lymphatics.\nUsing two-photon imaging in mice, investigators demonstrated that during deep non-rapid eye movement (NREM) slow-wave sleep, glial cells called astrocytes shrink by up to 60 percent, expanding the interstitial space between neurons. This structural expansion allows cerebrospinal fluid (CSF) to surge rapidly through brain tissue along perivascular channels, flushing out neurotoxic metabolic byproducts—most notably amyloid-beta and tau proteins, whose accumulation is a hallmark of Alzheimer's disease. During wakefulness, noradrenaline levels remain high, keeping astrocytes swollen and suppressing glymphatic fluid flow by over 90 percent compared to deep sleep.\nThese findings suggest a bidirectional relationship between sleep disturbance and neurodegeneration: chronic sleep deprivation impairs amyloid-beta clearance, accelerating plaque deposition, which in turn damages sleep-regulating brain regions and further fragments slow-wave sleep.",
    "prompt": "The human brain relies on an extensive network of conventional lymphatic vessels inside brain tissue to remove metabolic waste.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Paragraph 1 explicitly states the brain \"lacks conventional parenchymal lymphatics.\"",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY12"
  },
  {
    "id": "VR-P12-02",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "For centuries, the biological necessity of sleep puzzled neuroscientists, given that unconsciousness leaves organisms vulnerable to predators and halts foraging. While sleep is known to consolidate declarative memories and regulate metabolic hormones, researchers at the University of Rochester uncovered a vital physiological housekeeping mechanism in 2013: the glymphatic system. Unlike peripheral organs, which rely on a network of lymphatic vessels to clear interstitial cellular waste, the brain is encased in a rigid skull and lacks conventional parenchymal lymphatics.\nUsing two-photon imaging in mice, investigators demonstrated that during deep non-rapid eye movement (NREM) slow-wave sleep, glial cells called astrocytes shrink by up to 60 percent, expanding the interstitial space between neurons. This structural expansion allows cerebrospinal fluid (CSF) to surge rapidly through brain tissue along perivascular channels, flushing out neurotoxic metabolic byproducts—most notably amyloid-beta and tau proteins, whose accumulation is a hallmark of Alzheimer's disease. During wakefulness, noradrenaline levels remain high, keeping astrocytes swollen and suppressing glymphatic fluid flow by over 90 percent compared to deep sleep.\nThese findings suggest a bidirectional relationship between sleep disturbance and neurodegeneration: chronic sleep deprivation impairs amyloid-beta clearance, accelerating plaque deposition, which in turn damages sleep-regulating brain regions and further fragments slow-wave sleep.",
    "prompt": "During deep NREM slow-wave sleep, astrocytes expand in volume, narrowing the spaces between neurons.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 1,
    "explanation": "Paragraph 2 states astrocytes shrink by up to 60% during deep NREM sleep, expanding (not narrowing) the interstitial space.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY12"
  },
  {
    "id": "VR-P12-03",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "For centuries, the biological necessity of sleep puzzled neuroscientists, given that unconsciousness leaves organisms vulnerable to predators and halts foraging. While sleep is known to consolidate declarative memories and regulate metabolic hormones, researchers at the University of Rochester uncovered a vital physiological housekeeping mechanism in 2013: the glymphatic system. Unlike peripheral organs, which rely on a network of lymphatic vessels to clear interstitial cellular waste, the brain is encased in a rigid skull and lacks conventional parenchymal lymphatics.\nUsing two-photon imaging in mice, investigators demonstrated that during deep non-rapid eye movement (NREM) slow-wave sleep, glial cells called astrocytes shrink by up to 60 percent, expanding the interstitial space between neurons. This structural expansion allows cerebrospinal fluid (CSF) to surge rapidly through brain tissue along perivascular channels, flushing out neurotoxic metabolic byproducts—most notably amyloid-beta and tau proteins, whose accumulation is a hallmark of Alzheimer's disease. During wakefulness, noradrenaline levels remain high, keeping astrocytes swollen and suppressing glymphatic fluid flow by over 90 percent compared to deep sleep.\nThese findings suggest a bidirectional relationship between sleep disturbance and neurodegeneration: chronic sleep deprivation impairs amyloid-beta clearance, accelerating plaque deposition, which in turn damages sleep-regulating brain regions and further fragments slow-wave sleep.",
    "prompt": "Glymphatic clearance of amyloid-beta occurs primarily during rapid eye movement (REM) dreaming sleep rather than NREM sleep.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "The passage describes clearance during NREM sleep, but does not quantify REM clearance or establish the comparative claim.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY12"
  },
  {
    "id": "VR-P12-04",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "For centuries, the biological necessity of sleep puzzled neuroscientists, given that unconsciousness leaves organisms vulnerable to predators and halts foraging. While sleep is known to consolidate declarative memories and regulate metabolic hormones, researchers at the University of Rochester uncovered a vital physiological housekeeping mechanism in 2013: the glymphatic system. Unlike peripheral organs, which rely on a network of lymphatic vessels to clear interstitial cellular waste, the brain is encased in a rigid skull and lacks conventional parenchymal lymphatics.\nUsing two-photon imaging in mice, investigators demonstrated that during deep non-rapid eye movement (NREM) slow-wave sleep, glial cells called astrocytes shrink by up to 60 percent, expanding the interstitial space between neurons. This structural expansion allows cerebrospinal fluid (CSF) to surge rapidly through brain tissue along perivascular channels, flushing out neurotoxic metabolic byproducts—most notably amyloid-beta and tau proteins, whose accumulation is a hallmark of Alzheimer's disease. During wakefulness, noradrenaline levels remain high, keeping astrocytes swollen and suppressing glymphatic fluid flow by over 90 percent compared to deep sleep.\nThese findings suggest a bidirectional relationship between sleep disturbance and neurodegeneration: chronic sleep deprivation impairs amyloid-beta clearance, accelerating plaque deposition, which in turn damages sleep-regulating brain regions and further fragments slow-wave sleep.",
    "prompt": "High levels of noradrenaline during wakefulness reduce glymphatic cerebrospinal fluid flow by more than 90 percent.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 0,
    "explanation": "Paragraph 2 states that high noradrenaline during wakefulness suppresses glymphatic fluid flow \"by over 90 percent compared to deep sleep.\"",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY12"
  },
  {
    "id": "VR-P12-05",
    "section": "VR",
    "topic": "True / False / Can't tell",
    "stimulus": "For centuries, the biological necessity of sleep puzzled neuroscientists, given that unconsciousness leaves organisms vulnerable to predators and halts foraging. While sleep is known to consolidate declarative memories and regulate metabolic hormones, researchers at the University of Rochester uncovered a vital physiological housekeeping mechanism in 2013: the glymphatic system. Unlike peripheral organs, which rely on a network of lymphatic vessels to clear interstitial cellular waste, the brain is encased in a rigid skull and lacks conventional parenchymal lymphatics.\nUsing two-photon imaging in mice, investigators demonstrated that during deep non-rapid eye movement (NREM) slow-wave sleep, glial cells called astrocytes shrink by up to 60 percent, expanding the interstitial space between neurons. This structural expansion allows cerebrospinal fluid (CSF) to surge rapidly through brain tissue along perivascular channels, flushing out neurotoxic metabolic byproducts—most notably amyloid-beta and tau proteins, whose accumulation is a hallmark of Alzheimer's disease. During wakefulness, noradrenaline levels remain high, keeping astrocytes swollen and suppressing glymphatic fluid flow by over 90 percent compared to deep sleep.\nThese findings suggest a bidirectional relationship between sleep disturbance and neurodegeneration: chronic sleep deprivation impairs amyloid-beta clearance, accelerating plaque deposition, which in turn damages sleep-regulating brain regions and further fragments slow-wave sleep.",
    "prompt": "Restoring deep slow-wave sleep in elderly patients has already been proven in Phase-3 clinical trials to reverse established Alzheimer's disease.",
    "options": [
      "True",
      "False",
      "Can't Tell"
    ],
    "answer": 2,
    "explanation": "Paragraph 3 describes a bidirectional relationship between sleep and neurodegeneration, making no mention of Phase-3 clinical trials reversing established Alzheimer's disease.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Draft passage-based exercise; clinical or historical assertions are not independently verified and are not guidance.",
    "passageId": "EARLY12"
  },
  {
    "id": "SJT-P01",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A senior asks you to approve a medication despite a concerning change in the patient's condition. What should you do?",
    "options": [
      "Ask someone else to approve it under your name.",
      "Approve without checking.",
      "Pause approval, alert the responsible clinical team promptly and seek an appropriate review.",
      "Change the plan yourself without telling anyone."
    ],
    "answer": 2,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Pause approval, alert the responsible clinical team promptly and seek an appropriate review.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P02",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You notice a medication allergy conflict before the medication is given. What is your immediate priority?",
    "options": [
      "Wait until your shift ends.",
      "Blame another person.",
      "Quietly hide the error.",
      "Prevent administration, inform the responsible staff and arrange review and incident reporting."
    ],
    "answer": 3,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Prevent administration, inform the responsible staff and arrange review and incident reporting.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P03",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are a medical student observing an orthopaedic operation. Just before the surgeon makes the skin incision, you notice the surgical site marked on the patient's left knee, whereas the consent form and X-ray on the screen indicate the right knee. Nobody else in theatre has noticed. What should you do?",
    "options": [
      "Speak up clearly and immediately before the incision is made, asking the team to pause and verify the surgical site against the consent form and imaging.",
      "Whisper your concern to the circulating nurse after the incision has started.",
      "Leave the operating theatre to find the ward nurse who prepared the patient.",
      "Remain silent because as a medical student it is disrespectful to interrupt a consultant surgeon."
    ],
    "answer": 0,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Speak up clearly and immediately before the incision is made, asking the team to pause and verify the surgical site against the consent form and imaging.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P04",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are fatigued and unsure of a safety-critical calculation. What should you do?",
    "options": [
      "Rush it.",
      "Seek an independent qualified check and escalate if necessary before approving the calculation.",
      "Leave it without handover.",
      "Guess."
    ],
    "answer": 1,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Seek an independent qualified check and escalate if necessary before approving the calculation.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P05",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A nurse informs you that an elderly patient with dementia has fallen out of bed while trying to reach the bathroom. The patient appears alert and denies pain, and the nurse suggests not recording the fall so the ward avoids a safety audit penalty. How should you respond?",
    "options": [
      "Agree with the nurse since the patient appears uninjured and nursing morale is low.",
      "Examine the patient thoroughly for occult injuries (such as hip fracture or head trauma), document the examination in the medical notes, inform the patient's family/senior doctor, and ensure a formal incident report is filed.",
      "File an incident report secretly without telling the nurse or examining the patient.",
      "Tell the nurse to document the fall only if the patient develops bruising the next day."
    ],
    "answer": 1,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Examine the patient thoroughly for occult injuries (such as hip fracture or head trauma), document the examination in the medical notes, inform the patient's family/senior doctor, and ensure a formal incident report is filed.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P06",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are asked by a busy consultant to obtain written informed consent from a patient scheduled for a complex laparoscopic bowel resection. You have never observed this procedure and do not know its specific risks or alternatives. What should you do?",
    "options": [
      "Search for the procedure online in front of the patient and read out the potential complications.",
      "Read the patient information leaflet quickly and consent the patient anyway so the theatre list is not delayed.",
      "Explain politely to the consultant that you lack sufficient knowledge of the procedure to take valid informed consent, and offer to assist with other tasks while an appropriately trained clinician consents the patient.",
      "Ask the patient to sign the blank consent form and tell them the surgeon will explain the risks in the anaesthetic room."
    ],
    "answer": 2,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Explain politely to the consultant that you lack sufficient knowledge of the procedure to take valid informed consent, and offer to assist with other tasks while an appropriately trained clinician consents the patient.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P07",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A critical result appears just before your shift ends. What should you do?",
    "options": [
      "Leave it for tomorrow.",
      "Send a routine email and leave.",
      "Leave a note and go.",
      "Alert the responsible clinical team urgently and ensure a safe handover."
    ],
    "answer": 3,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Alert the responsible clinical team urgently and ensure a safe handover.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P08",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You notice a newly qualified nurse preparing to administer an intravenous medication via an epidural catheter line by mistake. What is the best immediate action?",
    "options": [
      "Report the nurse to the nursing regulator immediately after watching what happens.",
      "Walk away and mention the incident to the ward manager the next morning.",
      "Take the syringe away angrily in front of the patient and criticize the nurse's competence.",
      "Immediately intervene politely but firmly to stop the administration before the syringe is connected, explain the risk of wrong-route error, and help verify the correct IV access line."
    ],
    "answer": 3,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Immediately intervene politely but firmly to stop the administration before the syringe is connected, explain the risk of wrong-route error, and help verify the correct IV access line.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P09",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient who speaks limited English is admitted with acute chest pain. No professional medical interpreter is immediately available on-site, and the patient's 11-year-old daughter offers to translate. What should you do?",
    "options": [
      "Use the 11-year-old daughter to translate the entire medical history and consent for coronary angiography.",
      "Use an approved telephone or video medical interpreting service immediately, using the daughter only if needed to reassure the patient while the interpreter connects.",
      "Rely entirely on hand gestures and prescribe standard chest pain medications without taking a history.",
      "Delay all emergency assessment for four hours until an in-person interpreter can travel to the hospital."
    ],
    "answer": 1,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Use an approved telephone or video medical interpreting service immediately, using the daughter only if needed to reassure the patient while the interpreter connects.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P10",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are prescribing discharge medications for a frail 84-year-old patient and notice she is already taking 11 regular medications, including two different NSAIDs prescribed by separate clinics. What should you do?",
    "options": [
      "Re-prescribe all 11 medications exactly as listed on admission to avoid offending the doctors who started them.",
      "Review the medication list with the ward pharmacist and your senior registrar, discontinue duplicate/unsafe therapy after discussing with the patient, and clearly document the changes in the GP discharge summary.",
      "Stop half of her medications abruptly without consulting a senior doctor or informing the patient.",
      "Tell the patient to ask her community pharmacist which tablets she should stop taking."
    ],
    "answer": 1,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Review the medication list with the ward pharmacist and your senior registrar, discontinue duplicate/unsafe therapy after discussing with the patient, and clearly document the changes in the GP discharge summary.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P11",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A medical student notices a post-operative patient's condition deteriorating rapidly. What should the student do?",
    "options": [
      "Make a note and leave.",
      "Wait for the teaching session to finish.",
      "Stay with the patient and immediately summon appropriate clinical help.",
      "Try an unfamiliar procedure alone."
    ],
    "answer": 2,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Stay with the patient and immediately summon appropriate clinical help.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P12",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "During a handover, a colleague tells you verbally that \"Bed 4 needs a repeat INR blood test today,\" but you see nothing documented in the notes and are unsure why the patient is on warfarin. What is the safest approach?",
    "options": [
      "Order every possible coagulation and liver blood test to be safe.",
      "Ask the patient whether they think they need a blood test today.",
      "Ignore the verbal request because it was not written down in the medical notes.",
      "Review the patient's medical notes and drug chart to confirm the indication and dosing before ordering the INR test and documenting the plan."
    ],
    "answer": 3,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Review the patient's medical notes and drug chart to confirm the indication and dosing before ordering the INR test and documenting the plan.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P13",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You discover that a batch of local anaesthetic vials in the minor procedures trolley expired two months ago. A colleague says, \"It's fine, they're sealed and still work.\" What should you do?",
    "options": [
      "Quarantine and remove all expired vials from the trolley immediately, inform the nurse in charge/pharmacy to restock valid vials, and check whether any patients recently received expired stock.",
      "Put the expired vials at the back of the drawer so newer ones are used first.",
      "Throw the expired glass vials directly into the general paper waste bin.",
      "Use the expired vials anyway to avoid wasting hospital supplies."
    ],
    "answer": 0,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Quarantine and remove all expired vials from the trolley immediately, inform the nurse in charge/pharmacy to restock valid vials, and check whether any patients recently received expired stock.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P14",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient on the respiratory ward asks you why they are being given a new blue tablet. When you check the drug chart, you realize the nurse accidentally gave them another patient's antihypertensive tablet. The patient's blood pressure is currently 118/74 mmHg. What should you do?",
    "options": [
      "Reassure the patient it is just a vitamin so they do not become anxious.",
      "Explain honestly and apologetically to the patient that a medication error occurred, assess their vital signs, arrange regular blood pressure monitoring, inform the nurse in charge and senior doctor, and log an incident report.",
      "Tell the patient to ask the nurse tomorrow morning because you did not administer the tablet.",
      "Administer an intravenous fluid bolus immediately to flush out the tablet."
    ],
    "answer": 1,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Explain honestly and apologetically to the patient that a medication error occurred, assess their vital signs, arrange regular blood pressure monitoring, inform the nurse in charge and senior doctor, and log an incident report.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P15",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are asked to insert a urinary catheter in a male patient, a procedure you have performed twice before under supervision, though you have not yet been signed off to perform it independently. What should you do?",
    "options": [
      "Attempt the catheterization alone in secret to build your confidence.",
      "Inform your senior colleague or an experienced nurse that you have not yet been signed off for independent practice, and ask them to supervise you while you perform it.",
      "Refuse to ever perform urinary catheterization on male patients.",
      "Ask another medical student who has never done one to assist you."
    ],
    "answer": 1,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Inform your senior colleague or an experienced nurse that you have not yet been signed off for independent practice, and ask them to supervise you while you perform it.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P16",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "While checking a patient's chest X-ray before starting antibiotics for suspected pneumonia, you notice a suspicious 3 cm spiculated lung nodule that was not mentioned in the emergency department notes. The patient is scheduled for discharge this afternoon. What should you do?",
    "options": [
      "Cancel the patient's discharge indefinitely without explaining why.",
      "Assume the radiologist will eventually report it and discharge the patient without mentioning it.",
      "Escalate the finding to your senior registrar/consultant immediately, ensure a formal radiology report and urgent two-week-wait respiratory follow-up are arranged, and explain the finding sensitively to the patient before discharge.",
      "Tell the patient bluntly as they are walking out the door that they almost certainly have lung cancer."
    ],
    "answer": 2,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Escalate the finding to your senior registrar/consultant immediately, ensure a formal radiology report and urgent two-week-wait respiratory follow-up are arranged, and explain the finding sensitively to the patient before discharge.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P17",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient with severe penicillin allergy is prescribed co-amoxiclav on the electronic system because an alert was overridden. When you ask the prescriber why, they say, \"I always override those pop-up alerts; they're annoying.\" How should you handle this?",
    "options": [
      "Report the prescriber directly to the national press.",
      "Delete the patient's penicillin allergy from the electronic record so the alert stops appearing.",
      "Leave the prescription unchanged since the prescriber is more experienced than you.",
      "Immediately flag the life-threatening allergy conflict to the prescriber/senior doctor so the co-amoxiclav is stopped before administration, and constructively raise awareness of alert fatigue safety risks."
    ],
    "answer": 3,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Immediately flag the life-threatening allergy conflict to the prescriber/senior doctor so the co-amoxiclav is stopped before administration, and constructively raise awareness of alert fatigue safety risks.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P18",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "Three requests arrive simultaneously: a routine comfort request, a patient with acute deterioration, and a nonurgent family update. Which should receive immediate priority?",
    "options": [
      "The patient with acute deterioration; ensure the team responds promptly.",
      "The family update.",
      "Handle requests strictly in the order received.",
      "The routine comfort request."
    ],
    "answer": 0,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: The patient with acute deterioration; ensure the team responds promptly.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P19",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A junior doctor notices that the emergency defibrillator on the ward failed its morning battery check, and the spare battery is missing. What is the most appropriate immediate action?",
    "options": [
      "Leave a note on the defibrillator and hope estates replaces it next week.",
      "Immediately alert the nurse in charge and resuscitation/estates team to obtain a functioning replacement defibrillator onto the ward right away, and inform the medical team of the temporary equipment status.",
      "Move the broken defibrillator into a storage cupboard so nobody tries to use it.",
      "Unplug a defibrillator from the adjacent coronary care unit without telling their staff."
    ],
    "answer": 1,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Immediately alert the nurse in charge and resuscitation/estates team to obtain a functioning replacement defibrillator onto the ward right away, and inform the medical team of the temporary equipment status.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P20",
    "section": "SJT",
    "topic": "Patient safety & escalation",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You realize you documented a normal neurological examination in the wrong patient's electronic chart ten minutes ago. What should you do?",
    "options": [
      "Leave it there since a normal exam will not harm the other patient.",
      "Add an explicit addendum/correction entry to the wrong patient's record stating the entry was made in error (never deleting audit trails), and enter the documentation into the correct patient's chart.",
      "Ask the IT department to permanently erase the hospital server logs for that hour.",
      "Copy and paste the same note into the correct patient's chart and ignore the duplicate."
    ],
    "answer": 1,
    "explanation": "Prioritise safety, recognise the limits of competence, communicate concerns promptly and involve the appropriate responsible team. Best response: Add an explicit addendum/correction entry to the wrong patient's record stating the entry was made in error (never deleting audit trails), and enter the documentation into the correct patient's chart.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P21",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are in a crowded hospital lift with two visitors when a fellow medical student begins discussing a named patient's HIV diagnosis and alcohol withdrawal symptoms. What should you do?",
    "options": [
      "Ignore the conversation completely because you did not start it.",
      "Join the conversation to show you know the management of alcohol withdrawal.",
      "Quietly and discreetly signal or remind your colleague to pause the conversation until you are in a private clinical area, explaining the breach of patient confidentiality.",
      "Loudly reprimand the student in front of the visitors in the lift."
    ],
    "answer": 2,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Quietly and discreetly signal or remind your colleague to pause the conversation until you are in a private clinical area, explaining the breach of patient confidentiality.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P22",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A young person asks a clinician for confidential advice. They understand the discussion and there are no identified safeguarding concerns. What is the best approach?",
    "options": [
      "Refuse to discuss their concerns.",
      "Promise confidentiality regardless of any future safety concern.",
      "Automatically disclose everything to their parents.",
      "Respect confidentiality within applicable competence and safeguarding rules, seeking senior guidance when needed and encouraging trusted adult support."
    ],
    "answer": 3,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Respect confidentiality within applicable competence and safeguarding rules, seeking senior guidance when needed and encouraging trusted adult support.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P23",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A man phones the surgical ward claiming to be the brother of a patient admitted after a road traffic collision and demands to know the patient's injuries and prognosis. The patient is awake and has capacity, and has not listed this caller as an approved contact. What should you do?",
    "options": [
      "Politely decline to confirm whether the patient is on the ward or share clinical details until you have asked the patient directly for permission to speak with him.",
      "Confirm the patient is on the ward and tell him to call back in an hour.",
      "Give him the patient's mobile phone number so he can call them himself.",
      "Provide a full medical update since he is a close family member."
    ],
    "answer": 0,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Politely decline to confirm whether the patient is on the ward or share clinical details until you have asked the patient directly for permission to speak with him.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P24",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A 68-year-old man with newly diagnosed metastatic pancreatic cancer asks you not to tell his wife about his diagnosis because he wants to protect her from distress. Later, his wife pulls you aside in the corridor and asks, \"Please tell me the truth—does he have cancer?\" How should you respond?",
    "options": [
      "Tell his wife the diagnosis privately so she can prepare emotionally.",
      "Respect the patient's confidentiality by explaining sympathetically that you cannot share medical details without his permission, while offering to facilitate a supported conversation between them if he wishes.",
      "Lie to his wife and tell her all his test results were completely normal.",
      "Hand his wife a copy of his discharge letter so she can read it herself."
    ],
    "answer": 1,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Respect the patient's confidentiality by explaining sympathetically that you cannot share medical details without his permission, while offering to facilitate a supported conversation between them if he wishes.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P25",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "An adult with decision-making capacity makes an informed refusal of a proposed treatment. What is the appropriate response?",
    "options": [
      "Ignore the refusal if the patient becomes unconscious.",
      "Respect the informed refusal, involve the senior team and discuss suitable alternatives.",
      "Ask family to override the decision automatically.",
      "Withdraw all care."
    ],
    "answer": 1,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Respect the informed refusal, involve the senior team and discuss suitable alternatives.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P26",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are preparing a case presentation for a regional medical conference using clinical photographs of a patient's rare dermatological rash. The rash is on the patient's forearm, with no face or tattoos visible. Do you need patient consent?",
    "options": [
      "Post the photos on a public medical social media group first to check if anyone recognizes the patient.",
      "No, because anonymised limb photographs never require patient consent.",
      "Yes—obtain explicit, documented informed consent from the patient specifying how the images will be used and stored, and ensure all identifiable metadata is stripped.",
      "Only if the patient asks whether photographs were taken."
    ],
    "answer": 2,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Yes—obtain explicit, documented informed consent from the patient specifying how the images will be used and stored, and ensure all identifiable metadata is stripped.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P27",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "While waiting in an outpatient clinic, you notice a receptionist has left a computer screen unlocked displaying a list of 30 patients' names, dates of birth, and psychiatric diagnoses facing the public waiting area. What should you do?",
    "options": [
      "Take a photo of the unlocked screen and post it on the hospital intranet to shame the receptionist.",
      "Leave the screen open until the receptionist returns from lunch.",
      "Walk past without touching the computer because it belongs to the administrative team.",
      "Immediately lock the computer screen (or turn the monitor away) to protect patient privacy, and discreetly remind the receptionist to lock terminals whenever stepping away."
    ],
    "answer": 3,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Immediately lock the computer screen (or turn the monitor away) to protect patient privacy, and discreetly remind the receptionist to lock terminals whenever stepping away.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P28",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient with poorly controlled epilepsy tells you during a clinic appointment that he continues to drive his delivery van every day despite having had two generalized tonic-clonic seizures last week. When you remind him of his legal duty to stop driving and notify the licensing authority (DVLA), he refuses and says he needs the income. What should you do?",
    "options": [
      "Explain clearly that you have a duty to protect public safety, encourage him again to notify the licensing authority himself, and if he still refuses, escalate to your consultant to disclose relevant medical facts to the licensing authority (informing the patient beforehand).",
      "Confiscate his car keys in the clinic room.",
      "Call the local newspaper to warn the public about his driving.",
      "Respect his confidentiality unconditionally and take no further action."
    ],
    "answer": 0,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Explain clearly that you have a duty to protect public safety, encourage him again to notify the licensing authority himself, and if he still refuses, escalate to your consultant to disclose relevant medical facts to the licensing authority (informing the patient beforehand).",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P29",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A 79-year-old woman with moderate vascular dementia is admitted with acute appendicitis. She appears confused about where she is and cannot retain information about the risks of surgery. Her son insists he has Power of Attorney for Property and Financial Affairs and demands you cancel the operation. How should you proceed?",
    "options": [
      "Follow the son's instruction to cancel the surgery because he holds Financial Power of Attorney.",
      "Assess her capacity specifically for the surgical decision; since she lacks capacity and Financial POA does not cover healthcare decisions, make a formal \"best interests\" decision with the surgical team after consulting her son about her past wishes.",
      "Wait several days until her dementia resolves so she can sign the consent form herself.",
      "Perform the surgery without documenting a capacity assessment or consulting anyone."
    ],
    "answer": 1,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Assess her capacity specifically for the surgical decision; since she lacks capacity and Financial POA does not cover healthcare decisions, make a formal \"best interests\" decision with the surgical team after consulting her son about her past wishes.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P30",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A fellow medical student asks to borrow your hospital login smartcard because theirs was locked out and they need to check blood results for their ward patients. What should you do?",
    "options": [
      "Lend them your smartcard for 10 minutes as long as they promise to log out afterwards.",
      "Refuse to share your smartcard or password, as every clinician is personally accountable for actions logged under their credentials, and direct them to IT support for an emergency reset.",
      "Log into the computer for them and walk away while they browse patient charts.",
      "Give them your username and password written on a piece of paper."
    ],
    "answer": 1,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Refuse to share your smartcard or password, as every clinician is personally accountable for actions logged under their credentials, and direct them to IT support for an emergency reset.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P31",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient asks to read their own inpatient medical notes during their stay. Under data protection and professional guidelines, how should you respond?",
    "options": [
      "Rewrite the notes first to remove any mention of differential diagnoses you considered.",
      "Refuse, explaining that medical records are the private property of the hospital.",
      "Acknowledge their right to access their health records, arrange supervised access or follow hospital records-access procedures promptly, and offer to explain any medical terminology.",
      "Hand them the entire ward folder covering all 20 patients on the unit."
    ],
    "answer": 2,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Acknowledge their right to access their health records, arrange supervised access or follow hospital records-access procedures promptly, and offer to explain any medical terminology.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P32",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient with an injury is worried about disclosure to outside authorities. What is your responsibility?",
    "options": [
      "Share all details automatically without considering confidentiality.",
      "Promise to alter the records.",
      "Refuse care unless they explain the incident.",
      "Provide appropriate care, consider safeguarding or public-interest duties, and seek senior guidance about any necessary disclosure."
    ],
    "answer": 3,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Provide appropriate care, consider safeguarding or public-interest duties, and seek senior guidance about any necessary disclosure.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P33",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are shadowing a GP when a patient asks for a sick note (fit note) for two weeks off work due to \"severe back pain,\" but you see the patient jogging effortlessly across the car park five minutes later. What should the GP do?",
    "options": [
      "Document objective clinical findings accurately in the medical record and base any medical certification strictly on genuine clinical assessment rather than unverified claims.",
      "Issue the two-week sick note anyway to maintain a good doctor-patient relationship.",
      "Phone the patient's employer immediately to report them.",
      "Confront the patient aggressively in the car park and accuse them of fraud."
    ],
    "answer": 0,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Document objective clinical findings accurately in the medical record and base any medical certification strictly on genuine clinical assessment rather than unverified claims.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P34",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "An adult with capacity refuses a recommended urgent procedure after understanding the risks. What is the ethical approach?",
    "options": [
      "Perform the procedure by force.",
      "Respect the decision, continue compassionate dialogue and supportive care, and seek senior advice.",
      "Ask their partner to sign instead.",
      "Threaten the patient."
    ],
    "answer": 1,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Respect the decision, continue compassionate dialogue and supportive care, and seek senior advice.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P35",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A pharmaceutical sales representative offers to sponsor a lavish dinner at an upscale restaurant for all junior doctors on your firm in exchange for attending a 10-minute presentation on their new anticoagulant. What should you do?",
    "options": [
      "Accept the invitation enthusiastically since junior doctors are underpaid.",
      "Decline the lavish hospitality, as accepting disproportionate gifts or hospitality from industry risks creating conflicts of interest and undermining public trust in impartial prescribing.",
      "Accept the dinner and agree to prescribe their anticoagulant exclusively for the next month.",
      "Ask the representative to pay the money directly into your personal bank account instead."
    ],
    "answer": 1,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Decline the lavish hospitality, as accepting disproportionate gifts or hospitality from industry risks creating conflicts of interest and undermining public trust in impartial prescribing.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P36",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "While travelling on a train, you open your laptop to work on an audit spreadsheet containing 200 patients' hospital numbers, postcodes, and surgical outcomes. The passenger next to you can clearly see your screen. What should you do?",
    "options": [
      "Ask the passenger next to you to sign a non-disclosure agreement.",
      "Continue working because hospital numbers are not as sensitive as full names.",
      "Close the laptop immediately—identifiable patient data should never be viewed in public spaces or stored unencrypted on personal devices without institutional governance approval.",
      "Angle the screen slightly away and keep editing the patient records."
    ],
    "answer": 2,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Close the laptop immediately—identifiable patient data should never be viewed in public spaces or stored unencrypted on personal devices without institutional governance approval.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P37",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A colleague asks you to sign a form confirming they attended a mandatory resuscitation training session yesterday, even though you know they left after the first 15 minutes to attend a personal appointment. What should you do?",
    "options": [
      "Sign the form using an illegible signature so it cannot be traced back to you.",
      "Report them immediately to the GMC without speaking to them first.",
      "Sign the form to help out a friend who is normally very reliable.",
      "Refuse to sign the false declaration, explain honestly that you cannot verify attendance for a session they missed, and encourage them to book onto the next makeup session."
    ],
    "answer": 3,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Refuse to sign the false declaration, explain honestly that you cannot verify attendance for a session they missed, and encourage them to book onto the next makeup session.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P38",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient from a minority religious background requests to be examined by a female doctor for an intimate gynaecological examination. Currently, only male doctors are scheduled on the acute assessment unit. How should you respond?",
    "options": [
      "Acknowledge her request respectfully, arrange for a female doctor from another team if clinically safe to wait briefly, or offer a female chaperone and explain clearly if urgent clinical intervention cannot be delayed.",
      "Perform the intimate examination without a chaperone to save time.",
      "Tell her that religious preferences have no place in a modern secular hospital.",
      "Tell the patient she must accept a male doctor immediately or leave the hospital untreated."
    ],
    "answer": 0,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Acknowledge her request respectfully, arrange for a female doctor from another team if clinically safe to wait briefly, or offer a female chaperone and explain clearly if urgent clinical intervention cannot be delayed.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P39",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You discover that a close friend in your medical school cohort has posted a selfie on a public Instagram account taken inside an anatomy dissection room with cadaveric tissue visible in the background. What should you do?",
    "options": [
      "Like and comment on the post so they know you saw it.",
      "Contact your friend immediately, explain that photographing cadaveric material breaches human tissue legislation and dignity standards, and urge them to delete the post immediately and self-report to the anatomy lead.",
      "Share the photo in your year-group WhatsApp chat to warn others.",
      "Ignore it because the cadaver's face is not visible."
    ],
    "answer": 1,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Contact your friend immediately, explain that photographing cadaveric material breaches human tissue legislation and dignity standards, and urge them to delete the post immediately and self-report to the anatomy lead.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P40",
    "section": "SJT",
    "topic": "Confidentiality & autonomy",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A seriously ill patient expresses distress and says their current support is inadequate. What is the most appropriate response?",
    "options": [
      "Ignore their concerns.",
      "Listen compassionately, seek prompt senior and specialist support, and ensure their immediate wellbeing is addressed.",
      "Lecture the patient.",
      "End the consultation and withdraw care."
    ],
    "answer": 1,
    "explanation": "Respect confidentiality and individual autonomy, obtain appropriate consent or guidance, and make proportionate disclosures only when justified. Best response: Listen compassionately, seek prompt senior and specialist support, and ensure their immediate wellbeing is addressed.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P41",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You arrive on the ward at 08:00 and notice your fellow FY1 colleague smells strongly of alcohol, is slurring their words, and drops a tray of blood bottles. They beg you not to say anything because they are going through a difficult divorce. What must you do?",
    "options": [
      "Announce to the entire nursing station that your colleague is drunk on duty.",
      "Cover their clinical tasks quietly for the morning until they sober up.",
      "Prioritize patient safety immediately by advising them not to see patients, escalating confidentially to your supervising registrar/consultant right away so safe cover is arranged and occupational health support is offered.",
      "Send them to the staff canteen for strong black coffee and check on them in two hours."
    ],
    "answer": 2,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Prioritize patient safety immediately by advising them not to see patients, escalating confidentially to your supervising registrar/consultant right away so safe cover is arranged and occupational health support is offered.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P42",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A senior consultant regularly belittles and shouts at junior doctors and medical students during ward rounds in front of patients, leaving a trainee in tears today. What is the most constructive course of action?",
    "options": [
      "Tell the trainee to toughen up because humiliation is a traditional part of surgical training.",
      "Spread rumours about the consultant's personal life among the nursing staff.",
      "Shout back at the consultant in front of the patients to defend your colleague.",
      "Support your distressed colleague privately first, document specific examples of the behaviour, and raise the concern through appropriate channels (educational supervisor, Freedom to Speak Up Guardian, or clinical director)."
    ],
    "answer": 3,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Support your distressed colleague privately first, document specific examples of the behaviour, and raise the concern through appropriate channels (educational supervisor, Freedom to Speak Up Guardian, or clinical director).",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P43",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are co-authoring a clinical audit paper with two other medical students. One student contributed zero data collection or writing but asks to be listed as first author because they need publications for their residency application. How should you respond?",
    "options": [
      "Discuss authorship criteria transparently (e.g., ICMJE guidelines), explain that authorship order must reflect genuine intellectual and practical contribution, and offer them a specific task to earn co-authorship fairly.",
      "Remove their name entirely from the project without telling them.",
      "Submit the paper with their name as first author and then email the journal editor secretly to complain.",
      "Agree to make them first author to avoid conflict within your friendship group."
    ],
    "answer": 0,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Discuss authorship criteria transparently (e.g., ICMJE guidelines), explain that authorship order must reflect genuine intellectual and practical contribution, and offer them a specific task to earn co-authorship fairly.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P44",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "During a busy clinic, a nurse practitioner disagrees with your proposed antibiotic choice for a patient with cellulitis, pointing out that local guidelines recently changed due to resistance patterns. How should you react?",
    "options": [
      "Dismiss her input because doctors have higher authority over prescribing decisions than nurses.",
      "Thank her for flagging the update, check the current hospital antimicrobial guideline together, and adjust the prescription appropriately if indicated.",
      "Tell her to prescribe it herself if she thinks she knows better.",
      "Prescribe your original choice anyway so you do not lose face in front of the patient."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Thank her for flagging the update, check the current hospital antimicrobial guideline together, and adjust the prescription appropriately if indicated.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P45",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You accidentally broke a portable ultrasound probe while moving the machine between bays, causing a crack in the transducer head. Nobody witnessed it. What should you do?",
    "options": [
      "Put the probe back in its holder and pretend you never touched the machine.",
      "Immediately label the probe as faulty so it is not used on patients (which could cause electrical/image hazards), and report the accidental damage honestly to the nurse in charge and medical physics department.",
      "Blame the cleaning staff who were in the bay earlier.",
      "Tape over the crack with surgical tape and continue scanning patients."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Immediately label the probe as faulty so it is not used on patients (which could cause electrical/image hazards), and report the accidental damage honestly to the nurse in charge and medical physics department.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P46",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A colleague consistently arrives 30 minutes late for morning ward rounds, leaving you to prepare all the patient lists and blood results alone every day. What is the best first step?",
    "options": [
      "Complain about them loudly to every patient on the ward round.",
      "Report them immediately to the hospital medical director without speaking to them.",
      "Speak to your colleague privately in a non-confrontational manner to understand if there is an underlying personal or health issue, explain the impact on workload and patient care, and seek a shared solution.",
      "Start arriving 30 minutes late yourself so the workload is split equally."
    ],
    "answer": 2,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Speak to your colleague privately in a non-confrontational manner to understand if there is an underlying personal or health issue, explain the impact on workload and patient care, and seek a shared solution.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P47",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "While reviewing a research dataset prepared by a senior registrar for a poster presentation, you notice that three outlier data points that weakened the study's statistical significance have been quietly deleted without explanation. What should you do?",
    "options": [
      "Delete two more outliers to make the p-value even smaller.",
      "Secretly alter the numbers back right before printing without telling anyone.",
      "Ignore the discrepancy because your name is on the poster and getting published helps your CV.",
      "Raise the discrepancy constructively with the registrar first to ask if there was a valid pre-specified exclusion criterion; if it represents deliberate data manipulation, refuse to be associated with falsified data and escalate to the research supervisor."
    ],
    "answer": 3,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Raise the discrepancy constructively with the registrar first to ask if there was a valid pre-specified exclusion criterion; if it represents deliberate data manipulation, refuse to be associated with falsified data and escalate to the research supervisor.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P48",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A relative raises a concern about a delay in a patient's care. What should you do?",
    "options": [
      "Listen calmly, respect confidentiality, apologise for distress and arrange prompt review by the responsible team.",
      "Ignore them.",
      "Blame another team.",
      "Argue with them."
    ],
    "answer": 0,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Listen calmly, respect confidentiality, apologise for distress and arrange prompt review by the responsible team.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P49",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are asked by a consultant to perform an audit of hand-hygiene compliance on your ward. You observe that while nurses achieve 95% compliance, several senior surgeons enter patient bays without washing their hands. How should you present your findings?",
    "options": [
      "Falsify the surgical numbers upward so you do not upset the consultants who will grade your placement.",
      "Present the objective, anonymised audit data accurately and constructively at the departmental governance meeting, focusing on system barriers (e.g., gel dispenser placement) and shared patient safety standards.",
      "Only present the nursing compliance data and omit the medical staff results completely.",
      "Name and shame the individual surgeons on a public noticeboard in the hospital canteen."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Present the objective, anonymised audit data accurately and constructively at the departmental governance meeting, focusing on system barriers (e.g., gel dispenser placement) and shared patient safety standards.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P50",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A fellow student is struggling with anxiety and says they have been using medication that was not prescribed for them. What is the appropriate response?",
    "options": [
      "Ask to share it.",
      "Encourage prompt professional support and advise against using someone else's prescription.",
      "Publicly shame them.",
      "Reassure them that all medicines are harmless."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Encourage prompt professional support and advise against using someone else's prescription.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P51",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "During a multidisciplinary team (MDT) meeting, a physiotherapist raises concerns that an elderly stroke patient is not safe to be discharged home today, whereas the bed manager is pressuring the medical team to free up the bed immediately. What should take priority?",
    "options": [
      "Discharging the patient to a corridor chair while waiting for transport.",
      "Discharging the patient immediately to satisfy hospital bed-flow targets.",
      "Prioritizing patient safety by listening carefully to the physiotherapist's functional assessment, reviewing home support arrangements, and delaying discharge until safe care is confirmed.",
      "Telling the physiotherapist that bed managers outrank allied health professionals."
    ],
    "answer": 2,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Prioritizing patient safety by listening carefully to the physiotherapist's functional assessment, reviewing home support arrangements, and delaying discharge until safe care is confirmed.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P52",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You receive a glowing thank-you card and a £200 cash gift from the grateful family of a patient you cared for after a complex recovery. What is the most appropriate response?",
    "options": [
      "Accept the cash quietly and do not declare it on the hospital gift register.",
      "Tell the family that £200 is not enough to cover the hours you worked.",
      "Keep the £200 cash and split it with the ward nurses.",
      "Thank the family warmly for their kindness, politely decline the personal cash gift in accordance with hospital probity policies, and suggest they donate to the official hospital charity fund if they wish."
    ],
    "answer": 3,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Thank the family warmly for their kindness, politely decline the personal cash gift in accordance with hospital probity policies, and suggest they donate to the official hospital charity fund if they wish.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P53",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A fellow medical student asks you for the exact clinical scenarios that came up in your OSCE exam earlier that morning, as their afternoon circuit uses the same stations. What should you do?",
    "options": [
      "Politely decline to share specific exam content, explaining that doing so undermines exam fairness and academic integrity, while wishing them well.",
      "Give them misleading information so they fail and your rank improves.",
      "Post the station checklist in the student group chat.",
      "Share all the station details so your friend gets a high mark."
    ],
    "answer": 0,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Politely decline to share specific exam content, explaining that doing so undermines exam fairness and academic integrity, while wishing them well.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P54",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You notice that a locum doctor on your ward consistently copies and pastes the previous day's examination findings into patients' notes without actually examining the patients. What should you do?",
    "options": [
      "Copy and paste their notes too to save time during morning rounds.",
      "Raise your concern with your supervising registrar or clinical lead, as documenting unperformed examinations compromises patient safety and falsifies medical records.",
      "Confront the locum doctor aggressively in front of a patient.",
      "Ignore it because the locum doctor is only contracted for two weeks."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Raise your concern with your supervising registrar or clinical lead, as documenting unperformed examinations compromises patient safety and falsifies medical records.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P55",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A newly arrived international medical graduate (IMG) colleague is struggling to navigate the hospital's electronic prescribing system and feels isolated from the team. How can you best support them?",
    "options": [
      "Complain to your registrar that the new doctor is slowing down the ward.",
      "Offer to spend 15 minutes walking them through the electronic prescribing shortcuts, introduce them to the ward team at coffee break, and encourage them to ask questions anytime.",
      "Do all their electronic prescribing for them without showing them how the system works.",
      "Tell them to read the 400-page IT manual at home over the weekend."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Offer to spend 15 minutes walking them through the electronic prescribing shortcuts, introduce them to the ward team at coffee break, and encourage them to ask questions anytime.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P56",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient tells you they want to make a formal complaint because a consultant spoke to them dismissively during clinic. How should you respond?",
    "options": [
      "Refuse to give them the complaints contact details unless they put their complaint in writing first.",
      "Defend the consultant blindly and tell the patient they misunderstood.",
      "Listen empathetically without being defensive, apologize for their distress, and provide clear, impartial information on how to contact the hospital's Patient Advice and Liaison Service (PALS) or complaints team.",
      "Agree with the patient that the consultant is terrible and always rude."
    ],
    "answer": 2,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Listen empathetically without being defensive, apologize for their distress, and provide clear, impartial information on how to contact the hospital's Patient Advice and Liaison Service (PALS) or complaints team.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P57",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are assigned to complete a mandatory online infection-control module by Friday, alongside heavy ward duties. A colleague offers to click through the module using your login while you finish discharge summaries. What should you do?",
    "options": [
      "Let them complete it for you and return the favour next month.",
      "Mark the module as completed on your portfolio without actually taking it.",
      "Accept the offer so both ward work and mandatory compliance get done on time.",
      "Decline the offer—completing mandatory training is a personal professional responsibility, and sharing login credentials breaches IT security and probity standards."
    ],
    "answer": 3,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Decline the offer—completing mandatory training is a personal professional responsibility, and sharing login credentials breaches IT security and probity standards.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P58",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "During an emergency team response, you notice a colleague is becoming fatigued and their performance is deteriorating. What should you do?",
    "options": [
      "Promptly alert the team lead and offer appropriate support within your competence.",
      "Criticise them loudly.",
      "Interrupt the team's work without coordinating.",
      "Wait silently."
    ],
    "answer": 0,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Promptly alert the team lead and offer appropriate support within your competence.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P59",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A surgical registrar asks you to sign a retrospective logbook entry claiming you assisted in five laparoscopic appendicectomies last month so you can meet your portfolio requirements, even though you only observed two. What should you do?",
    "options": [
      "Accept gratefully because everyone inflates their surgical logbooks.",
      "Decline politely, explaining that you must maintain strict honesty in your training portfolio, and ask if you can scrub in for upcoming cases to earn the remaining three legitimately.",
      "Sign the form and forge the registrar's counter-signature.",
      "Report the registrar to the police for fraud."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Decline politely, explaining that you must maintain strict honesty in your training portfolio, and ask if you can scrub in for upcoming cases to earn the remaining three legitimately.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P60",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are running 35 minutes late in an outpatient clinic because an earlier patient required urgent emotional support after receiving a serious diagnosis. The next patient in the waiting room is visibly irritated by the delay. How should you begin the consultation?",
    "options": [
      "Rush through the consultation in two minutes without apologizing to catch up on time.",
      "Apologize sincerely for the delay without breaching the previous patient's confidentiality, thank them for their patience, and give them your full, unhurried clinical attention.",
      "Explain in detail that the previous patient just found out they had terminal cancer.",
      "Blame the clinic nurses for overbooking your appointment list."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Apologize sincerely for the delay without breaching the previous patient's confidentiality, thank them for their patience, and give them your full, unhurried clinical attention.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P61",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A medical student notices that a consultant forgot to apply alcohol hand gel before examining an immunocompromised neutropenic patient. What is the most appropriate way to intervene?",
    "options": [
      "Ask the patient to tell the consultant to wash their hands.",
      "Say nothing because questioning a consultant's hygiene is inappropriate.",
      "Politely and discreetly offer the consultant a squirt of alcohol gel or point to the dispenser before they touch the patient, framing it around protecting the neutropenic patient.",
      "Report the consultant to infection control after the examination is finished."
    ],
    "answer": 2,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Politely and discreetly offer the consultant a squirt of alcohol gel or point to the dispenser before they touch the patient, framing it around protecting the neutropenic patient.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P62",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You overhear two junior doctors laughing in the staff canteen about the physical appearance and weight of an obese patient admitted earlier that morning. What should you do?",
    "options": [
      "Record their conversation on your phone and upload it online.",
      "Tell the obese patient what the doctors were saying about them.",
      "Laugh along so you fit in with the ward team.",
      "Calmly remind your colleagues that mocking patients is unprofessional and disrespectful, even behind closed doors, and steer the conversation back to clinical care."
    ],
    "answer": 3,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Calmly remind your colleagues that mocking patients is unprofessional and disrespectful, even behind closed doors, and steer the conversation back to clinical care.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P63",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A research supervisor asks you to recruit patients into a clinical trial in A&E, offering you a £50 voucher for every patient you consent. You realize this creates financial pressure to rush consent conversations with acutely unwell patients. What should you do?",
    "options": [
      "Raise your ethical concern about per-patient recruitment incentives with your supervisor or the ethics committee, and ensure every potential participant receives unhurried, pressure-free information.",
      "Consent unconscious patients without telling their families.",
      "Keep the vouchers secret from the university finance office.",
      "Recruit as many patients as possible quickly to maximize your voucher earnings."
    ],
    "answer": 0,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Raise your ethical concern about per-patient recruitment incentives with your supervisor or the ethics committee, and ensure every potential participant receives unhurried, pressure-free information.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P64",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "During a busy on-call shift, you realize you forgot to chase an afternoon CT abdomen result for a patient with abdominal pain before handing over to the night team. You are already on the bus home when you remember. What should you do?",
    "options": [
      "Go to sleep and check the scan result tomorrow morning at 08:00.",
      "Immediately phone the night on-call doctor covering the ward, apologize for the omission, explain the clinical context, and ask them to review the CT report promptly.",
      "Text a medical student to check the CT scan and interpret it.",
      "Hope the radiology department calls the ward if anything is abnormal."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Immediately phone the night on-call doctor covering the ward, apologize for the omission, explain the clinical context, and ask them to review the CT report promptly.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P65",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A cleaner asks about safety precautions before entering a restricted area. What is appropriate?",
    "options": [
      "Reveal unrelated confidential details.",
      "Ensure they receive the relevant safety information from the responsible team while protecting unnecessary private details.",
      "Tell them to ignore precautions.",
      "Refuse to help."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Ensure they receive the relevant safety information from the responsible team while protecting unnecessary private details.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P66",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient offers a modest thank-you gift. What is appropriate?",
    "options": [
      "Ask for a favour in return.",
      "Respond rudely.",
      "Thank them, follow local gift policies and ensure no influence on care.",
      "Demand a more expensive gift."
    ],
    "answer": 2,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Thank them, follow local gift policies and ensure no influence on care.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P67",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You notice a fellow student copying answers from another student's paper during a summative written medical school exam. What is the most appropriate action?",
    "options": [
      "Ignore it because reporting a peer is disloyal.",
      "Copy the answers yourself so you are not at a disadvantage.",
      "Tap the cheating student on the shoulder and shout at them during the silent exam.",
      "Quietly raise your hand and alert an exam invigilator discreetly so they can observe and handle the situation according to university exam regulations."
    ],
    "answer": 3,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Quietly raise your hand and alert an exam invigilator discreetly so they can observe and handle the situation according to university exam regulations.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P68",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A consultant asks you to write a discharge letter for a patient you have never met, stating \"Discharge diagnosis: Viral gastroenteritis,\" even though the patient's notes show persistent bloody diarrhoea and weight loss that have not yet been investigated. What should you do?",
    "options": [
      "Review the patient and their notes, and politely clarify the concerning red-flag symptoms (bloody diarrhoea, weight loss) with the consultant before finalizing the discharge summary or arranging urgent outpatient colonoscopy.",
      "Discharge the patient without writing any diagnosis on the summary.",
      "Tell the patient to go to a different hospital for a second opinion.",
      "Write \"Viral gastroenteritis\" exactly as told so you do not annoy the consultant."
    ],
    "answer": 0,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Review the patient and their notes, and politely clarify the concerning red-flag symptoms (bloody diarrhoea, weight loss) with the consultant before finalizing the discharge summary or arranging urgent outpatient colonoscopy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P69",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are leading a small student revision group and notice one member consistently dominates every discussion, interrupting quieter students whenever they try to speak. How should you handle this?",
    "options": [
      "Kick the talkative student out of the study group immediately.",
      "Acknowledge the talkative student's enthusiasm while actively inviting quieter members by name to share their thoughts, establishing balanced turn-taking rules for the group.",
      "Cancel all future revision sessions.",
      "Ignore the dynamic because assertive students make better doctors anyway."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Acknowledge the talkative student's enthusiasm while actively inviting quieter members by name to share their thoughts, establishing balanced turn-taking rules for the group.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P70",
    "section": "SJT",
    "topic": "Teamwork & integrity",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient requests an early repeat prescription, but records raise a safety concern. What should you do?",
    "options": [
      "Approve immediately to avoid conflict.",
      "Respond without judgement, check the records with the responsible clinician and arrange a safe review of their needs.",
      "Accuse them publicly.",
      "Refuse all future care."
    ],
    "answer": 1,
    "explanation": "Communicate respectfully, maintain honesty, and address concerns through appropriate professional channels. Best response: Respond without judgement, check the records with the responsible clinician and arrange a safe review of their needs.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P71",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A surgical sponge was inadvertently left inside a patient's abdomen during an emergency laparotomy three days ago, requiring a second operation today to remove it. Under the professional Duty of Candour, what must the surgical team do?",
    "options": [
      "Offer to waive the patient's hospital parking fees in exchange for not filing a complaint.",
      "Tell the patient they need a routine \"second-look washout\" without mentioning the retained sponge.",
      "Speak openly and honestly with the patient (and family if desired) as soon as possible, give a clear account of what happened, offer a sincere apology, explain the corrective surgery, and log a serious incident investigation.",
      "Wait until the patient asks why they are going back to theatre before mentioning the sponge."
    ],
    "answer": 2,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Speak openly and honestly with the patient (and family if desired) as soon as possible, give a clear account of what happened, offer a sincere apology, explain the corrective surgery, and log a serious incident investigation.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P72",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A clinic has one scarce treatment resource and two patients with different levels of urgency. One has significant symptoms; the other is stable and influential. How should the team decide?",
    "options": [
      "Divide the resource without assessing suitability.",
      "Choose randomly without assessment.",
      "Prioritise influence.",
      "Use objective clinical need and urgency with senior support, monitoring and arranging further resources."
    ],
    "answer": 3,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Use objective clinical need and urgency with senior support, monitoring and arranging further resources.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P73",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A young patient is fearful about a proposed serious treatment and their family disagrees with their decision. What should the team do?",
    "options": [
      "Explore their fears, provide age-appropriate support and obtain senior and appropriate legal or safeguarding advice.",
      "Treat secretly without appropriate safeguards.",
      "Send them away without support.",
      "Dismiss the concerns."
    ],
    "answer": 0,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Explore their fears, provide age-appropriate support and obtain senior and appropriate legal or safeguarding advice.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P74",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "During an infectious disease outbreak, personal protective equipment (PPE) supplies run critically low, and a ward manager orders you to enter a high-risk aerosol-generating procedure room wearing only a standard paper surgical mask instead of a fit-tested respirator. What should you do?",
    "options": [
      "Enter the room immediately without a respirator because doctors must always sacrifice their own safety.",
      "Escalate immediately to your clinical lead and infection control—clinicians have a duty to care for patients, but also a right and duty not to place themselves at preventable, severe risk without appropriate PPE while alternative safe staffing/equipment is sourced.",
      "Refuse to treat any patients on the ward for the rest of the month.",
      "Take a respirator from the intensive care unit without telling anyone."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Escalate immediately to your clinical lead and infection control—clinicians have a duty to care for patients, but also a right and duty not to place themselves at preventable, severe risk without appropriate PPE while alternative safe staffing/equipment is sourced.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P75",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A genetic result may have implications for a relative, but the patient does not wish to share it. What should the team do?",
    "options": [
      "Disclose immediately without assessment.",
      "Encourage voluntary disclosure, assess foreseeable harm and seek specialist confidentiality guidance before any exceptional disclosure.",
      "Declare all results public.",
      "Destroy the result."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Encourage voluntary disclosure, assess foreseeable harm and seek specialist confidentiality guidance before any exceptional disclosure.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P76",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You notice that an elderly inpatient who lives alone has multiple bruises of varying ages on her forearms and flinches whenever her adult son raises his voice during visits. What is your professional responsibility?",
    "options": [
      "Ask the son directly in front of the patient whether he has been hitting his mother.",
      "Ignore the signs because family dynamics are a private matter.",
      "Speak gently and privately with the patient when her son is not present, document the physical findings carefully, and escalate immediately to the hospital adult safeguarding lead.",
      "Confront the son angrily in the corridor and ban him from the hospital."
    ],
    "answer": 2,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Speak gently and privately with the patient when her son is not present, document the physical findings carefully, and escalate immediately to the hospital adult safeguarding lead.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P77",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A pharmaceutical company invites your department to participate in a post-marketing \"seeding study\" that offers generous payments per patient switched to their expensive brand-name statin, with no meaningful scientific hypothesis or control group. What should your department do?",
    "options": [
      "Enroll patients without telling them they are part of a commercial study.",
      "Switch patients to the brand-name statin only if they have private insurance.",
      "Join the study to raise extra funds for departmental Christmas parties.",
      "Decline participation, as financially incentivized studies lacking scientific validity compromise ethical research standards and impartial prescribing."
    ],
    "answer": 3,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Decline participation, as financially incentivized studies lacking scientific validity compromise ethical research standards and impartial prescribing.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P78",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A medical student posts a detailed case story on a public blog about a \"34-year-old opera singer treated at St. Jude's Hospital yesterday for vocal cord haemorrhage.\" No name is mentioned. Is this acceptable?",
    "options": [
      "No—the combination of rare profession, specific age, rare diagnosis, date, and hospital makes the patient easily identifiable (\"jigsaw identification\"), breaching confidentiality.",
      "Yes, as long as the blog post praises the surgical team.",
      "Only if the opera singer does not follow the student's blog.",
      "Yes, because omitting the patient's name guarantees complete anonymity."
    ],
    "answer": 0,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: No—the combination of rare profession, specific age, rare diagnosis, date, and hospital makes the patient easily identifiable (\"jigsaw identification\"), breaching confidentiality.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P79",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient refuses treatment and gives reasons that raise concern about their ability to weigh the decision. What should the team do?",
    "options": [
      "Assume capacity is absent based on diagnosis alone.",
      "Arrange a decision-specific capacity assessment and appropriate senior and legal guidance, respecting safeguards.",
      "Force treatment without assessment.",
      "Ignore deterioration."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Arrange a decision-specific capacity assessment and appropriate senior and legal guidance, respecting safeguards.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P80",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are asked to write a character reference for a former medical student colleague who is applying for a clinical fellowship. You know they were formally disciplined last year for falsifying patient attendance logs, though they passed all subsequent exams. What should you do?",
    "options": [
      "Write a glowing reference omitting any mention of the disciplinary record so they get a fresh start.",
      "Be honest and objective in your reference—either decline to provide a reference if you cannot endorse them wholeheartedly, or provide a balanced, factual account that does not mislead prospective employers on probity matters.",
      "Exaggerate their disciplinary infraction to ensure they are rejected.",
      "Ask the colleague to write the reference themselves and just sign your name."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Be honest and objective in your reference—either decline to provide a reference if you cannot endorse them wholeheartedly, or provide a balanced, factual account that does not mislead prospective employers on probity matters.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P81",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient has a documented decision concerning resuscitation but develops an unrelated acute emergency. What should you do?",
    "options": [
      "Ignore the patient's documented preferences.",
      "Assume the document means no care at all.",
      "Summon appropriate help, address the emergency within your competence and have the team clarify the scope of the documented decision.",
      "Wait without informing anyone."
    ],
    "answer": 2,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Summon appropriate help, address the emergency within your competence and have the team clarify the scope of the documented decision.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P82",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You discover a systematic billing error in your private clinic where 40 patients were accidentally overcharged £75 each for a routine blood panel over the past six months. What should the clinic do?",
    "options": [
      "Credit the £75 toward future visits only if a patient happens to book again.",
      "Quietly lower prices for future patients to balance the books without refunding the overcharged individuals.",
      "Keep the extra funds because none of the patients noticed or complained.",
      "Proactively audit all affected accounts, notify the 40 patients transparently with an apology, and issue full refunds promptly."
    ],
    "answer": 3,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Proactively audit all affected accounts, notify the 40 patients transparently with an apology, and issue full refunds promptly.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P83",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A junior doctor is struggling with severe burnout and depression after a series of traumatic deaths on the ICU, and notices they are making frequent minor prescribing errors. What is the most responsible action?",
    "options": [
      "Recognize that personal health affects patient safety, seek prompt medical support from their GP/occupational health, and discuss temporary workload adjustments confidentially with their educational supervisor.",
      "Self-prescribe antidepressants using a blank hospital prescription pad.",
      "Hide the prescribing errors and hope things improve next month.",
      "Work extra shifts to prove they can overcome the stress independently."
    ],
    "answer": 0,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Recognize that personal health affects patient safety, seek prompt medical support from their GP/occupational health, and discuss temporary workload adjustments confidentially with their educational supervisor.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P84",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "During a medical mission trip abroad, a local clinic offers you—a second-year medical student—the opportunity to perform an unsupervised appendicectomy because they are short of surgeons. How should you respond?",
    "options": [
      "Accept the opportunity because it will look extraordinary on your surgical residency application.",
      "Politely decline—practising far beyond your level of competence and training puts the patient at unacceptable risk of harm, regardless of resource constraints.",
      "Perform the surgery while watching an instructional video on your phone.",
      "Ask another medical student to supervise you while you operate."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Politely decline—practising far beyond your level of competence and training puts the patient at unacceptable risk of harm, regardless of resource constraints.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P85",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A child's injury and the history given raise safeguarding concerns. What should the team do?",
    "options": [
      "Ignore the concern to avoid offence.",
      "Arrange appropriate care, document observations and escalate promptly through safeguarding procedures.",
      "Accuse the family publicly.",
      "Delay assessment without explanation."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Arrange appropriate care, document observations and escalate promptly through safeguarding procedures.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P86",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient asks you whether they should try an unproven, expensive herbal supplement advertised online for curing multiple sclerosis instead of taking their prescribed disease-modifying therapy. How should you respond?",
    "options": [
      "Refuse to discuss complementary therapies during medical consultations.",
      "Mock the patient for believing pseudoscientific internet advertisements.",
      "Listen respectfully to why they are considering the supplement, explain clearly the lack of clinical evidence for its efficacy and potential drug interactions, and emphasize the proven benefits of continuing their prescribed therapy.",
      "Tell them to stop their prescribed therapy for three months to test if the herbal supplement works."
    ],
    "answer": 2,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Listen respectfully to why they are considering the supplement, explain clearly the lack of clinical evidence for its efficacy and potential drug interactions, and emphasize the proven benefits of continuing their prescribed therapy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P87",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are reviewing a junior colleague's discharge summary and notice they wrote \"Patient was non-compliant and difficult\" in a judgmental tone. How should you advise them?",
    "options": [
      "Delete the entire discharge summary and rewrite it yourself without telling them.",
      "Forward the note to the patient's family to show how difficult the patient was.",
      "Leave it unchanged because patients need to know when they are frustrating staff.",
      "Suggest replacing subjective, judgmental labels with objective, factual phrasing (e.g., \"Patient declined physiotherapy after explaining concerns about pain\") to maintain professionalism and prevent bias in future care."
    ],
    "answer": 3,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Suggest replacing subjective, judgmental labels with objective, factual phrasing (e.g., \"Patient declined physiotherapy after explaining concerns about pain\") to maintain professionalism and prevent bias in future care.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P88",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A hospital trust plans to deploy an automated AI triage tool in A&E, and you notice during pilot testing that the algorithm consistently assigns lower urgency scores to female patients presenting with atypical chest pain compared to male patients. What should you do?",
    "options": [
      "Document concrete examples of the disparity and escalate immediately to the clinical safety officer and governance lead so the algorithm is audited and corrected before causing delayed heart-attack care.",
      "Tell female patients to exaggerate their pain scores when using the kiosk.",
      "Turn off the hospital's entire IT network without authorization.",
      "Ignore the pattern because algorithms are mathematically objective and free from human bias."
    ],
    "answer": 0,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Document concrete examples of the disparity and escalate immediately to the clinical safety officer and governance lead so the algorithm is audited and corrected before causing delayed heart-attack care.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P89",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient with capacity refuses a routine blood test before an elective hernia repair because they have a severe needle phobia. How should you respond?",
    "options": [
      "Hold the patient's arm down and take the blood sample quickly before they can react.",
      "Explore their needle phobia empathetically, explain why the pre-operative blood test is important for surgical safety, and offer supportive measures (numbing cream, lying flat, distracting conversation) while respecting their right to refuse.",
      "Cancel their surgery permanently and remove them from the waiting list.",
      "Tell them they are being childish and need to grow up."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Explore their needle phobia empathetically, explain why the pre-operative blood test is important for surgical safety, and offer supportive measures (numbing cream, lying flat, distracting conversation) while respecting their right to refuse.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P90",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "During a consultation, a patient says they are in immediate emotional crisis and do not feel safe. What is the priority?",
    "options": [
      "Offer only a routine appointment in several weeks.",
      "Stay engaged, listen calmly and urgently arrange appropriate crisis support and a safe handover.",
      "Dismiss the concern.",
      "End the conversation without arranging support."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Stay engaged, listen calmly and urgently arrange appropriate crisis support and a safe handover.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P91",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You are asked to witness a consent process when the patient's ability to understand or communicate is uncertain. What should you do?",
    "options": [
      "Sign on their behalf.",
      "Sign without checking.",
      "Raise the concern and request an appropriate capacity and consent review before witnessing.",
      "Guide the patient's hand without assessment."
    ],
    "answer": 2,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Raise the concern and request an appropriate capacity and consent review before witnessing.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P92",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "You discover that your hospital's outpatient appointment letters are printed in tiny 8-point font and sent only in English, causing visually impaired and non-English-speaking patients to miss crucial cancer follow-ups. What is the best action?",
    "options": [
      "Discharge patients automatically after one missed appointment to reduce clinic waiting lists.",
      "Handwrite larger letters for your own patients without addressing the systemic issue.",
      "Assume patients will ask their neighbours to read their mail for them.",
      "Raise the accessibility barrier with the outpatient service manager and patient experience team, proposing large-print formats, translated templates, and automated SMS/phone reminders."
    ],
    "answer": 3,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Raise the accessibility barrier with the outpatient service manager and patient experience team, proposing large-print formats, translated templates, and automated SMS/phone reminders.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P93",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A colleague asks you to cover their Saturday on-call shift at the last minute because they want to attend a concert, offering to pay you £100 cash under the table without notifying medical staffing. What should you do?",
    "options": [
      "Explain that any shift swap must be formally approved and logged through medical staffing/rota coordinators to ensure accurate pay, governance, and medicolegal accountability.",
      "Work the shift and then report your colleague to medical staffing on Monday.",
      "Tell medical staffing that your colleague called in sick so they get paid anyway.",
      "Accept the £100 cash and work the shift quietly without telling medical staffing."
    ],
    "answer": 0,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Explain that any shift swap must be formally approved and logged through medical staffing/rota coordinators to ensure accurate pay, governance, and medicolegal accountability.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P94",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "During a busy ward round, a patient asks a question about their new medication's side effects, and you genuinely do not know the answer. What is the best response?",
    "options": [
      "Invent a plausible-sounding answer so the patient maintains confidence in your medical knowledge.",
      "Admit honestly that you do not know off the top of your head, check the British National Formulary (BNF) or consult the ward pharmacist right away, and return to give the patient an accurate answer.",
      "Tell the patient not to worry about side effects because they rarely happen.",
      "Change the subject quickly and move on to the next bed."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Admit honestly that you do not know off the top of your head, check the British National Formulary (BNF) or consult the ward pharmacist right away, and return to give the patient an accurate answer.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P95",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A medical student notices that a sharps disposal bin in the clinical skills room is overflowing with uncapped needles sticking out of the top. What should the student do?",
    "options": [
      "Push the needles down with a gloved hand to make more room.",
      "Do not place anything further into the overflowing bin, alert the clinical skills technician/nurse immediately to seal and replace it safely, and warn other students away from it.",
      "Leave it as it is because emptying bins is not a medical student's job.",
      "Pour the top needles into a second sharps bin."
    ],
    "answer": 1,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Do not place anything further into the overflowing bin, alert the clinical skills technician/nurse immediately to seal and replace it safely, and warn other students away from it.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  },
  {
    "id": "SJT-P96",
    "section": "SJT",
    "topic": "Ethics & duty of candour",
    "stimulus": "Fictional professional judgement scenario. Choose the best response; do not treat this as clinical, medication or legal instruction.",
    "prompt": "A patient who has just been diagnosed with early-stage colorectal cancer asks you, \"Did I cause this myself by eating too much red meat?\" How should you respond?",
    "options": [
      "Refer them immediately to a psychiatrist for self-blame.",
      "Say \"Yes, poor diet is completely to blame for your cancer.\"",
      "Respond with compassion, explain that while dietary factors can influence statistical risk, cancer arises from complex genetic and environmental interactions, and help them focus constructively on their upcoming curative treatment plan.",
      "Tell them diet has zero connection to bowel cancer so they do not feel guilty."
    ],
    "answer": 2,
    "explanation": "Act transparently, protect dignity and safety, and seek senior guidance when competing duties require judgement. Best response: Respond with compassion, explain that while dietary factors can influence statistical risk, cancer arises from complex genetic and environmental interactions, and help them focus constructively on their upcoming curative treatment plan.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft",
    "reviewStatus": "Provisional single-best-answer training; no supplied key or professional review. Not official SJT marking."
  }
]);
