export type EvidenceLevel = 'A' | 'B' | 'C' | 'D' | 'X';
export type SafetyLevel = 'Standard' | 'Caution' | 'High Caution';

export interface EvidenceEntry {
  condition: string;
  level: EvidenceLevel;
  summary: string;
  limitations: string;
}

export interface PointAnatomy {
  nearbyMuscles: string[];
  nearbyNerves: string[];
  nearbyVessels: string[];
  dermatomes: string[];
  cautionNotes: string[];
}

export interface AcuPoint {
  id: string;
  pinyin: string;
  chinese: string;
  meridian: string;
  bodyRegion: string;
  generalLocation: string;
  traditionalAssociations: string[];
  anatomy: PointAnatomy;
  evidence: EvidenceEntry[];
  mechanisms: string[];
  interpretationNote: string;
  safetyLevel: SafetyLevel;
  tags: string[];
}

export const POINTS: AcuPoint[] = [
  {
    id: 'LI4',
    pinyin: 'Hegu',
    chinese: '合谷',
    meridian: 'Large Intestine',
    bodyRegion: 'Hand',
    generalLocation:
      'Dorsal surface of the hand, in the general region between the thumb and index finger. Educational description only — not needling guidance.',
    traditionalAssociations: [
      'Headache',
      'Facial pain',
      'Toothache',
      'Nasal congestion',
      'Stress',
      'General pain regulation',
      'Immune-related symptoms',
    ],
    anatomy: {
      nearbyMuscles: ['First dorsal interosseous', 'Adductor pollicis'],
      nearbyNerves: ['Superficial branches of radial nerve', 'Palmar digital nerve branches'],
      nearbyVessels: ['Dorsal metacarpal artery'],
      dermatomes: ['C6', 'C7'],
      cautionNotes: [
        'Acupuncture must only be performed by licensed professionals using sterile technique.',
        'Many classical traditions and some modern practitioners note caution during pregnancy — consult qualified clinicians.',
        'No self-needling. Educational data only.',
      ],
    },
    evidence: [
      {
        condition: 'Headache and migraine',
        level: 'B',
        summary:
          'Studied in relation to headache and migraine reduction. Several trials and systematic reviews suggest benefits over no treatment, but point-specific effects are difficult to isolate.',
        limitations:
          'Separating point-specific effects from nonspecific needling effects, context, and expectancy is methodologically challenging. Sham-controlled trials show variable results.',
      },
      {
        condition: 'Dental and orofacial pain',
        level: 'B',
        summary:
          'Investigated as an adjunct in dental pain contexts. Some controlled studies report reduced pain perception. Results are not fully consistent across study designs.',
        limitations:
          'Sample sizes often small; heterogeneous patient populations; difficulty blinding participants.',
      },
      {
        condition: 'Postoperative nausea',
        level: 'C',
        summary:
          'Some studies have examined LI4 alongside PC6 for postoperative symptoms, though most robust nausea evidence centers on PC6.',
        limitations:
          'Often studied in combination with other points, making individual point attribution difficult.',
      },
    ],
    mechanisms: [
      'Peripheral sensory nerve stimulation (radial nerve branches)',
      'Descending pain modulation via periaqueductal gray',
      'Endogenous opioid peptide release',
      'Adenosine signaling at needle site',
      'Contextual and expectancy effects',
    ],
    interpretationNote:
      "Traditionally described in terms of Qi regulation across the Large Intestine meridian and its pathway to the face and head. Modern anatomical interpretation suggests involvement of radial nerve branches and possibly somatosensory pathways with facial representation. These two frameworks overlap in some ways and diverge significantly in others — they should not be treated as equivalent.",
    safetyLevel: 'Caution',
    tags: ['pain', 'headache', 'hand', 'high caution', 'facial pain'],
  },
  {
    id: 'PC6',
    pinyin: 'Neiguan',
    chinese: '内关',
    meridian: 'Pericardium',
    bodyRegion: 'Forearm',
    generalLocation:
      'Ventral (inner) forearm, in the general region proximal to the wrist between the two forearm tendons. Educational description only.',
    traditionalAssociations: [
      'Nausea',
      'Vomiting',
      'Palpitations',
      'Anxiety',
      'Chest discomfort',
      'Motion sickness',
      'Insomnia',
    ],
    anatomy: {
      nearbyMuscles: ['Flexor carpi radialis', 'Palmaris longus', 'Flexor digitorum superficialis'],
      nearbyNerves: ['Median nerve (deep)', 'Medial antebrachial cutaneous nerve'],
      nearbyVessels: ['Anterior interosseous artery'],
      dermatomes: ['C7', 'C8'],
      cautionNotes: [
        'Proximity to the median nerve requires professional-only technique.',
        'Acupressure wristbands (non-invasive) are sometimes used by individuals — acupuncture at this location requires licensed professional care.',
        'No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Postoperative nausea and vomiting',
        level: 'A',
        summary:
          'Among the better-studied acupuncture points. Multiple systematic reviews and Cochrane analyses have found evidence supporting PC6 stimulation for reducing postoperative nausea, with effect sizes roughly comparable to some antiemetics in certain populations.',
        limitations:
          'Optimal stimulation parameters are not standardized. Some studies use acupressure rather than needling. Blinding is inherently difficult.',
      },
      {
        condition: 'Chemotherapy-induced nausea',
        level: 'B',
        summary:
          'Studied as an adjunct in oncology settings. Several trials suggest benefit when added to standard antiemetic regimens, though evidence is not uniform.',
        limitations:
          'Heterogeneous patient populations, varying chemotherapy regimens, and inconsistent stimulation protocols complicate interpretation.',
      },
      {
        condition: 'Anxiety',
        level: 'C',
        summary:
          'Some studies examine PC6 in relation to anxiety symptoms. Results are mixed; placebo and contextual effects are particularly difficult to control in this domain.',
        limitations:
          'Subjective outcome measures; poorly controlled trials; expectancy effects are large in anxiety research.',
      },
    ],
    mechanisms: [
      'Vagal nerve modulation (proposed)',
      'Median nerve stimulation',
      'Central autonomic regulation',
      'Serotonin pathway involvement (speculative)',
      'Expectancy and therapeutic context effects',
    ],
    interpretationNote:
      "Traditionally linked to the Pericardium meridian and its role in protecting the heart and governing emotional stability. Modern anatomical interest centers on the proximity to the median nerve and possible autonomic effects. The correspondence is approximate at best — the traditional system does not map cleanly onto peripheral nerve anatomy.",
    safetyLevel: 'Caution',
    tags: ['nausea', 'anxiety', 'forearm', 'wrist', 'autonomic'],
  },
  {
    id: 'ST36',
    pinyin: 'Zusanli',
    chinese: '足三里',
    meridian: 'Stomach',
    bodyRegion: 'Lower Leg',
    generalLocation:
      'Anterior lower leg, in the general region distal to the knee along the tibial crest area. Educational description only.',
    traditionalAssociations: [
      'Digestive complaints',
      'Fatigue',
      'Immune support',
      'General tonification',
      'Knee pain',
      'Lower extremity weakness',
    ],
    anatomy: {
      nearbyMuscles: ['Tibialis anterior', 'Extensor digitorum longus', 'Peroneus longus'],
      nearbyNerves: ['Deep peroneal nerve (fibular nerve)', 'Superficial peroneal nerve branches'],
      nearbyVessels: ['Anterior tibial artery'],
      dermatomes: ['L4', 'L5'],
      cautionNotes: [
        'Deep peroneal nerve proximity requires professional technique only.',
        'Anterior tibial artery in the region — vascular proximity is relevant.',
        'No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Chronic knee osteoarthritis',
        level: 'B',
        summary:
          'Frequently studied in knee OA trials, often as part of multi-point protocols. Several trials report pain reduction and functional improvement compared to no treatment or waiting list.',
        limitations:
          'Active sham controls show smaller or no differences, raising questions about point specificity. Heterogeneous populations and outcome measures.',
      },
      {
        condition: 'Gastrointestinal motility and function',
        level: 'C',
        summary:
          'Basic science and some clinical studies examine ST36 in relation to gastric motility and gut-brain axis signaling. Clinical evidence in humans is limited.',
        limitations:
          'Most mechanistic work is animal-based. Human clinical trials for digestive outcomes are sparse and small.',
      },
      {
        condition: 'Immune modulation',
        level: 'D',
        summary:
          'Traditionally used for general tonification. Some laboratory studies suggest immune-related effects, but clinical evidence for immune outcomes is very limited.',
        limitations:
          'Largely preclinical data. Clinical studies are absent or methodologically weak. Strong traditional basis, weak clinical evidence.',
      },
    ],
    mechanisms: [
      'Deep peroneal nerve stimulation',
      'Vagal-adrenal axis activation (proposed)',
      'Anti-inflammatory signaling (studied in animal models)',
      'Local tissue blood flow effects',
      'Neuromodulation of gut-brain axis (speculative)',
    ],
    interpretationNote:
      "One of the most historically prominent points in classical Chinese medicine, described as a major tonification point. Modern research interest has focused on potential neuromodulatory and anti-inflammatory effects, partly through vagal pathways. Animal studies are not always replicable in human trials. The traditional concept of 'tonification' does not have a clean biological equivalent.",
    safetyLevel: 'Standard',
    tags: ['digestion', 'immune', 'fatigue', 'leg', 'knee', 'tonification'],
  },
  {
    id: 'SP6',
    pinyin: 'Sanyinjiao',
    chinese: '三阴交',
    meridian: 'Spleen',
    bodyRegion: 'Lower Leg',
    generalLocation:
      'Medial lower leg, in the general region proximal to the medial malleolus along the posterior tibial border. Educational description only.',
    traditionalAssociations: [
      'Menstrual irregularity',
      'Digestive symptoms',
      'Insomnia',
      'Urogenital symptoms',
      'Lower limb edema',
      'General hormonal balance (traditional)',
    ],
    anatomy: {
      nearbyMuscles: ['Soleus', 'Flexor digitorum longus', 'Tibialis posterior'],
      nearbyNerves: ['Saphenous nerve', 'Tibial nerve (deeper)'],
      nearbyVessels: ['Posterior tibial artery and vein'],
      dermatomes: ['L4', 'S1'],
      cautionNotes: [
        'Traditionally and in some modern clinical contexts, strong caution is noted regarding use during pregnancy — consult qualified clinicians only.',
        'Posterior tibial artery proximity.',
        'Professional-only acupuncture. No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Primary dysmenorrhea (menstrual pain)',
        level: 'B',
        summary:
          'Multiple trials have studied SP6 in primary dysmenorrhea, with some showing pain reduction compared to sham or no treatment. Results are not fully consistent.',
        limitations:
          'High heterogeneity across trials; difficulty standardizing interventions; subjective pain outcomes; variable follow-up periods.',
      },
      {
        condition: 'Insomnia',
        level: 'C',
        summary:
          'Included in many multi-point protocols for sleep disturbance. Evidence is mixed; some studies report improved sleep quality scores.',
        limitations:
          'Most studies lack adequate controls; subjective sleep measures; high risk of bias in available trials.',
      },
    ],
    mechanisms: [
      'Saphenous nerve and tibial nerve stimulation',
      'Autonomic modulation (proposed)',
      'Endogenous opioid involvement',
      'Hypothalamic-pituitary axis effects (speculative)',
      'Contextual and expectancy effects',
    ],
    interpretationNote:
      "Described in classical texts as the meeting point of three Yin meridians (Spleen, Liver, Kidney), conferring broad regulatory functions in traditional theory. Modern anatomical correspondence involves the saphenous nerve and deeper tibial nerve structures. The traditional concept of three meridians converging has no direct anatomical equivalent — it represents a different organizational logic.",
    safetyLevel: 'High Caution',
    tags: ['menstrual', 'insomnia', 'digestion', 'leg', 'medial', 'high caution', 'pregnancy caution'],
  },
  {
    id: 'GB20',
    pinyin: 'Fengchi',
    chinese: '风池',
    meridian: 'Gallbladder',
    bodyRegion: 'Neck / Occiput',
    generalLocation:
      'Posterior neck, in the general region at the base of the skull between the sternocleidomastoid and trapezius muscles. Educational description only.',
    traditionalAssociations: [
      'Headache',
      'Neck stiffness',
      'Eye symptoms',
      'Common cold symptoms',
      'Dizziness',
      'Hypertension (traditional)',
    ],
    anatomy: {
      nearbyMuscles: ['Sternocleidomastoid', 'Trapezius', 'Semispinalis capitis', 'Splenius capitis'],
      nearbyNerves: ['Greater occipital nerve', 'Lesser occipital nerve', 'Suboccipital nerve'],
      nearbyVessels: ['Occipital artery', 'Vertebral artery (deeper)'],
      dermatomes: ['C2', 'C3'],
      cautionNotes: [
        'Proximity to the vertebral artery is clinically significant. This is one of the more anatomically complex acupuncture regions.',
        'Professional-only. Angle and depth are critical safety considerations handled only by trained clinicians.',
        'Reported rare adverse events in literature include vertebrobasilar injury — professional technique is essential.',
        'No self-needling under any circumstances.',
      ],
    },
    evidence: [
      {
        condition: 'Cervicogenic headache and neck pain',
        level: 'B',
        summary:
          'Frequently studied in cervicogenic headache and chronic neck pain protocols. Some systematic reviews find modest benefits over sham or no treatment.',
        limitations:
          'Heterogeneous protocols; difficulty separating local muscle relaxation effects from specific acupuncture effects; variable follow-up.',
      },
      {
        condition: 'Migraine',
        level: 'B',
        summary:
          'Often included in migraine protocols alongside other points. Evidence for headache reduction exists but is not point-specific.',
        limitations: 'Rarely studied in isolation; multi-point protocols complicate attribution.',
      },
    ],
    mechanisms: [
      'Greater and lesser occipital nerve stimulation',
      'Local muscle tension reduction',
      'Trigeminocervical complex modulation (proposed)',
      'Descending pain inhibition',
      'Cervical proprioceptive effects',
    ],
    interpretationNote:
      "Traditionally described as a major point for dispersing wind — a classical pathological concept with no direct biological equivalent. Modern interest centers on the dense concentration of occipital nerve branches in this region and the potential for affecting cervicogenic pain pathways. The traditional concept of 'wind' invading the body through this region should be understood as a different organizational framework, not a literal anatomical claim.",
    safetyLevel: 'High Caution',
    tags: ['headache', 'neck', 'occiput', 'high caution', 'dizziness', 'cervical'],
  },
  {
    id: 'BL23',
    pinyin: 'Shenshu',
    chinese: '肾俞',
    meridian: 'Bladder',
    bodyRegion: 'Lower Back',
    generalLocation:
      'Paravertebral region of the lower back, in the general area lateral to the lumbar spine. Educational description only.',
    traditionalAssociations: [
      'Lower back pain',
      'Kidney deficiency (traditional)',
      'Fatigue',
      'Tinnitus',
      'Urinary symptoms',
      'Reproductive health (traditional)',
    ],
    anatomy: {
      nearbyMuscles: ['Erector spinae', 'Multifidus', 'Quadratus lumborum'],
      nearbyNerves: ['Dorsal rami of lumbar spinal nerves (L2)', 'Medial cluneal nerve branches'],
      nearbyVessels: ['Lumbar arteries and veins'],
      dermatomes: ['L2', 'L3'],
      cautionNotes: [
        'Paravertebral needling requires professional training — proximity to spinal structures demands precision.',
        'Kidney proximity at deeper angles — depth management is clinical expertise.',
        'Professional-only. No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Chronic low back pain',
        level: 'B',
        summary:
          'BL23 is among the most commonly studied points in low back pain research. Systematic reviews generally find acupuncture superior to no treatment for chronic low back pain, with more modest differences when compared to sham acupuncture.',
        limitations:
          'The large effect over no treatment may reflect nonspecific effects. Point specificity remains debated. Long-term follow-up data is inconsistent.',
      },
    ],
    mechanisms: [
      'Lumbar dorsal rami stimulation',
      'Paraspinal muscle effects',
      'Descending pain modulation',
      'Local connective tissue mechanoreception',
      'Expectancy and therapeutic ritual effects',
    ],
    interpretationNote:
      "Classically described as the back-shu (associated) point of the kidney organ system, with broad implications in traditional theory for vitality, aging, and reproductive function. Modern anatomical interest focuses on paravertebral musculature and lumbar nerve branch stimulation. The traditional 'kidney' in Chinese medicine encompasses functional categories that do not correspond directly to the anatomical organ.",
    safetyLevel: 'Caution',
    tags: ['back pain', 'lumbar', 'kidney', 'fatigue', 'paravertebral'],
  },
  {
    id: 'BL40',
    pinyin: 'Weizhong',
    chinese: '委中',
    meridian: 'Bladder',
    bodyRegion: 'Knee (Posterior)',
    generalLocation:
      'Posterior aspect of the knee, in the general region at the center of the popliteal crease. Educational description only.',
    traditionalAssociations: [
      'Lower back pain',
      'Knee pain',
      'Hip pain',
      'Skin disorders (traditional)',
      'Heat conditions (traditional)',
    ],
    anatomy: {
      nearbyMuscles: ['Biceps femoris', 'Semitendinosus', 'Semimembranosus', 'Popliteus'],
      nearbyNerves: ['Tibial nerve', 'Common fibular nerve', 'Posterior femoral cutaneous nerve'],
      nearbyVessels: ['Popliteal artery and vein'],
      dermatomes: ['S1', 'S2'],
      cautionNotes: [
        'Popliteal fossa contains major neurovascular structures — popliteal artery and tibial nerve proximity is significant.',
        'One of the anatomically riskier locations for inexperienced practitioners.',
        'Professional-only. No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Chronic low back pain',
        level: 'C',
        summary:
          'Traditionally a key point for lower back pain; studied in some clinical protocols. Clinical evidence specifically attributing effects to BL40 is limited compared to the broader acupuncture-for-LBP literature.',
        limitations:
          'Typically studied in multi-point protocols. Point-specific attribution is not possible from available evidence.',
      },
    ],
    mechanisms: [
      'Tibial nerve stimulation',
      'Descending pain inhibition pathways',
      'Posterior chain muscle mechanoreception',
      'Lumbar referred pain pathway modulation (speculative)',
    ],
    interpretationNote:
      "Classically described as the command point of the back within the Bladder meridian — an important strategic point in traditional theory. The tibial and common fibular nerves are prominent in this region. The traditional meridian pathway running along the posterior leg and up to the lumbar region does trace a course that roughly parallels the sciatic nerve distribution, though the two systems describe this correspondence very differently.",
    safetyLevel: 'High Caution',
    tags: ['back pain', 'knee', 'popliteal', 'high caution', 'neurovascular'],
  },
  {
    id: 'LR3',
    pinyin: 'Taichong',
    chinese: '太冲',
    meridian: 'Liver',
    bodyRegion: 'Foot',
    generalLocation:
      'Dorsal foot, in the general region between the first and second metatarsals, proximal to the webbing. Educational description only.',
    traditionalAssociations: [
      'Stress',
      'Irritability',
      'Headache',
      'Menstrual irregularity',
      'Eye symptoms',
      'Hypertension (traditional)',
      'Liver Qi stagnation (traditional)',
    ],
    anatomy: {
      nearbyMuscles: ['First dorsal interosseous (foot)', 'Extensor hallucis brevis'],
      nearbyNerves: ['Deep peroneal nerve (terminal branch)', 'Medial dorsal cutaneous nerve'],
      nearbyVessels: ['Dorsal metatarsal artery (first)'],
      dermatomes: ['L4', 'L5'],
      cautionNotes: [
        'Proximity to the first dorsal metatarsal artery.',
        'Professional-only acupuncture. No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Hypertension',
        level: 'C',
        summary:
          'Several trials have examined LR3, often combined with LI4 (the "four gates" combination), in hypertension. Some report short-term blood pressure reductions, though evidence quality is variable.',
        limitations:
          'Short follow-up periods; heterogeneous populations; difficulty isolating relaxation effects from specific point effects.',
      },
      {
        condition: 'Anxiety and stress',
        level: 'C',
        summary:
          'Studied in anxiety and stress protocols. Results are mixed and difficult to interpret given the high placebo response in anxiety research.',
        limitations:
          'Subjective outcomes; high placebo sensitivity; inadequate sham controls in most studies.',
      },
    ],
    mechanisms: [
      'Deep peroneal nerve stimulation',
      'Autonomic nervous system modulation (proposed)',
      'Endogenous opioid and serotonin pathways',
      'Contextual and expectancy effects',
    ],
    interpretationNote:
      "The concept of Liver Qi stagnation in Chinese medicine — associated with emotional constraint, stress, and hormonal irregularity — has no direct anatomical equivalent but may loosely correspond to concepts of autonomic dysregulation and stress-related physiological effects. The mapping is suggestive, not equivalent.",
    safetyLevel: 'Standard',
    tags: ['stress', 'headache', 'foot', 'liver', 'menstrual', 'hypertension'],
  },
  {
    id: 'HT7',
    pinyin: 'Shenmen',
    chinese: '神门',
    meridian: 'Heart',
    bodyRegion: 'Wrist',
    generalLocation:
      'Medial wrist crease, in the general region at the ulnar aspect, near the ulnar styloid. Educational description only.',
    traditionalAssociations: [
      'Anxiety',
      'Insomnia',
      'Palpitations',
      'Emotional distress',
      'Memory (traditional)',
      'Shen disturbance (traditional)',
    ],
    anatomy: {
      nearbyMuscles: ['Flexor carpi ulnaris'],
      nearbyNerves: ['Ulnar nerve (superficial branch)', 'Medial antebrachial cutaneous nerve'],
      nearbyVessels: ['Ulnar artery'],
      dermatomes: ['C8', 'T1'],
      cautionNotes: [
        'Ulnar artery proximity at the wrist is clinically relevant.',
        'Professional-only acupuncture. No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Insomnia',
        level: 'C',
        summary:
          'Frequently included in insomnia protocols. Some trials report improved subjective sleep quality, though evidence quality is generally low and controls are inconsistent.',
        limitations:
          'High risk of bias; largely subjective outcomes; context effects are large in sleep research.',
      },
      {
        condition: 'Anxiety',
        level: 'C',
        summary:
          'Studied in anxiety contexts. Evidence is mixed and difficult to interpret; placebo response rates in anxiety are high.',
        limitations: 'Methodological limitations in most available trials; subjective endpoints.',
      },
    ],
    mechanisms: [
      'Ulnar nerve branch stimulation',
      'Autonomic modulation (proposed)',
      'Central nervous system effects via somatosensory input',
      'Expectancy, ritual, and contextual healing effects',
    ],
    interpretationNote:
      "The name 'Shenmen' (Spirit Gate) reflects the classical Chinese medical conception of the heart as the seat of consciousness and emotional life. This is a different organizational framework than Western cardiology. The nearby ulnar nerve distribution corresponds to the dermatomal region of the hand and medial forearm.",
    safetyLevel: 'Caution',
    tags: ['anxiety', 'insomnia', 'wrist', 'heart', 'emotional', 'ulnar'],
  },
  {
    id: 'LU7',
    pinyin: 'Lieque',
    chinese: '列缺',
    meridian: 'Lung',
    bodyRegion: 'Forearm / Wrist',
    generalLocation:
      'Radial aspect of the forearm, proximal to the wrist crease, in the general region above the radial styloid process. Educational description only.',
    traditionalAssociations: [
      'Cough',
      'Asthma',
      'Sore throat',
      'Headache',
      'Neck stiffness',
      'Wrist pain',
    ],
    anatomy: {
      nearbyMuscles: ['Brachioradialis', 'Abductor pollicis longus'],
      nearbyNerves: ['Lateral antebrachial cutaneous nerve', 'Superficial radial nerve branches'],
      nearbyVessels: ['Radial artery (nearby)'],
      dermatomes: ['C6'],
      cautionNotes: [
        'Radial artery proximity — professional technique required.',
        'No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Chronic cough and respiratory symptoms',
        level: 'D',
        summary:
          'Traditional use for respiratory symptoms; limited controlled clinical evidence. Some studies examine acupuncture broadly for respiratory conditions, but point-specific evidence for LU7 is sparse.',
        limitations: 'Very limited controlled trial data specifically for LU7. Mostly traditional use basis.',
      },
      {
        condition: 'Neck and cervical symptoms',
        level: 'C',
        summary:
          'Studied in some cervical pain protocols. The Lung meridian pathway passes through the neck region in classical theory, informing its traditional use for neck symptoms.',
        limitations: 'Limited controlled data; typically used as part of multi-point protocols.',
      },
    ],
    mechanisms: [
      'Lateral antebrachial and radial nerve branch stimulation',
      'Segmental spinal effects (C6 level)',
      'Possible lung-associated autonomic effects (speculative)',
      'Contextual and expectancy effects',
    ],
    interpretationNote:
      "Classically described as the luo (connecting) point of the Lung meridian, linking to the Large Intestine meridian. The traditional Lung organ system governs more than respiration in classical theory — it includes the skin, the exterior of the body, and emotional qualities like grief. These do not map cleanly to Western pulmonology.",
    safetyLevel: 'Standard',
    tags: ['respiratory', 'cough', 'neck', 'forearm', 'radial'],
  },
  {
    id: 'KI3',
    pinyin: 'Taixi',
    chinese: '太溪',
    meridian: 'Kidney',
    bodyRegion: 'Ankle',
    generalLocation:
      'Medial ankle, in the general region between the medial malleolus and the Achilles tendon. Educational description only.',
    traditionalAssociations: [
      'Lower back pain',
      'Kidney deficiency (traditional)',
      'Tinnitus',
      'Insomnia',
      'Urinary symptoms',
      'Reproductive symptoms',
      'Fatigue',
    ],
    anatomy: {
      nearbyMuscles: ['Flexor digitorum longus', 'Flexor hallucis longus', 'Tibialis posterior'],
      nearbyNerves: ['Tibial nerve', 'Medial calcaneal nerve branches'],
      nearbyVessels: ['Posterior tibial artery and vein'],
      dermatomes: ['L4', 'S1'],
      cautionNotes: [
        'Posterior tibial artery and tibial nerve in close proximity.',
        'Professional-only acupuncture. No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Tinnitus',
        level: 'D',
        summary:
          'Traditionally associated with tinnitus via kidney deficiency theory. Clinical evidence for acupuncture in tinnitus is generally weak and inconsistent.',
        limitations:
          'Tinnitus is difficult to measure objectively; high placebo sensitivity; limited quality trials specific to KI3.',
      },
      {
        condition: 'Chronic lower back pain',
        level: 'C',
        summary:
          'Often included in lower back pain protocols within classical prescriptions. Limited direct evidence for this point specifically.',
        limitations: 'Point typically used in multi-point protocols; individual attribution not possible.',
      },
    ],
    mechanisms: [
      'Tibial nerve stimulation',
      'Segmental spinal effects at L4-S1',
      'Local blood flow effects',
      'Endogenous opioid pathways',
    ],
    interpretationNote:
      "The classical Kidney organ system in Chinese medicine governs what is called essence (Jing) and is associated with aging, bone health, reproduction, and hearing — a much broader domain than the anatomical kidneys. KI3 as the source point of this system holds significant traditional importance. The anatomical tibial nerve at this location is not equivalent to these traditional functions.",
    safetyLevel: 'Caution',
    tags: ['kidney', 'ankle', 'tinnitus', 'fatigue', 'back pain', 'tibial nerve'],
  },
  {
    id: 'GV20',
    pinyin: 'Baihui',
    chinese: '百会',
    meridian: 'Governing Vessel (Du Mai)',
    bodyRegion: 'Scalp / Head',
    generalLocation:
      'Vertex of the skull, along the midline at the crown of the head. Educational description only.',
    traditionalAssociations: [
      'Headache',
      'Dizziness',
      'Cognitive clarity (traditional)',
      'Lifting prolapsed organs (traditional)',
      'Depression',
      'Insomnia',
      'Yang energy (traditional)',
    ],
    anatomy: {
      nearbyMuscles: ['Epicranial aponeurosis (galea aponeurotica)', 'Frontalis and occipitalis (indirectly)'],
      nearbyNerves: ['Supraorbital nerve branches', 'Greater occipital nerve branches', 'Auriculotemporal nerve'],
      nearbyVessels: ['Superior sagittal sinus (deep, intracranially)'],
      dermatomes: ['C2', 'V1 (trigeminal)'],
      cautionNotes: [
        'Scalp location; professional technique required.',
        'Superior sagittal sinus lies deep to the skull — depth management is critical.',
        'Special care in patients with cranial surgery history, fontanelle in infants, or skull defects.',
        'Professional-only. No self-needling.',
      ],
    },
    evidence: [
      {
        condition: 'Depression and mood',
        level: 'C',
        summary:
          'Some trials, particularly from Chinese research, examine GV20 in depression and mood disorders, sometimes combined with electrostimulation (electroacupuncture). Results are variable; methodological quality of available studies is often limited.',
        limitations:
          'Publication bias likely; many studies from single settings; difficulty isolating ritual and context effects from point-specific effects in mood research.',
      },
      {
        condition: 'Cognitive symptoms',
        level: 'D',
        summary:
          'Traditionally a primary point for mental clarity and cognitive function. Clinical evidence for acupuncture and cognition is in early stages.',
        limitations: 'Very limited controlled evidence; mechanistic basis unclear; traditional use predominates.',
      },
    ],
    mechanisms: [
      'Scalp sensory nerve stimulation (trigeminal and occipital convergence zone)',
      'Possible cortical blood flow effects (studied via fMRI in some trials)',
      'Neuromodulatory effects via cranial sensory input',
      'Expectancy and therapeutic ritual effects',
    ],
    interpretationNote:
      "GV20 sits at the meeting point of the Governing Vessel and the six Yang meridians in classical theory — a position of great cosmological significance in the traditional system. The scalp at this location is richly innervated by converging branches from multiple cranial and cervical nerves. Some neuroimaging studies have examined brain activation patterns during stimulation of this point, though interpretation remains preliminary.",
    safetyLevel: 'Caution',
    tags: ['headache', 'scalp', 'vertex', 'depression', 'cognitive', 'governing vessel'],
  },
];

export const MERIDIANS = [...new Set(POINTS.map((p) => p.meridian))].sort();
export const BODY_REGIONS = [...new Set(POINTS.map((p) => p.bodyRegion))].sort();
export const EVIDENCE_LEVELS: EvidenceLevel[] = ['A', 'B', 'C', 'D', 'X'];

export const EVIDENCE_DESCRIPTIONS: Record<EvidenceLevel, string> = {
  A: 'Strong clinical evidence from multiple systematic reviews or large trials',
  B: 'Moderate evidence — promising but condition-specific',
  C: 'Mixed or limited evidence',
  D: 'Mostly traditional use or weak evidence',
  X: 'Safety concern or not recommended for self-use',
};
