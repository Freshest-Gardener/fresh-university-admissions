/* Independently rewritten logic exercises from maintainer-supplied 100-question draft. */
window.FRESH_UCAT_BANK.push(...[
  {
    "id": "DM-L001",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nK → C; C → E; ¬E",
    "prompt": "Which conclusion is justified?",
    "options": [
      "E",
      "¬K",
      "K",
      "C"
    ],
    "answer": 1,
    "explanation": "Contraposition twice gives ¬E → ¬C → ¬K.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L002",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nH ∨ M; M → A; ¬A",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬H ∧ ¬M",
      "A",
      "H ∧ ¬M",
      "M ∧ ¬H"
    ],
    "answer": 2,
    "explanation": "¬A forces ¬M. The inclusive disjunction then forces H.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L003",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\n¬(S ∧ A); S",
    "prompt": "Which conclusion is justified?",
    "options": [
      "A",
      "¬S",
      "S ∧ A",
      "¬A"
    ],
    "answer": 3,
    "explanation": "The conjunction is false; since S is true, A must be false.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L004",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\n¬(U ∨ O)",
    "prompt": "Which statement is equivalent?",
    "options": [
      "¬U ∧ ¬O",
      "U ∧ O",
      "U ∧ ¬O",
      "¬U ∧ O"
    ],
    "answer": 0,
    "explanation": "De Morgan's law negates both alternatives.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L005",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nF → (T ∧ Q); ¬Q",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬F",
      "F",
      "T",
      "¬T"
    ],
    "answer": 0,
    "explanation": "Since Q is false, the required conjunction is false; F cannot hold.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L006",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\n(F ∨ H) → B; ¬B",
    "prompt": "Which conclusion is justified?",
    "options": [
      "F ∨ H",
      "¬F ∧ ¬H",
      "F ∧ ¬H",
      "H ∧ ¬F"
    ],
    "answer": 1,
    "explanation": "Contraposition and De Morgan give neither F nor H.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L007",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nC → exactly one of L and T; C; L",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬C",
      "¬L",
      "¬T",
      "T"
    ],
    "answer": 2,
    "explanation": "Exactly one of L and T holds when C holds; L is already true.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L008",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nP → Q; Q → (R ∧ S); ¬R",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬S",
      "Q",
      "P",
      "¬P"
    ],
    "answer": 3,
    "explanation": "R is false, so Q is false and therefore P is false.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L009",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nD → (¬P ∧ ¬I); I",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬D",
      "P",
      "¬P",
      "D"
    ],
    "answer": 0,
    "explanation": "I contradicts the required ¬I whenever D holds.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L010",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nV → I; B → ¬V; ¬I",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬V",
      "B",
      "¬B",
      "V"
    ],
    "answer": 0,
    "explanation": "Contraposition rules out V; B is undetermined.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L011",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nD → E; C → O; D ∨ C",
    "prompt": "Which conclusion is justified?",
    "options": [
      "D ∧ C",
      "E ∨ O",
      "E ∧ O",
      "¬O"
    ],
    "answer": 1,
    "explanation": "At least one antecedent holds, so at least one consequent holds.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L012",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nA → ¬B; ¬B → C; C → ¬D; D",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬A ∧ ¬B",
      "A ∧ B",
      "¬A ∧ B",
      "A ∧ ¬B"
    ],
    "answer": 2,
    "explanation": "D forces ¬C, hence B, hence ¬A.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L013",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nP → (¬I ∧ ¬W)",
    "prompt": "Which observation establishes a violation?",
    "options": [
      "¬P ∧ I",
      "P ∧ ¬I ∧ ¬W",
      "W alone",
      "P ∧ W"
    ],
    "answer": 3,
    "explanation": "Only P together with W establishes a violation of the implication.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L014",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nUnless O, P occurs; ¬P",
    "prompt": "Which conclusion is justified?",
    "options": [
      "O",
      "¬O",
      "P",
      "O is false or P is true"
    ],
    "answer": 0,
    "explanation": "Unless O means ¬O → P. Contraposition yields O.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L015",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\n(A ∧ P) → Y; A; ¬Y",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬P",
      "P",
      "¬A",
      "Y"
    ],
    "answer": 0,
    "explanation": "If A and P were both true, Y would hold. A is true, so P is false.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L016",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nM ∨ R; M → K; R → L; ¬K ∧ ¬L",
    "prompt": "Which conclusion is justified?",
    "options": [
      "K and L must both be true",
      "The premises are inconsistent",
      "M must be true consistently",
      "R must be true consistently"
    ],
    "answer": 1,
    "explanation": "¬K and ¬L force ¬M and ¬R, contradicting M ∨ R.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L017",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nS → A; (N ∧ H) → L; ¬S; ¬L",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬H",
      "A",
      "¬N ∨ ¬H",
      "¬N"
    ],
    "answer": 2,
    "explanation": "¬L rules out N and H together, not either one individually.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L018",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nAll S are B; no B is F",
    "prompt": "Which conclusion is justified?",
    "options": [
      "Some S are F",
      "All B are S",
      "All non-S are F",
      "No S is F"
    ],
    "answer": 3,
    "explanation": "S is contained in B and B is disjoint from F.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L019",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nX → (Y ∨ Z); Y → W; Z → W; X",
    "prompt": "Which conclusion is justified?",
    "options": [
      "W",
      "Y",
      "Z",
      "Y ∧ Z"
    ],
    "answer": 0,
    "explanation": "Whichever alternative holds, W follows.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L020",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nD ↔ (R ∧ F); D",
    "prompt": "Which conclusion is justified?",
    "options": [
      "R ∧ F",
      "Exactly one of R and F",
      "¬R",
      "¬F"
    ],
    "answer": 0,
    "explanation": "The forward direction forces both required conditions.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L021",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nC → D; ¬D → N; ¬N",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬D",
      "D",
      "C",
      "¬C"
    ],
    "answer": 1,
    "explanation": "Contraposition of the second rule yields D, not C.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L022",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nM only if E; M",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬M",
      "E guarantees M",
      "E",
      "¬E"
    ],
    "answer": 2,
    "explanation": "M only if E means M → E.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L023",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\n(A ∨ B) → C; (C ∨ D) → E; ¬E",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬A but D could hold",
      "C ∧ ¬D",
      "A ∨ B",
      "¬A ∧ ¬B ∧ ¬C ∧ ¬D"
    ],
    "answer": 3,
    "explanation": "Working backwards excludes C,D and then A,B.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L024",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nNot all A are C; all V are A",
    "prompt": "Which conclusion is justified?",
    "options": [
      "Some A are not C",
      "Some V are not C",
      "No V is C",
      "All C are A"
    ],
    "answer": 0,
    "explanation": "The first premise directly asserts an A outside C.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L025",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\n(P ∧ ¬Q) → A; (P ∧ Q) → D; P; ¬A",
    "prompt": "Which conclusion is justified?",
    "options": [
      "Q ∧ D",
      "¬Q",
      "¬D",
      "¬P"
    ],
    "answer": 0,
    "explanation": "P with ¬A excludes ¬Q; Q then triggers D.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L026",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nQ → (H ∧ E); H ∧ E",
    "prompt": "Which conclusion is justified?",
    "options": [
      "H ∧ E occurs only if Q",
      "Q is undetermined",
      "Q must hold",
      "¬Q must hold"
    ],
    "answer": 1,
    "explanation": "Affirming the consequent would be invalid; Q could hold or not.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L027",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nR ∨ L; R → ¬S; S",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬R ∧ ¬L",
      "R ∧ L",
      "L ∧ ¬R",
      "R ∧ ¬L"
    ],
    "answer": 2,
    "explanation": "S forces ¬R, so L is the remaining alternative.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L028",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nO → M; M → R; ¬R",
    "prompt": "Which conclusion is justified?",
    "options": [
      "O",
      "M",
      "R",
      "¬O"
    ],
    "answer": 3,
    "explanation": "Contraposition gives ¬R → ¬M → ¬O.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L029",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nA → (W ∨ C); ¬W ∧ ¬C",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬A",
      "A",
      "W",
      "C"
    ],
    "answer": 0,
    "explanation": "Both alternatives are false, so A must be false.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L030",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nAll S are A; some A are P; no P is D",
    "prompt": "Which conclusion is justified?",
    "options": [
      "Some A are not D",
      "No S is D",
      "Some S are P",
      "All non-D are A"
    ],
    "answer": 0,
    "explanation": "The existing A∩P member cannot be D.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L031",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nP → Q; ¬P → R; ¬Q",
    "prompt": "Which conclusion is justified?",
    "options": [
      "Q ∧ R",
      "R",
      "¬R",
      "P"
    ],
    "answer": 1,
    "explanation": "¬Q gives ¬P, and that implies R.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L032",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nV only if C ∧ P; ¬V",
    "prompt": "Which conclusion is justified?",
    "options": [
      "¬P must hold",
      "¬C ∨ ¬P must hold",
      "Neither C nor P is determined",
      "¬C must hold"
    ],
    "answer": 2,
    "explanation": "Necessary conditions may hold even when V is false.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L033",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nF → S; S → N; ¬N",
    "prompt": "Which conclusion is justified?",
    "options": [
      "F",
      "S",
      "N",
      "¬F ∧ ¬S"
    ],
    "answer": 3,
    "explanation": "Work backwards twice using contraposition.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L034",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\nB → (S ∨ R); S → ¬F; B ∧ F",
    "prompt": "Which conclusion is justified?",
    "options": [
      "R",
      "S",
      "S ∧ R",
      "¬B"
    ],
    "answer": 0,
    "explanation": "F rules out S; B requires S or R, leaving R.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L035",
    "section": "DM",
    "topic": "Formal logic",
    "stimulus": "Treat letters as propositions. → means implies, ↔ means if and only if, ¬ means not, ∧ means and, ∨ means inclusive or.\n\n(A ∧ B) → C; (C ∨ D) → E; A ∧ B ∧ ¬D",
    "prompt": "Which conclusion is justified?",
    "options": [
      "C ∧ E",
      "¬E",
      "C but E undetermined",
      "D"
    ],
    "answer": 0,
    "explanation": "A and B force C; C alone is enough for E.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L036",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Eligibility E requires both F and M (E → F ∧ M).",
    "prompt": "How are F and M together related to eligibility?",
    "options": [
      "Neither relationship is established",
      "Necessary but not established as sufficient",
      "Sufficient but not established as necessary",
      "Both necessary and sufficient"
    ],
    "answer": 1,
    "explanation": "E implies both, but the converse was not given.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L037",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A requires T. S is sufficient for R.",
    "prompt": "What necessarily follows?",
    "options": [
      "R → S",
      "A → S",
      "¬T → ¬A",
      "T → A"
    ],
    "answer": 2,
    "explanation": "A → T is equivalent to its contrapositive.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L038",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A club qualifies for a grant if and only if its accounts are balanced and attendance exceeds 85%.",
    "prompt": "Which guarantees failure to qualify?",
    "options": [
      "Balanced accounts and 88% attendance",
      "Attendance of 86% alone",
      "One department exceeding its own target",
      "Unbalanced accounts, even with 92% attendance"
    ],
    "answer": 3,
    "explanation": "The biconditional requires both conditions.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L039",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A package is released only if inspected and labelled.",
    "prompt": "Which is necessary for release?",
    "options": [
      "Inspection",
      "Inspection alone guarantees release",
      "A red label specifically",
      "Neither inspection nor labelling"
    ],
    "answer": 0,
    "explanation": "Release implies inspection and labelling.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L040",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Every G is L. L alone does not guarantee P.",
    "prompt": "Which describes L?",
    "options": [
      "Necessary for G; not sufficient for P",
      "Sufficient for G and necessary for P",
      "Both necessary and sufficient for G",
      "Neither necessary nor sufficient for G"
    ],
    "answer": 0,
    "explanation": "G → L, and L → P is explicitly not guaranteed.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L041",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A director must have ten years of experience. Ten years plus a specified degree guarantees appointment.",
    "prompt": "What is established?",
    "options": [
      "The degree alone guarantees appointment",
      "Experience is necessary; experience plus degree is sufficient",
      "Experience alone is sufficient",
      "The degree alone is necessary"
    ],
    "answer": 1,
    "explanation": "The first rule gives a requirement and the second gives a sufficient combination.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L042",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Every N has D, but some D do not have N.",
    "prompt": "How is D related to N?",
    "options": [
      "Both necessary and sufficient",
      "Neither relationship is established",
      "Necessary but not established as sufficient",
      "Sufficient but not established as necessary"
    ],
    "answer": 2,
    "explanation": "N → D, with a counterexample to D → N.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L043",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Passing S and E guarantees release. A release always requires S. A package was not released.",
    "prompt": "What follows?",
    "options": [
      "¬S alone necessarily",
      "¬E alone necessarily",
      "¬S ∧ ¬E necessarily",
      "¬S ∨ ¬E"
    ],
    "answer": 3,
    "explanation": "Contrapositive of S ∧ E → release. A full biconditional is unnecessary.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L044",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Fellowship requires registration R. F and P together guarantee R.",
    "prompt": "What is necessary for fellowship?",
    "options": [
      "R",
      "F",
      "P",
      "F and P together"
    ],
    "answer": 0,
    "explanation": "Registration is required; other routes may exist.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L045",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "T guarantees S; S sometimes occurs without T.",
    "prompt": "What is T for S?",
    "options": [
      "Sufficient but not established as necessary",
      "Necessary but not established as sufficient",
      "Both necessary and sufficient",
      "Neither relationship is established"
    ],
    "answer": 0,
    "explanation": "T → S but S → T fails.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L046",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A candidate is rejected if their score is below 70 or their submission is incomplete.",
    "prompt": "What is necessary to avoid rejection?",
    "options": [
      "Incomplete submission",
      "Score at least 70 and a complete submission",
      "Score at least 70 or a complete submission",
      "Score above 95"
    ],
    "answer": 1,
    "explanation": "Negate the disjunction using De Morgan's law.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L047",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "M implies C, and C implies M.",
    "prompt": "How is M related to C?",
    "options": [
      "Sufficient but not established as necessary",
      "Neither relationship is established",
      "Both necessary and sufficient",
      "Necessary but not established as sufficient"
    ],
    "answer": 2,
    "explanation": "Both directions are explicitly given.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L048",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Access A requires a badge B and permission P. No sufficiency rule is given.",
    "prompt": "What can be guaranteed?",
    "options": [
      "B alone guarantees A",
      "P alone guarantees A",
      "B and P necessarily guarantee A",
      "B and P are necessary; sufficiency is not established"
    ],
    "answer": 3,
    "explanation": "A → (B ∧ P), not the converse.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L049",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "X is necessary for Y; Y is necessary for Z.",
    "prompt": "What follows?",
    "options": [
      "X is necessary for Z",
      "X is sufficient for Z",
      "Z is necessary for X",
      "X and Z are unrelated"
    ],
    "answer": 0,
    "explanation": "Z → Y → X.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L050",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "P is sufficient for Q and Q for R.",
    "prompt": "What follows?",
    "options": [
      "¬R is sufficient for ¬P",
      "¬P is sufficient for ¬R",
      "R is sufficient for P",
      "P is necessary for R"
    ],
    "answer": 0,
    "explanation": "P → R, so ¬R → ¬P.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L051",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "An archivist may access a record only if consent C or permission E exists.",
    "prompt": "What follows?",
    "options": [
      "Both C and E must hold",
      "If neither C nor E holds, access is prohibited",
      "C alone guarantees access",
      "E is individually necessary"
    ],
    "answer": 1,
    "explanation": "Access → C ∨ E; contrapose.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L052",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Divisibility by 4 guarantees evenness; evenness is necessary for divisibility by 4.",
    "prompt": "Which has the same structure?",
    "options": [
      "All rectangles are squares",
      "Being a rectangle and a triangle are equivalent",
      "Being a square guarantees being a rectangle; being a rectangle is necessary for being a square",
      "Being a square is necessary for being a rectangle"
    ],
    "answer": 2,
    "explanation": "A sufficient condition and its necessary consequent describe the same arrow.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L053",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Unless E and T both hold, approval A is denied.",
    "prompt": "What follows?",
    "options": [
      "E alone guarantees approval",
      "Either E or T guarantees approval",
      "Approval is necessary for E",
      "E and T are both required for approval"
    ],
    "answer": 3,
    "explanation": "A → E ∧ T.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L054",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A normal check N is compatible with fault U. A passed test C rules out fault O.",
    "prompt": "What follows?",
    "options": [
      "O → ¬C",
      "U → ¬N",
      "O → C",
      "N → ¬U"
    ],
    "answer": 0,
    "explanation": "C → ¬O is equivalent to O → ¬C.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L055",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Exemption E is granted if P or H holds, and only in those cases.",
    "prompt": "How is P ∨ H related to E?",
    "options": [
      "Both necessary and sufficient",
      "Necessary but not established as sufficient",
      "Sufficient but not established as necessary",
      "Neither relationship is established"
    ],
    "answer": 0,
    "explanation": "Both directions hold.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L056",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "The implication A → B is false.",
    "prompt": "What must hold?",
    "options": [
      "A ∧ B",
      "A ∧ ¬B",
      "¬A ∧ B",
      "¬A ∧ ¬B"
    ],
    "answer": 1,
    "explanation": "This is the only falsifying assignment.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L057",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Honours H requires high rank T and complete records W. A learner has T and W but not H.",
    "prompt": "Does this violate the rule?",
    "options": [
      "Yes: high rank guarantees H",
      "No: W implies ¬H",
      "No: the stated conditions are only necessary",
      "Yes: T ∧ W is sufficient"
    ],
    "answer": 2,
    "explanation": "H → T ∧ W does not force H from T and W.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L058",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A is sufficient for ¬B.",
    "prompt": "What is B sufficient for?",
    "options": [
      "A",
      "B being false",
      "A and B both true",
      "¬A"
    ],
    "answer": 3,
    "explanation": "A → ¬B contraposes to B → ¬A.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L059",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A booking T is approved if and only if W and H hold and a block B is absent.",
    "prompt": "Which condition is necessary?",
    "options": [
      "¬B",
      "B",
      "W alone guarantees T",
      "H is not needed"
    ],
    "answer": 0,
    "explanation": "The biconditional explicitly requires absence of B.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L060",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Every square is a rectangle and every rectangle a quadrilateral.",
    "prompt": "What is being a rectangle?",
    "options": [
      "Necessary for being a square and sufficient for being a quadrilateral",
      "Sufficient for being a square and necessary for being a quadrilateral",
      "Both necessary and sufficient for being a square",
      "Neither necessary nor sufficient for being a quadrilateral"
    ],
    "answer": 0,
    "explanation": "Square → rectangle → quadrilateral.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L061",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A room closes whenever sensor N activates.",
    "prompt": "What is equivalent?",
    "options": [
      "N is necessary for closure",
      "If the room is not closed, N did not activate",
      "Closure implies N",
      "No N guarantees an open room"
    ],
    "answer": 1,
    "explanation": "N → C is equivalent to ¬C → ¬N.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L062",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "P is necessary for Q; P is false.",
    "prompt": "What follows?",
    "options": [
      "Q is undetermined",
      "P is also sufficient for Q",
      "Q is false",
      "Q is true"
    ],
    "answer": 2,
    "explanation": "Q → P; contraposition.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L063",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A score above 75 guarantees a pass except when the safety check fails.",
    "prompt": "Which guarantees a pass under this rule?",
    "options": [
      "Score 80 alone",
      "Safety check passed alone",
      "Score 70 and safety check passed",
      "Score above 75 and safety check passed"
    ],
    "answer": 3,
    "explanation": "The rule gives sufficiency for the conjunction.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L064",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Compare 'P only if Q' with 'not Q only if not P'.",
    "prompt": "What relationship do they express?",
    "options": [
      "The same implication",
      "Contradictory implications",
      "A biconditional",
      "Denying the antecedent"
    ],
    "answer": 0,
    "explanation": "P → Q and ¬Q → ¬P are contrapositives.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L065",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A valid form S requires a signature A and quantity Q.",
    "prompt": "Which is necessary?",
    "options": [
      "Quantity Q",
      "Quantity alone is sufficient",
      "Signature alone is sufficient",
      "Neither A nor Q is required"
    ],
    "answer": 0,
    "explanation": "S → A ∧ Q.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L066",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A low p-value P is neither necessary nor sufficient for an underlying effect T.",
    "prompt": "What does this mean?",
    "options": [
      "Absence of P proves falsehood",
      "A true effect can lack P and P can occur without a true effect",
      "All true effects have P",
      "P guarantees truth"
    ],
    "answer": 1,
    "explanation": "Both proposed implication directions can fail.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L067",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A grant is awarded if and only if the score is at least 15 and membership at least six months.",
    "prompt": "Which applicant qualifies?",
    "options": [
      "Score 14; two years",
      "Score 22; membership unknown",
      "Score 15; six months",
      "Score 18; four months"
    ],
    "answer": 2,
    "explanation": "Both thresholds must be satisfied.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L068",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "A → B is given.",
    "prompt": "What additional condition makes A necessary for B?",
    "options": [
      "¬B → ¬A",
      "A ∨ B",
      "¬A ∧ B",
      "¬A → ¬B"
    ],
    "answer": 3,
    "explanation": "The first is equivalent to B → A.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L069",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Process C requires equipment G; equipment N is sufficient for process V.",
    "prompt": "What must hold?",
    "options": [
      "Without G, C cannot be performed under the rule",
      "V cannot use G",
      "G alone guarantees C",
      "N is necessary for V"
    ],
    "answer": 0,
    "explanation": "C → G gives ¬G → ¬C.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L070",
    "section": "DM",
    "topic": "Necessary & sufficient conditions",
    "stimulus": "Winning W requires U and Z; meeting both does not guarantee winning.",
    "prompt": "How are U and Z together related to W?",
    "options": [
      "Necessary but not established as sufficient",
      "Sufficient but not established as necessary",
      "Both necessary and sufficient",
      "Neither relationship is established"
    ],
    "answer": 0,
    "explanation": "W → U ∧ Z, but the converse fails.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L071",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "All award-winning teams practise daily. Team T practises daily, so T won an award.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Valid universal instantiation",
      "Affirming the consequent",
      "Modus ponens",
      "Modus tollens"
    ],
    "answer": 1,
    "explanation": "Daily practice may occur without winning.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L072",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A new transport system has a cost, so it must never be adopted, whatever its benefits.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Appeal to popularity",
      "Equivocation",
      "Ignoring comparative costs and benefits",
      "Circular reasoning"
    ],
    "answer": 2,
    "explanation": "The existence of a cost alone does not establish a negative overall balance.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L073",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "After a new study timetable, average marks rose. The school attributes the entire rise to it.",
    "prompt": "Which answer best addresses the argument?",
    "options": [
      "Every student used the same pen",
      "Marks never vary",
      "The timetable was colourful",
      "Other relevant factors and cohort ability did not change materially"
    ],
    "answer": 3,
    "explanation": "A causal attribution requires excluding relevant competing changes.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L074",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A board supports an expansion. Therefore concerns about limited supervision are necessarily false.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Appeal to authority",
      "Slippery slope",
      "Straw man",
      "Gambler's fallacy"
    ],
    "answer": 0,
    "explanation": "Board agreement does not resolve the supervision evidence.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L075",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A teacher argues for less paper waste but sometimes prints notes. Therefore their argument should be ignored.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Tu quoque",
      "False dilemma",
      "Fallacy of division",
      "Post hoc"
    ],
    "answer": 0,
    "explanation": "Personal inconsistency does not refute the argument.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L076",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "If we allow ten extra minutes of library access, eventually nobody will ever leave. Therefore no extension is acceptable.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Appeal to tradition",
      "Slippery slope",
      "Affirming the consequent",
      "Circular reasoning"
    ],
    "answer": 1,
    "explanation": "The asserted chain of consequences lacks support.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L077",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "No competitor delivers faster than X. Therefore X delivers strictly faster than every competitor.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Ad hominem",
      "Appeal to ignorance",
      "Ties have been ignored",
      "Gambler's fallacy"
    ],
    "answer": 2,
    "explanation": "No one is faster permits another to be equally fast.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L078",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "88% prefer interface A to B, so A is 88% more accurate.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Denying the antecedent",
      "Circular reasoning",
      "Fallacy of composition",
      "Preference is confused with accuracy"
    ],
    "answer": 3,
    "explanation": "Preference and accuracy measure different things.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L079",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A machine ran safely for twelve weeks, so it is guaranteed safe for decades.",
    "prompt": "Which answer best addresses the argument?",
    "options": [
      "The observation period cannot establish long-term reliability",
      "The machine has a manual",
      "The test lasted 84 days",
      "The machine has a serial number"
    ],
    "answer": 0,
    "explanation": "Short observation does not rule out long-term faults.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L080",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "Profit encourages innovation. A group has no profit incentive, so it cannot innovate.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Denying the antecedent",
      "Affirming the consequent",
      "Straw man",
      "Appeal to tradition"
    ],
    "answer": 0,
    "explanation": "P → Q does not establish ¬P → ¬Q.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L081",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A plant grows better with an appropriate amount of water, so unlimited watering must always produce better growth.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "False dichotomy",
      "Unjustified linear extrapolation",
      "Begging the question",
      "Ad hominem"
    ],
    "answer": 1,
    "explanation": "A beneficial range does not establish benefit without limit.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L082",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "Nobody has proved our claim false, therefore our claim is true.",
    "prompt": "Which answer best addresses the argument?",
    "options": [
      "Tu quoque",
      "Straw man",
      "Appeal to ignorance",
      "Fallacy of division"
    ],
    "answer": 2,
    "explanation": "Lack of disproof is not proof.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L083",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A proposal extends opening hours until 8pm. Its opponent says it demands that staff work nonstop all day.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Circular reasoning",
      "Equivocation",
      "Post hoc",
      "Straw man"
    ],
    "answer": 3,
    "explanation": "The actual proposal was distorted into a stronger one.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L084",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A material is naturally occurring, so it must be more reliable than a manufactured alternative.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Appeal to nature",
      "Slippery slope",
      "Affirming the consequent",
      "Fallacy of composition"
    ],
    "answer": 0,
    "explanation": "Origin alone does not establish reliability.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L085",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A method has been used for centuries, so it must be effective.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Appeal to tradition",
      "False dichotomy",
      "Tu quoque",
      "Affirming the consequent"
    ],
    "answer": 0,
    "explanation": "Longevity is not evidence of efficacy.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L086",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "This software is superior because it is better than every competing program.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Appeal to pity",
      "Circular reasoning",
      "Denying the antecedent",
      "Slippery slope"
    ],
    "answer": 1,
    "explanation": "The premise repeats the conclusion without independent support.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L087",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A costly monitoring tool is valuable in a high-risk workshop. Therefore it must be equally valuable in every classroom.",
    "prompt": "Which answer best addresses the argument?",
    "options": [
      "Workshops employ staff",
      "The classrooms contain chairs",
      "Classrooms have sufficiently similar risks and benefits",
      "The tool has a power supply"
    ],
    "answer": 2,
    "explanation": "The inference assumes the relevant circumstances transfer.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L088",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "Users of tool X complete tasks more slowly. Which fact best strengthens a causal explanation?",
    "prompt": "Which answer best addresses the argument?",
    "options": [
      "Some chose X because tasks were difficult",
      "X is blue",
      "Weather varies",
      "Users were randomly assigned to X or an alternative with comparable baseline ability"
    ],
    "answer": 3,
    "explanation": "Random assignment reduces confounding from self-selection.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L089",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "If everyone follows a checklist, all errors will be eliminated. An error occurred, so someone skipped it.",
    "prompt": "Which answer best addresses the argument?",
    "options": [
      "The checklist would prevent every relevant error if followed",
      "The checklist has ten lines",
      "Staff use pens",
      "Errors are recorded monthly"
    ],
    "answer": 0,
    "explanation": "The deduction depends on the strong guarantee in the first premise.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L090",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "Two unrelated national trends rise over the same decade. One must have caused the other.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Correlation mistaken for causation",
      "Straw man",
      "Circular reasoning",
      "Fallacy of division"
    ],
    "answer": 0,
    "explanation": "Parallel trends alone do not establish causality.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L091",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "An applicant has never captained a team; therefore they cannot have leadership potential.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Appeal to ignorance",
      "A narrow indicator is treated as necessary for a broader ability",
      "Slippery slope",
      "Tu quoque"
    ],
    "answer": 1,
    "explanation": "Leadership can be demonstrated in other ways.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L092",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "All ten early users of a product succeeded, but later users had mixed results. Early use guarantees success.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Straw man",
      "Equivocation",
      "Selection differences and small-sample uncertainty",
      "Appeal to nature"
    ],
    "answer": 2,
    "explanation": "Different groups and finite samples do not establish a universal causal guarantee.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L093",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A school promises a 'light' workload. The books are physically light, so the promise is fulfilled.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Gambler's fallacy",
      "Denying the antecedent",
      "Appeal to popularity",
      "Equivocation"
    ],
    "answer": 3,
    "explanation": "Light changes meaning from effort to physical weight.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L094",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "If it rains, the grass gets wet. Grass is wet, therefore it rained.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Affirming the consequent",
      "Modus ponens",
      "Modus tollens",
      "Valid disjunction elimination"
    ],
    "answer": 0,
    "explanation": "Sprinklers or other causes could also wet grass.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L095",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A fixed budget can buy one costly machine or many basic tools. A committee weighs the forgone tools.",
    "prompt": "Which answer best addresses the argument?",
    "options": [
      "Opportunity cost",
      "Slippery slope",
      "Ad hominem",
      "Circular reasoning"
    ],
    "answer": 0,
    "explanation": "Choosing one option sacrifices the next-best alternative.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L096",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "78% of respondents believe a policy is harmful. Therefore objective harm occurred in exactly 78%.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Affirming the consequent",
      "Confusing beliefs with observed outcomes",
      "Fallacy of composition",
      "Tu quoque"
    ],
    "answer": 1,
    "explanation": "Surveyed opinions do not measure actual effects.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L097",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "All certified members passed an exam. Kim is certified. Therefore Kim passed the exam.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Denying the antecedent",
      "Equivocation",
      "Valid universal instantiation",
      "Affirming the consequent"
    ],
    "answer": 2,
    "explanation": "Apply the universal statement to Kim.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L098",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "We cannot fund every proposal, therefore we should fund none.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Post hoc",
      "Appeal to tradition",
      "Fallacy of division",
      "False dilemma"
    ],
    "answer": 3,
    "explanation": "Partial funding is an alternative.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L099",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "People who use a study planner earn higher marks; therefore planners cause higher marks.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "Confounding by existing study habits",
      "Lead-time bias",
      "Gambler's fallacy",
      "Truncated scale"
    ],
    "answer": 0,
    "explanation": "Existing conscientiousness could influence both planner use and marks.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  },
  {
    "id": "DM-L100",
    "section": "DM",
    "topic": "Argument structure & flaws",
    "stimulus": "A test is either perfect or useless. It is not perfect, so it is useless.",
    "prompt": "Which logical assessment is best?",
    "options": [
      "A false dichotomy makes the argument unsound",
      "Ad hominem and circular reasoning",
      "Slippery slope and appeal to nature",
      "Equivocation and gambler's fallacy"
    ],
    "answer": 0,
    "explanation": "The inference is valid from its premises, but a useful imperfect test is possible.",
    "difficulty": "Stretch",
    "source": "Edited maintainer-supplied draft"
  }
]);
