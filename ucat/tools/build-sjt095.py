"""Editorial adaptation of the user's five 50-question batches (28 selected themes).
The original highly specialized or unsafe scenarios and ambiguous ratings are not published.
The four-point ratings are educational estimates, not professional or official validation.
"""
import json
from pathlib import Path
groups = []
def g(pool, source, topic, title, scenario, kind, items):
    groups.append(dict(pool=pool, source=source, topic=topic, title=title, scenario=scenario, kind=kind, items=items))
# Exam-only scenario groups: 13 groups of five and one of four.
g("exam","1.1","Patient safety","Equipment concern","During a supervised dental placement, a student notices that a piece of equipment has become unsuitable for use. A colleague suggests carrying on to avoid delaying the appointment. The supervisor is nearby.","appropriateness",[
("Pause and promptly ask the supervisor to check the equipment and agree on a safe next step.",0,"This addresses an immediate risk and keeps the decision within supervised practice."),
("Ask the colleague to notify the supervisor while you ensure the equipment is not used.",0,"The risk is contained and responsibility is communicated promptly."),
("Set the equipment aside and remind your colleague about the protocol, but leave informing the supervisor until the end of the session.",1,"Stopping its use is helpful, but an avoidable delay in communicating the concern is not ideal."),
("Raise the concern by blaming the colleague in front of the waiting patient.",2,"Speaking up is useful; public blame is unnecessarily distressing and undermines teamwork."),
("Continue using the equipment to keep the appointment on schedule.",3,"Convenience does not justify knowingly ignoring a safety concern.")])
g("exam","1.2","Confidentiality","A familiar face online","A friend sends you a public social-media post and asks whether someone visible in the background is a patient at your placement. You recognise the person, but the friend has no clinical role.","importance",[
("Avoiding confirmation or denial of the person's patient status.",0,"Confirming an identity can itself disclose confidential information."),
("Checking with the placement supervisor whether the post poses a privacy concern.",0,"Appropriate escalation allows the institution to assess the concern without spreading it."),
("Responding in a polite, reassuring way to your friend.",1,"Respectful communication helps, but protecting confidentiality is more important."),
("Knowing how many views the post has before deciding whether to avoid disclosure.",2,"Reach may affect the institution's response, but not your obligation to protect privacy."),
("Keeping your friend entertained with a subtle hint about the person's identity.",3,"Avoiding awkwardness does not justify exposing private information.")])
g("exam","1.4","Integrity","An inaccurate research abstract","A senior student revises a research abstract with numbers that are inconsistent with the team's verified results. They say that a successful conference submission will help everyone obtain references.","appropriateness",[
("Ask the senior student to check the figures against the underlying data before submission.",0,"Checking evidence openly protects accuracy and is proportionate."),
("Escalate the issue to the research supervisor if the discrepancy is not corrected.",0,"An unresolved integrity concern needs appropriate oversight."),
("Ask to delay submission until the group has checked the figures, without initially specifying why.",1,"Avoiding publication of questionable results is useful, but clarity about the concern is better."),
("Withdraw your name but take no further steps about the incorrect figures.",2,"This protects your own association but leaves the research record at risk."),
("Approve the abstract because the results could help the team.",3,"Personal advantage cannot justify knowingly approving inaccurate evidence.")])
g("exam","2.3","Conflicts of interest","Conference sponsorship","A company offers to cover a student conference's venue costs if the committee gives it an apparently independent teaching slot containing unverified claims. Committee members are excited because funding is tight.","appropriateness",[
("Ask the faculty adviser to review sponsorship rules and preserve independent educational content.",0,"Transparent oversight protects the independence of the event."),
("Negotiate a clearly identified sponsorship arrangement without editorial influence.",0,"This accepts legitimate support while addressing the conflict."),
("Pause negotiations until the committee discusses the offer, but do not raise the misleading claim yet.",1,"A pause creates time for scrutiny, though the key issue should be stated clearly."),
("Tell classmates that you personally disagree with the offer but leave the decision to the chair without raising it formally.",2,"Expressing concern is helpful but an unresolved integrity risk remains."),
("Accept the offer and omit the sponsor's role from publicity.",3,"Concealing a commercial influence misleads attendees.")])
g("exam","2.4","Respect and teamwork","Discriminatory remarks","A patient makes a discriminatory remark to a fellow student in a busy ward. The student appears upset. The nurse in charge is nearby and the patient's ordinary care still needs to be arranged.","appropriateness",[
("Calmly support your colleague and involve the nurse in charge.",0,"This supports the colleague and allows the team to address the behaviour appropriately."),
("Check that the colleague is comfortable and offer to accompany them when raising the incident.",0,"Respectful support and appropriate reporting promote a safe environment."),
("Offer to take over the student's immediate task and check on them later, without addressing the remark at the time.",1,"Practical help is valuable, but the discriminatory behaviour also needs attention."),
("Tell the patient firmly that the remark was unacceptable in a tone that escalates the argument.",2,"Challenging discrimination is appropriate; unnecessary escalation is not."),
("Threaten to withhold the patient's care unless they apologise.",3,"Care must not be used as punishment.")])
g("exam","2.7","Communication","An interpreter is needed","A patient understands only a little of the language used at the clinic. Their adult relative offers to translate an important discussion. The patient seems uncertain, and the supervisor is available.","importance",[
("Ensuring the patient can understand the information and express their own wishes.",0,"Meaningful participation depends on effective communication."),
("Seeking a suitable professional interpreter through the clinic.",0,"Accurate, impartial communication reduces misunderstandings."),
("Considering whether the patient wishes the relative to remain for support.",1,"The patient's preference matters, alongside accurate interpretation."),
("How quickly the clinic can complete the appointment if the relative translates instead.",2,"Convenience is a secondary consideration, not a reason to compromise understanding."),
("Avoiding a qualified interpreter solely because the relative might feel offended.",3,"The relative's preference does not outweigh the patient's ability to understand.")])
g("exam","3.4","Confidentiality","A friend's records","A friend is admitted to the hospital where you are a student. You are not part of their care team. Another student asks you to look at the hospital record so their family can receive an update.","appropriateness",[
("Decline to access records you do not need for your authorised placement responsibilities.",0,"Access requires a legitimate professional purpose, not curiosity."),
("Suggest the family use appropriate channels to contact the treating team, respecting the friend's wishes.",0,"This directs the family to legitimate support without disclosing information."),
("Say you cannot help with the records but offer to pass on a message to your friend through ordinary personal contact.",1,"A personal message may be considerate, although the family should be directed to authorised channels."),
("Tell the other student that looking up the record is wrong but make no suggestion about appropriate routes for the family.",1,"Protecting confidentiality is right; offering a useful alternative would be better."),
("Ask someone else on the ward to obtain the update outside the normal disclosure process.",3,"Using another person's access does not make an unauthorised disclosure acceptable.")])
g("exam","3.5","Honesty and candour","An unexplained past finding","During a placement, a patient asks whether a surprising finding in their records proves that a previous clinician made an error. You do not yet know why the finding occurred, and your supervisor is available.","appropriateness",[
("Acknowledge the patient's concern and ask the supervisor to review the verified information with them.",0,"This respects the concern while avoiding unsupported conclusions."),
("Be clear about what is known and what remains uncertain.",0,"Honesty includes recognising the limits of your knowledge."),
("Tell the patient that you need to ask the supervisor before discussing details, without acknowledging their worry.",1,"Seeking oversight is sound, but the response could be more empathetic."),
("Say the previous clinician probably made a mistake, even though the cause is unverified.",2,"The patient deserves clarity, not speculative blame."),
("Conceal the finding to avoid embarrassing the previous clinician.",3,"Professional loyalty does not justify misleading a patient.")])
g("exam","3.9","Teamwork","Conflicting recommendations","Two qualified professionals disagree about a proposed change to a patient's care. Each asks you, a student, to communicate their recommendation. Neither has consulted the other.","appropriateness",[
("Raise the discrepancy with both professionals and seek a coordinated decision through your supervisor.",0,"Coordinated communication addresses the concern without exceeding a student's role."),
("Ask the supervisor to clarify which plan the team should follow before you communicate it.",0,"Clarification prevents inconsistent messages and inappropriate independent decisions."),
("Tell the first professional that the second disagrees and ask them to sort it out later.",1,"This identifies the conflict, but prompt coordination is preferable."),
("Choose the recommendation from the more senior professional without seeking clarification.",2,"Hierarchy alone cannot resolve a substantive disagreement."),
("Make your own clinical decision to settle the disagreement.",3,"A student should not independently settle a decision outside their competence.")])
g("exam","4.1","Confidentiality","Unapproved digital tool","A fellow student is using a public digital tool to process identifiable placement notes without the institution's authorisation. They believe the tool saves time and ask whether you want to use it too.","appropriateness",[
("Decline to use it, explain the privacy concern and seek advice through the placement's authorised reporting route.",0,"This prevents further exposure and supports an appropriate assessment."),
("Ask the colleague to stop submitting identifiable information while the concern is raised.",0,"Preventing additional disclosure is a useful immediate step alongside escalation."),
("Suggest the student read the institution's digital-tool policy, but do not follow up on the existing exposure.",1,"Checking policy helps, but the already disclosed information also needs attention."),
("Assume replacing names with initials makes the tool appropriate without seeking approval.",2,"Other details may still identify people, and approval matters."),
("Upload additional patient notes to test whether the tool is useful.",3,"Further unauthorised disclosure compounds the concern.")])
g("exam","4.4","Integrity","An assignment deadline","A classmate has been unwell and asks to see your completed individual assignment so they can paraphrase parts before the deadline. The course permits discussion of general concepts but not sharing submitted work.","appropriateness",[
("Decline to share the assignment and suggest asking the course team for an extension.",0,"It protects academic integrity and offers a legitimate way forward."),
("Offer to discuss general concepts or the published marking criteria without sharing your work.",0,"Permitted support helps the classmate learn independently."),
("Decline politely but do not offer a suggestion for getting help.",1,"Maintaining integrity is appropriate; a constructive alternative would be kinder."),
("Send your introduction only and ask them not to copy it.",2,"Even limited sharing of individual assessed work breaches the stated rules."),
("Write the assignment on their behalf because they are ill.",3,"Submitting someone else's work misrepresents authorship.")])
g("exam","4.10","Raising concerns","An impartial assessment","After a student reports a genuine safety concern, the staff member involved suggests the student's upcoming assessment may be affected. The student is unsure what to do.","appropriateness",[
("Explain the situation to the educational supervisor and request an independent assessment.",0,"This addresses the conflict through a fair process."),
("Record the relevant facts accurately and seek confidential guidance through an approved route.",0,"Factual documentation supports a proportionate review."),
("Ask a trusted tutor for advice before raising the assessment issue formally.",1,"Seeking support is sensible, but avoid unnecessary delay if the assessment is imminent."),
("Discuss the allegation with several classmates before seeking institutional help.",2,"Informal discussion may spread unverified claims without resolving the problem."),
("Withdraw a truthful safety report in exchange for a favourable assessment.",3,"This compromises integrity and could leave the safety concern unaddressed.")])
g("exam","5.9","Integrity","Correction after publication","You notice a numerical transcription error in a published student research report. The error changes the apparent magnitude of a result. Your co-author is worried that a correction will be embarrassing.","appropriateness",[
("Verify the source figures and work with the co-author on a transparent correction.",0,"Verification and correction preserve the reliability of the research record."),
("Seek guidance from the research supervisor or editor if the co-author refuses to correct the error.",0,"An unresolved material error should be addressed through appropriate channels."),
("Ask for a meeting to review the discrepancy before making a correction.",1,"A prompt discussion is useful; the meeting should lead to action."),
("Remove the publication from your personal portfolio but leave the published error unaddressed.",2,"This avoids personal promotion without correcting the misleading record."),
("Agree not to mention the error because the report is already published.",3,"Embarrassment does not justify leaving a known material error unaddressed.")])
g("exam","5.7","Communication","A worried caller","A patient calls a clinic seeking important test results. You are a student at the desk and a qualified team member is available. You know the patient is anxious but are not authorised to provide the results independently.","appropriateness",[
("Acknowledge the patient's anxiety, verify the appropriate route with the team and ask the qualified clinician to speak with them.",0,"This combines empathy, confidentiality and appropriate responsibility."),
("Offer to arrange a suitable private, supported discussion through the clinical team.",0,"A planned discussion respects the patient's need for information and support."),
("Tell the patient that you will ask a colleague to call them back, but give no indication of when they can expect an update.",1,"It correctly avoids acting beyond your role, but a clear agreed follow-up is more helpful."),
("Pretend the results have not arrived to avoid worrying the patient.",3,"Protecting someone from worry does not justify dishonesty.")])
# Untimed: separate scenarios with their own context and questions.
g("practice","1.8","Honesty and candour","A corrected near miss","A colleague notices a mistake in a placement record before it affects anyone. The record is corrected. They suggest not mentioning the incident because no harm occurred.","appropriateness",[
("Discuss the appropriate reporting process with the supervisor.",0,"Learning from mistakes can help prevent recurrence, even before harm occurs."),
("Encourage the colleague to participate in reviewing what led to the mistake.",0,"A constructive review supports improvement rather than blame."),
("Make a note to ask your tutor about the process at the next scheduled teaching session.",1,"Seeking guidance is useful, but more immediate clarification may be needed."),
("Confront the colleague in a public area about the error.",2,"Unnecessary public blame can discourage open reporting."),
("Agree to hide the mistake because it was corrected.",3,"Concealment undermines openness and learning.")])
g("practice","1.9","Teamwork","Supporting an overwhelmed peer","A student in your placement group has become overwhelmed after a bereavement. They have missed several agreed tasks and are worried about their progress.","importance",[
("Ensuring shared duties are completed safely and responsibly.",0,"The team must address the effect on others while supporting the student."),
("Helping the student find appropriate welfare or academic support.",0,"Formal support can address the situation fairly and sustainably."),
("Listening to the student's concerns without judgment.",0,"Compassion can help the student engage with support."),
("Keeping other group members informed only about the practical changes they need to know.",1,"Relevant coordination is important, while personal information deserves protection."),
("Preserving attendance records by recording sessions the student did not attend.",3,"Falsifying attendance is not an acceptable solution.")])
g("practice","1.10","Professional boundaries","A substantial gift","A patient you have met during placement offers you a substantial personal financial gift in appreciation. You are concerned that declining may upset them.","appropriateness",[
("Thank the patient warmly, decline the gift and explain your professional boundaries.",0,"A respectful refusal protects both parties from conflicts."),
("Seek guidance from the placement supervisor about handling the offer.",0,"Institutional guidance helps manage the situation transparently."),
("Suggest the patient take time to reconsider before accepting or declining the gift.",2,"This does not establish an appropriate boundary and may encourage the offer."),
("Explain that you appreciate the gesture, but postpone discussing it until the next visit.",1,"The response is polite, though prompt clarity would avoid uncertainty."),
("Accept the gift without telling the supervisor because you intend to use it for a good cause.",3,"A good intention does not remove the conflict of interest.")])
g("practice","2.1","Patient safety","Conflicting paperwork","Before a scheduled procedure, a student notices that two documents disagree about what has been authorised. The team is busy preparing and the supervisor is nearby.","appropriateness",[
("Bring the discrepancy to the attention of the supervising team immediately.",0,"The team needs to verify the information before relying on it."),
("Ask a colleague to help locate the original records while alerting the supervisor.",0,"Gathering relevant information supports timely clarification."),
("Tell an available staff member about the discrepancy but assume they will pass it on without checking.",1,"Raising it helps, but confirming the concern reaches the responsible team is preferable."),
("Record it for your own learning without telling the team straight away.",2,"Reflection is useful but fails to address the immediate issue."),
("Alter the documents yourself to make them agree.",3,"Changing authorised records without authority is dishonest and unsafe.")])
g("practice","2.6","Scope and uncertainty","An unexpected observation","While reviewing material under supervision, you notice an unexpected finding that another student did not mention. You are not sure whether it is significant.","importance",[
("Ensuring a qualified supervisor reviews the finding before relevant decisions are made.",0,"Uncertainty is a reason to seek qualified review, not to conceal the finding."),
("Describing your observation accurately without presenting it as a diagnosis.",0,"Clear, honest communication prevents unsupported conclusions."),
("Checking available authorised context that may help the supervisor understand the finding.",1,"Context is useful if it does not delay timely escalation."),
("Whether your peer might be embarrassed by the observation.",2,"Sensitivity matters in how you communicate, not whether the finding is raised."),
("Keeping the finding secret to protect your peer's assessment.",3,"Personal loyalty must not override appropriate review.")])
g("practice","2.10","Raising concerns","Checks signed in advance","You notice routine safety checks have been recorded as completed before they actually take place. Another student tells you this is common and worries that reporting it will cause tension.","appropriateness",[
("Raise the discrepancy promptly through the designated supervision or reporting route.",0,"Unreliable checks undermine safety and should be addressed."),
("Document objectively what you observed without making unsupported allegations.",0,"Factual records help ensure fair review."),
("Ask the colleague who noticed the same issue to seek advice with you.",1,"Working together can help, but it should not delay reporting."),
("Attempt to resolve the problem privately by asking staff to redo the checks but never report the inaccurate records.",2,"This may improve immediate checks while leaving the integrity concern unresolved."),
("Agree to sign future checks before completing them.",3,"Signing incomplete checks misrepresents what has been done.")])
g("practice","3.6","Communication","Checking understanding","A caregiver is given important information at the end of an appointment. They nod politely but seem uncertain. They and the team do not share a fluent language.","importance",[
("Arranging suitable language support through the team.",0,"Reliable communication is necessary for understanding."),
("Checking understanding respectfully rather than relying on nodding.",0,"A nod alone does not establish comprehension."),
("Providing accessible written information in a suitable format alongside the discussion.",1,"Written material can reinforce, but not replace, effective communication."),
("Keeping the appointment on schedule.",2,"Efficiency is secondary to making sure the caregiver understands."),
("Avoiding questions because the caregiver might feel embarrassed.",3,"Respectful clarification is more helpful than leaving uncertainty unresolved.")])
g("practice","3.8","Professionalism online","An identifiable anecdote","A student posts a placement anecdote on a public revision account. Although it contains no name, the combination of unusual details could identify an individual. Their followers are sharing it widely.","appropriateness",[
("Contact the student privately to explain the risk and ask them to stop sharing the post.",0,"Prompt and respectful action addresses the ongoing privacy concern."),
("Seek guidance through the placement's appropriate reporting route.",0,"The institution can assess potential disclosure and respond appropriately."),
("Remind the student to review professional social-media guidance, without discussing the specific post.",1,"Education is helpful, but the immediate concern also needs addressing."),
("Publicly criticise the student while quoting the original identifying details.",2,"Criticism can amplify the privacy breach."),
("Repost the anecdote because it does not contain a name.",3,"Other details can still identify an individual.")])
g("practice","3.10","Fairness","Costs and patient preferences","A patient is concerned about the cost of different options discussed during a supervised consultation. They appear worried that the team will judge their financial circumstances.","importance",[
("Making sure the patient receives understandable information about reasonable available options.",0,"Informed choice requires accessible, balanced information."),
("Encouraging discussion of affordability and appropriate support with the qualified team.",0,"This can help address barriers without pressuring the patient."),
("Respecting the patient's informed preferences.",0,"The patient's circumstances and values matter in decisions."),
("The student's preference for a particular learning experience.",2,"Educational goals may matter to training, but never take priority over the person receiving care."),
("How much personal benefit the student might gain from the patient's choice.",3,"Personal benefit should not influence a patient's options.")])
g("practice","5.6","Professional identity","Misleading profile","A student advertises paid advice online using a title that wrongly implies they are already a qualified professional. Their classmates are impressed by the profile's popularity.","appropriateness",[
("Explain to the student why their title and claims could mislead the public.",0,"Accurate representation of qualifications is fundamental to trust."),
("Seek advice from the school's professionalism lead if the misleading claims continue.",0,"Appropriate escalation protects others and supports fair handling."),
("Suggest that they rewrite their profile to accurately state their status, without discussing the wider concern.",1,"Correcting the title helps, but the misleading advice also needs addressing."),
("Post a mocking comment about the student on the public profile.",2,"Public ridicule is not a constructive way to address the concern."),
("Promote the account without checking the accuracy of its stated qualifications.",3,"This spreads misleading information and undermines public trust.")])
g("practice","5.10","Professional boundaries","A private arrangement","At the end of a community placement, a family asks a student to take on a private role unrelated to the student's placement responsibilities. The student wants to help but is unsure about the boundaries.","appropriateness",[
("Thank the family and clarify with the supervisor what professional boundaries apply before agreeing to anything.",0,"Seeking guidance protects the family and the student."),
("Help the family contact appropriate existing support services through the placement team.",0,"A legitimate support route responds to their needs without blurring roles."),
("Say you will think about it and contact the supervisor later.",1,"Pausing is wise, but promptly clarifying boundaries would be more helpful."),
("Agree informally to help once without addressing the possible conflict.",2,"Even an informal arrangement can create unclear responsibilities."),
("Accept a continuing private arrangement and conceal it from the placement team.",3,"Secrecy prevents appropriate boundary and responsibility checks.")])
g("practice","1.6","Fairness","Limited learning appointments","A teaching clinic has fewer appointment opportunities than expected. Students suggest prioritising people who are more grateful or easier to work with. The supervisor will set a fair allocation process.","importance",[
("Using relevant, consistent and fair allocation criteria.",0,"Fair allocation should not be based on popularity or personal preference."),
("Referring decisions to the responsible supervisor.",0,"Oversight promotes consistency and accountability."),
("Explaining the process respectfully to people affected.",1,"Clear communication helps maintain trust alongside a fair policy."),
("Whether the allocation is easier for the students to organise.",2,"Practical convenience is secondary to an equitable process."),
("Whether a person would give a student a better review.",3,"Personal gain is not a valid allocation criterion.")])
g("practice","1.7","Respect and autonomy","Different preferences","A patient expresses a cultural preference about how an appointment is conducted. The student is unsure how it can be accommodated within the clinic's usual arrangements.","appropriateness",[
("Listen respectfully and discuss the preference with the patient and supervising team.",0,"This supports individualised care and appropriate oversight."),
("Explore reasonable alternatives with the team rather than assuming the preference is impossible.",0,"Collaborative problem-solving respects the patient."),
("Explain the usual process politely but do not yet explore alternatives.",1,"Clear explanation helps, although a discussion of alternatives is preferable."),
("Assume that everyone from the same cultural background will have the same preference.",2,"Stereotyping undermines individualised communication."),
("Dismiss the preference solely because it is unfamiliar.",3,"Unfamiliarity is not a reason to disregard a person's concerns.")])
g("practice","2.5","Scope and uncertainty","A task beyond experience","A busy team member asks a student to take responsibility for a task they have not been trained or authorised to perform. The delay is inconvenient but a supervisor is available.","appropriateness",[
("Explain the limitation and ask the supervisor to arrange appropriate support.",0,"Staying within competence and seeking help protects the people involved."),
("Offer to help with a different task that is within your authorised role.",0,"This contributes to teamwork without exceeding competence."),
("Decline the task and wait without telling the team why.",1,"Declining is sensible, but clear communication would help coordinate the work."),
("Attempt only part of the unfamiliar task without checking whether it is authorised.",2,"Partial participation may still exceed the student's competence."),
("Claim to be trained so you can complete the task independently.",3,"Dishonesty and acting outside competence create avoidable risk.")])
assert len(groups)==28
root=Path(__file__).resolve().parents[1]
pools={"exam":[],"practice":[]}
answer_labels={
 "appropriateness":["Very appropriate","Appropriate, but not ideal","Inappropriate, but not awful","Very inappropriate"],
 "importance":["Very important","Important","Of minor importance","Not important at all"]
}
for j,gp in enumerate(groups,1):
 pool=gp["pool"]
 gid=f"SJT095-{'E' if pool=='exam' else 'P'}-{j:02d}"
 for k,(prompt,answer,reason) in enumerate(gp["items"],1):
  pools[pool].append(dict(id=f"{gid}-Q{k:02d}",section="SJT",topic=gp["topic"],difficulty="Stretch",groupId=gid,groupTitle=gp["title"],collection="SJT v0.9.5 · "+("Mock form" if pool=="exam" else "Untimed scenarios"),stimulus=gp["title"]+"\n\n"+gp["scenario"],prompt="Rate the "+gp["kind"]+" of this consideration or response:\n\n"+prompt,options=answer_labels[gp["kind"]],answer=answer,explanation=reason,source="Original editorial adaptation of user-supplied SJT batch "+gp["source"],reviewStatus="Provisional educational rating; not professionally calibrated."))
assert len(pools["exam"])==69 and len(pools["practice"])==70
for p in pools.values():
 assert all(q["answer"] in range(4) and len(q["options"])==4 for q in p)
 assert len({q["id"] for q in p})==len(p)
out=root/"question-bank"/"sjt095.js"
out.write_text("/* Fresh v0.9.5: selected, revised original scenarios; provisional general ethics. */\n"+"window.FRESH_UCAT_BANK.push(..."+json.dumps(pools["practice"],ensure_ascii=False,separators=(",",":"))+");\n"+"window.FRESH_UCAT_EXAM_BANK.push(..."+json.dumps(pools["exam"],ensure_ascii=False,separators=(",",":"))+");\n"+"window.FRESH_UCAT_SECTION_MOCKS.SJT=[{id:\"F095-SJT-01\",questions:"+json.dumps([q["id"] for q in pools["exam"]])+ ",provisional:true}];\n")
from collections import Counter
print({k:(len(v),dict(Counter(q["answer"] for q in v))) for k,v in pools.items()})
