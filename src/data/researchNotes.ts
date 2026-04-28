export interface ResearchNote {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  date: string;
  fullNote: string;
}

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    id: 'sham-acupuncture',
    title: 'Why sham acupuncture is difficult to design',
    summary:
      'Designing a credible placebo for acupuncture is an unsolved methodological problem. Unlike a sugar pill, sham needling may itself have physiological effects.',
    tags: ['methodology', 'placebo', 'trial design'],
    date: '2024-09-12',
    fullNote: `Randomized controlled trials require a control condition that is inert — a placebo. In pharmacology, a sugar pill can be identical in appearance and texture to the active drug, making blinding relatively straightforward. Acupuncture presents a fundamentally different problem.

The main strategies for sham acupuncture include:

**Non-insertive sham**: A device that appears to needle but retracts into a handle without skin penetration (e.g., Streitberger needle). Studies have shown that some participants cannot reliably distinguish real from sham. However, even light skin contact may produce neurological responses.

**Off-point needling**: Inserting at locations not traditionally used as acupuncture points. The assumption is that these locations are inert. But the nervous system does not necessarily respect classical point maps — skin is innervated everywhere, and needling anywhere triggers sensory input.

**Minimal acupuncture**: Shallow insertion at non-traditional sites. This is used in some German trials. But it still breaks the skin and may activate A-delta fibers.

The deeper problem is that the biological mechanisms of acupuncture — if real — are not point-specific in the way that traditional theory describes. If needle stimulation anywhere produces some of the effects, then sham controls are not truly inert.

This does not mean acupuncture trials are worthless. It means that when acupuncture outperforms sham, we cannot easily say why. And when acupuncture equals sham but both outperform no treatment, we have learned something real: that the therapeutic encounter, expectancy, and context produce measurable effects — which is itself an important finding.

The methodological problem with sham acupuncture is not an excuse to abandon rigor. It is a call for more thoughtful trial design and more honest interpretation of results.`,
  },
  {
    id: 'placebo-biology',
    title: 'Why placebo is not biologically silent',
    summary:
      'The placebo effect is not simply "imagination." It involves measurable neurobiological changes including endogenous opioid release and autonomic shifts.',
    tags: ['placebo', 'neuroscience', 'pain science'],
    date: '2024-09-28',
    fullNote: `When acupuncture produces effects similar to sham acupuncture, a common conclusion is: "It is just placebo." This framing misunderstands what placebo is.

Placebo responses involve:

**Endogenous opioid release**: Studies using naloxone (an opioid blocker) have demonstrated that some placebo analgesia is reversed by blocking opioid receptors — meaning the body released real opioids in response to the placebo.

**Autonomic changes**: Expectancy of pain relief can measurably alter heart rate variability, cortisol levels, and inflammatory markers.

**Conditioned responses**: If a patient has previously responded to a treatment, the ritual of receiving that treatment can condition future responses independent of active components.

**Neuroimaging changes**: Placebo treatments have been associated with measurable changes in brain activation patterns in pain processing regions.

This means that a "placebo-controlled" trial is not comparing active treatment to nothing. It is comparing a specific intervention to a complex psychobiological response. When acupuncture "only works as well as sham," this may still represent a genuine therapeutic effect — the question becomes whether the point specificity claimed by traditional theory is adding anything beyond the biological effects of skilled therapeutic contact and expectancy.

This does not make acupuncture "all placebo." It means that disentangling specific and nonspecific effects is genuinely hard, and that the nonspecific effects are worth studying in their own right.`,
  },
  {
    id: 'pain-measurement',
    title: 'Why pain is hard to measure',
    summary:
      'Pain is subjective, multidimensional, and shaped by context, culture, expectation, and prior experience. This creates fundamental challenges for acupuncture research.',
    tags: ['pain science', 'methodology', 'measurement'],
    date: '2024-10-05',
    fullNote: `Pain has no objective biomarker. Unlike blood pressure or serum glucose, pain cannot be measured directly. This creates profound challenges for any treatment trial that uses pain as a primary outcome.

**The subjective nature of pain**

Pain scales (0–10 numeric rating, VAS) are valid tools, but they measure self-reported experience, which is shaped by mood, expectancy, context, and language. Two people with identical tissue damage may report very different pain levels.

**Clinical significance vs. statistical significance**

A treatment might produce a statistically significant reduction in pain scores while failing to reach the threshold of clinical significance (often defined as ≥2 points on a 10-point scale, though this varies). Some acupuncture trials show statistically significant effects that do not reach this threshold.

**Chronic vs. acute pain**

Chronic pain involves central sensitization, altered pain processing, psychological components, and behavioral adaptations that acute pain does not. Treatments that work in one domain may not translate. Many acupuncture trials for chronic pain show different patterns than trials for acute pain.

**Regression to the mean**

People typically seek treatment when their pain is at its worst. Regardless of intervention, pain often improves somewhat over time. Without adequate control groups and long follow-up, it is difficult to know how much improvement is treatment-related.

Understanding these limitations is essential for reading acupuncture research — and for reading any pain research.`,
  },
  {
    id: 'cultural-trust',
    title: 'How cultural trust affects healing',
    summary:
      'The cultural, relational, and contextual dimensions of healing are not separate from biology. Trust, expectancy, and meaning can modulate pain and stress responses in measurable ways.',
    tags: ['cultural context', 'placebo', 'anthropology of medicine'],
    date: '2024-10-18',
    fullNote: `Growing up in a family where acupuncture was a normal part of managing pain, I noticed something that took me years to understand: treatment does not happen in a vacuum. It happens between a patient and a practitioner, within a cultural framework that assigns meaning to the intervention.

**The meaning response**

Anthropologist Daniel Moerman has proposed that what we call "placebo" is better understood as the "meaning response" — the physiological effects of meaning. When a treatment carries cultural authority, relationship, and narrative, it may activate healing responses beyond what the specific intervention would produce alone.

**Trust and the therapeutic relationship**

Research on the doctor-patient relationship consistently shows that the quality of the interaction affects outcomes. Patients who feel heard and trusted show better recovery profiles across multiple conditions. Acupuncture typically involves longer consultation times and more attention to patient narrative than many biomedical encounters.

**Cultural validity**

For patients who grew up with Chinese medicine, acupuncture is not exotic — it is a familiar framework. The cognitive and emotional response to receiving a culturally familiar treatment may differ from the response of a skeptical participant in a clinical trial. This is not about who is right. It is about how meaning shapes biology.

**Implications for research**

Clinical trials of acupuncture conducted in Western research settings may underestimate effects in culturally congruent contexts. Conversely, studies conducted only within Chinese medical traditions may overestimate effects. Neither gives the complete picture. Cross-cultural research methodology is its own emerging field.`,
  },
  {
    id: 'acu-vs-acupressure',
    title: 'Difference between acupuncture and acupressure',
    summary:
      'Acupuncture involves skin penetration with fine needles and must be performed by trained professionals. Acupressure applies manual pressure and does not break the skin.',
    tags: ['definitions', 'safety', 'technique'],
    date: '2024-10-25',
    fullNote: `**Acupuncture**

Acupuncture involves the insertion of fine, sterile needles through the skin at defined locations. It is an invasive procedure. In the United States, it requires licensure (typically L.Ac. — Licensed Acupuncturist, or equivalent credentials for medical doctors practicing acupuncture). Risks include infection, bruising, organ puncture if performed incorrectly, and rare serious adverse events near major vessels or neural structures. Sterile, single-use needles are standard and non-negotiable.

**Acupressure**

Acupressure applies manual pressure to the same anatomical locations using fingers, thumbs, or tools. It does not penetrate the skin. Some evidence exists for acupressure in nausea (particularly PC6 via wristbands), and it is considered generally safe for self-application at most locations. The evidence base for acupressure is generally weaker and smaller than for acupuncture because it has received less research attention, not necessarily because it is less effective.

**Why this distinction matters for this site**

This site does not provide needling instructions for either technique. The distinction matters because acupuncture carries specific professional and safety requirements that acupressure does not. Confusing the two misrepresents the safety profile of each. Some points on this site carry warnings specific to needle proximity to major vessels or nerves — these are irrelevant to non-invasive acupressure.

**Electroacupuncture**

A third category: electroacupuncture applies a small electrical current through inserted needles. It is used in some research settings and by clinicians. It is not acupressure and carries the same professional requirements as standard acupuncture.`,
  },
  {
    id: 'language-translation',
    title: 'Why traditional language and anatomical language do not map perfectly',
    summary:
      'Chinese medical theory and Western anatomy developed in different intellectual traditions with different goals. Direct translation between them is often misleading.',
    tags: ['theory', 'epistemology', 'cultural history'],
    date: '2024-11-01',
    fullNote: `One of the central challenges of this project is translation — not of language, but of conceptual frameworks.

**Different problems, different tools**

Western anatomy developed largely through dissection, interested in structure: what is where, what connects to what, what does it look like. Chinese medicine developed through clinical observation over centuries, interested in function and change: how does the body respond to illness, stress, and intervention?

These are different questions. The tools that evolved to answer them look different.

**Terms that resist translation**

"Qi" is often translated as "energy" or "vital force," but neither captures it well. In classical texts, Qi is relational and contextual — it describes patterns of movement and function, not a substance. There is no direct anatomical or biochemical equivalent.

"Meridians" (jing luo) are often mapped onto nerve pathways or fascial planes in modern integrative medicine literature. Some correspondences are suggestive. But meridians were not conceived as physical channels in the way nerves are. They were functional-relational maps, not dissection findings.

"Organs" in Chinese medicine (Heart, Liver, Kidney) share names with anatomical organs but govern broader functional and emotional domains. The Chinese Heart governs consciousness and emotion. The Chinese Kidney governs essence, aging, and reproduction. These are different frameworks, not synonyms.

**The purpose of comparison**

This site compares traditional and anatomical descriptions not to prove that one is right and the other wrong, but to note where the maps overlap, where they diverge, and where the translation simply breaks down. Both frameworks have produced clinical practices. Understanding both, and their limits, requires holding them in a kind of productive tension rather than forcing equivalence.`,
  },
];
