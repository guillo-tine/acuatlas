export interface EvidenceMapEntry {
  condition: string;
  commonPoints: string[];
  evidenceLevel: 'A' | 'B' | 'C' | 'D';
  studyTypes: string[];
  mainLimitations: string;
  mechanismNotes: string;
}

export const EVIDENCE_MAP: EvidenceMapEntry[] = [
  {
    condition: 'Chronic Low Back Pain',
    commonPoints: ['BL23', 'BL40', 'GV4', 'ST36'],
    evidenceLevel: 'B',
    studyTypes: ['Systematic reviews', 'RCTs', 'Cochrane analyses'],
    mainLimitations:
      'Acupuncture outperforms no treatment; differences versus sham are smaller and less consistent. Long-term follow-up data is inconsistent. Point specificity not established.',
    mechanismNotes:
      'Proposed mechanisms include paraspinal muscle effects, descending pain inhibition, and local connective tissue stimulation. Nonspecific effects are likely substantial.',
  },
  {
    condition: 'Migraine and Tension Headache',
    commonPoints: ['LI4', 'GB20', 'ST36', 'LR3', 'GV20'],
    evidenceLevel: 'B',
    studyTypes: ['Systematic reviews', 'RCTs', 'Meta-analyses'],
    mainLimitations:
      'Several systematic reviews find acupuncture at least as effective as prophylactic medication for migraine prevention with fewer side effects. Sham-controlled differences are smaller, complicating interpretation of point specificity.',
    mechanismNotes:
      'Occipital nerve stimulation, trigeminocervical complex modulation, and descending pain inhibition are proposed. Serotonergic effects have been speculated.',
  },
  {
    condition: 'Knee Osteoarthritis',
    commonPoints: ['ST36', 'SP9', 'GB34', 'SP10'],
    evidenceLevel: 'B',
    studyTypes: ['Systematic reviews', 'RCTs'],
    mainLimitations:
      'Pain reduction over no treatment is reasonably well supported. Comparison to sham shows smaller, less consistent differences. Functional improvement data varies across studies.',
    mechanismNotes:
      'Local anti-inflammatory effects, endogenous opioid release, and central pain modulation are proposed. The ACTAR trial and subsequent analyses have shaped current understanding.',
  },
  {
    condition: 'Postoperative and Chemotherapy Nausea',
    commonPoints: ['PC6', 'ST36'],
    evidenceLevel: 'A',
    studyTypes: ['Cochrane reviews', 'Systematic reviews', 'RCTs', 'Meta-analyses'],
    mainLimitations:
      'PC6 stimulation for postoperative nausea has the strongest evidence base in acupuncture research. Effect sizes are modest but consistent across populations. Some studies use acupressure (non-invasive), complicating comparisons with needling studies.',
    mechanismNotes:
      'Proposed mechanisms include vagal modulation, median nerve stimulation, and central autonomic effects. The mechanism remains incompletely understood.',
  },
  {
    condition: 'Neck and Shoulder Pain',
    commonPoints: ['GB21', 'GB20', 'BL10', 'LI4'],
    evidenceLevel: 'B',
    studyTypes: ['Systematic reviews', 'RCTs'],
    mainLimitations:
      'Evidence for short-term pain reduction is reasonably consistent. Long-term durability is less established. Heterogeneity in patient populations and protocols is high.',
    mechanismNotes:
      'Local trigger point effects, cervical nerve stimulation, and descending pain inhibition are proposed. Myofascial mechanisms have received some research attention.',
  },
  {
    condition: 'Anxiety and Stress',
    commonPoints: ['HT7', 'PC6', 'LR3', 'GV20'],
    evidenceLevel: 'C',
    studyTypes: ['Small RCTs', 'Pilot studies', 'Observational studies'],
    mainLimitations:
      'Evidence is mixed and methodologically weak. Placebo and expectancy effects are very large in anxiety research, making sham-controlled trials particularly difficult to interpret. Most studies are small and short-term.',
    mechanismNotes:
      'Autonomic nervous system modulation, HPA axis effects, and endogenous opioid involvement have been proposed. Context and therapeutic relationship effects are likely substantial.',
  },
  {
    condition: 'Primary Dysmenorrhea',
    commonPoints: ['SP6', 'ST36', 'LR3', 'CV4'],
    evidenceLevel: 'B',
    studyTypes: ['Systematic reviews', 'RCTs'],
    mainLimitations:
      'Several reviews find acupuncture superior to no treatment or NSAIDs for menstrual pain, but study quality is often moderate and follow-up periods short. High heterogeneity across trials.',
    mechanismNotes:
      'Proposed mechanisms include endogenous opioid release, prostaglandin modulation, and autonomic effects on uterine vasculature.',
  },
  {
    condition: 'Insomnia',
    commonPoints: ['HT7', 'SP6', 'GV20', 'PC6'],
    evidenceLevel: 'C',
    studyTypes: ['Systematic reviews', 'RCTs'],
    mainLimitations:
      'Available reviews find positive trends but high risk of bias across studies. Most outcomes are subjective sleep quality scores. Context and ritual effects in sleep research are substantial.',
    mechanismNotes:
      'Melatonin pathway involvement, autonomic modulation, and GABA-related effects have been speculated. Evidence for specific mechanisms in humans is limited.',
  },
];
