// Static blog content - no backend required.
// Inline **bold** is supported in paragraph, list, table and callout text.

export type BlogBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'callout'; tone: 'info' | 'warning'; title?: string; text: string }
  | { type: 'subheading'; text: string };

export interface BlogSection {
  heading: string;
  blocks: BlogBlock[];
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  doctorId: string;
  publishedAt: string; // ISO date
  readMinutes: number;
  intro: string[];
  quickAnswer: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
  conclusion: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'pulmonologist-in-nizamabad',
    title: 'Pulmonologist in Nizamabad: When to See a Lung Specialist and What to Expect',
    metaTitle: 'Pulmonologist in Nizamabad: When to See a Lung Specialist',
    description:
      'When to see a pulmonologist in Nizamabad for cough, breathlessness, asthma, COPD or TB, which tests to expect, and how common lung conditions are treated.',
    category: 'Pulmonology',
    doctorId: 'doc-1',
    publishedAt: '2026-10-23',
    readMinutes: 10,
    intro: [
      'A pulmonologist is a doctor who specialises in diagnosing and treating conditions of the lungs and airways, such as asthma, COPD, tuberculosis (TB), pneumonia and chronic breathing disorders.',
      'This article explains which symptoms need a pulmonologist, which tests you may undergo, how common lung conditions are treated, and how to find the right doctor in Nizamabad.',
    ],
    quickAnswer:
      'See a pulmonologist if you have a cough lasting 2–3 weeks or more, breathlessness that interferes with daily activities, repeated wheezing, any blood in your cough, or an existing lung condition that is not under control. Go to an emergency department immediately for severe shortness of breath, blue lips, chest pain with breathlessness, or coughing up a large amount of blood.',
    sections: [
      {
        heading: 'What is a pulmonologist?',
        blocks: [
          {
            type: 'paragraph',
            text: 'A pulmonologist is a doctor who has completed MBBS followed by post-graduation (MD/DNB or diploma) in pulmonary medicine, respiratory medicine or chest diseases. Their work covers:',
          },
          {
            type: 'list',
            items: [
              'Asthma and allergic airway disease',
              'Chronic obstructive pulmonary disease (COPD), including chronic bronchitis and emphysema',
              'Tuberculosis and other lung infections',
              'Pneumonia and recurrent chest infections',
              'Interstitial lung disease and lung fibrosis',
              'Sleep-related breathing problems, including obstructive sleep apnoea',
              'Persistent cough and unexplained shortness of breath',
              'Fluid around the lungs (pleural conditions)',
            ],
          },
          {
            type: 'paragraph',
            text: 'If you are searching for a "chest specialist" or "lung specialist doctor" in Nizamabad, these terms usually refer to the same specialty.',
          },
        ],
      },
      {
        heading: 'When should you see a pulmonologist?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Book a consultation (not an emergency visit) if you have any of the following:',
          },
          {
            type: 'table',
            headers: ['Situation', 'Why it matters'],
            rows: [
              ['Cough for more than 2–3 weeks', 'A cough lasting 2 weeks or more is the standard screening cue for TB in India, and is also common in other conditions.'],
              ['Breathlessness when walking, climbing stairs or lying flat', 'May indicate asthma, COPD, or heart or lung disease.'],
              ['Wheezing or chest tightness, especially at night or early morning', 'Typical of asthma.'],
              ['Coughing up blood, in any amount', 'Needs prompt evaluation.'],
              ['Repeated chest infections', 'May point to an underlying airway or immune problem.'],
              ['Current or past smoker with cough or phlegm', 'Early COPD is frequently undiagnosed.'],
              ['Diagnosed asthma or COPD with frequent flare-ups', 'Treatment needs to be adjusted.'],
              ['Weight loss, fever and cough without a clear cause', 'TB and other causes need to be ruled out.'],
            ],
          },
          {
            type: 'callout',
            tone: 'warning',
            title: 'Seek emergency care if you have',
            text: 'Severe breathlessness or difficulty speaking in full sentences, blue or grey lips, chest pain with breathlessness, confusion with difficulty breathing, or heavy bleeding when coughing.',
          },
        ],
      },
      {
        heading: 'Causes of shortness of breath',
        blocks: [
          {
            type: 'paragraph',
            text: 'Breathlessness (dyspnoea) is not always caused by the lungs. Common causes include:',
          },
          { type: 'subheading', text: 'Lung and airway causes' },
          {
            type: 'list',
            items: [
              'Asthma',
              'COPD',
              'Lung infections such as pneumonia',
              'A blood clot in the lung (pulmonary embolism)',
              'Lung fibrosis (interstitial lung disease)',
              'Fluid around the lung (pleural effusion)',
              'Collapsed lung (pneumothorax)',
            ],
          },
          { type: 'subheading', text: 'Non-lung causes' },
          {
            type: 'list',
            items: [
              'Heart failure or other heart disease',
              'Anaemia',
              'Obesity or low fitness',
              'Anxiety and panic attacks',
              'Thyroid disorders',
            ],
          },
          {
            type: 'paragraph',
            text: '**Telling them apart:** breathlessness with wheezing and clear triggers (dust, smoke, cold air, allergens) suggests asthma. Breathlessness that has slowly worsened over years in a smoker, or in someone exposed to biomass (wood or dung) cooking smoke, suggests COPD. Sudden breathlessness with one swollen leg or chest pain needs urgent checking for a clot. Symptoms alone cannot reliably separate these conditions, so a doctor needs to confirm the diagnosis with examination and tests.',
          },
        ],
      },
      {
        heading: 'Asthma vs COPD: what is the difference?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Both can cause cough, wheezing and breathlessness, but they are different diseases and are treated differently.',
          },
          {
            type: 'table',
            headers: ['Feature', 'Asthma', 'COPD'],
            rows: [
              ['Usual age of onset', 'Often childhood or young adulthood, but can start at any age', 'Usually after 40'],
              ['Main cause', 'Airway inflammation, frequently allergic', 'Long-term exposure to tobacco smoke, biomass fuel, pollution or occupational dust'],
              ['Symptom pattern', 'Comes and goes; worse at night and with triggers', 'Persistent and gradually worsening'],
              ['Spirometry', 'Airflow limitation largely reversible with inhalers', 'Airflow limitation only partly reversible'],
              ['History of allergy or eczema', 'Common', 'Less typical'],
              ['Typical treatment', 'Inhaled corticosteroid-containing inhalers plus a reliever', 'Long-acting bronchodilators, with inhaled steroids in selected patients'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Some people have features of both. That is why spirometry and a specialist assessment matter: treating COPD as asthma, or asthma as COPD, can lead to poor control. Asthma and COPD care follows international guidelines (GINA and GOLD respectively).',
          },
        ],
      },
      {
        heading: 'Signs of a lung infection',
        blocks: [
          {
            type: 'paragraph',
            text: 'Lung infections range from simple bronchitis to pneumonia and TB. Common signs include:',
          },
          {
            type: 'list',
            items: [
              'Cough with yellow, green or rust-coloured sputum',
              'Fever or chills',
              'Chest pain that worsens when breathing in or coughing',
              'Fast or laboured breathing',
              'Tiredness and loss of appetite',
              'Night sweats and weight loss (more typical of TB)',
            ],
          },
          {
            type: 'paragraph',
            text: 'Older adults, young children, and people with diabetes or weakened immunity may have milder or unusual symptoms, so it is wise to see a doctor early.',
          },
        ],
      },
      {
        heading: 'What to expect at your first visit',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              '**Detailed history:** how long you have had symptoms, triggers, smoking, occupation, cooking fuel, TB contact, allergies, past illnesses and current medicines.',
              '**Examination:** breathing rate, pulse oximetry (oxygen saturation) and a chest examination.',
              '**Tests, as needed:** chest X-ray (infection, fluid or structural problems), spirometry/PFT to measure airflow, sputum tests for TB and other infections, blood tests such as a blood count, and a CT scan if the picture is unclear or symptoms persist.',
              '**A written plan:** your diagnosis, medicines and inhaler technique, warning signs, and a follow-up date.',
            ],
          },
          {
            type: 'callout',
            tone: 'info',
            title: 'At RP Super Speciality Hospital',
            text: 'Our pulmonology department offers bronchoscopy, thoracoscopy, sleep studies and allergy testing, supported by digital X-ray, CT scan, a full laboratory, nebulisation, oxygen support, ICU and 24/7 emergency care.',
          },
        ],
      },
      {
        heading: 'How is a PFT (spirometry) done?',
        blocks: [
          {
            type: 'paragraph',
            text: 'A pulmonary function test (PFT), most commonly spirometry, measures how much air you can breathe out and how quickly. It is simple, non-invasive and takes about 15–30 minutes.',
          },
          { type: 'subheading', text: 'What happens' },
          {
            type: 'list',
            items: [
              'You sit comfortably and a soft clip is placed on your nose.',
              'You take a full breath in, then blow out as hard and fast as you can into a mouthpiece connected to the spirometer.',
              'This is repeated at least three times to get consistent readings.',
              'Sometimes you are given a reliever inhaler and the test is repeated to see how much your airways open up.',
            ],
          },
          { type: 'subheading', text: 'Preparation' },
          {
            type: 'paragraph',
            text: 'Follow the instructions given when you book. These usually include not smoking beforehand and sometimes pausing certain inhalers for a set time. Avoid a heavy meal just before the test and wear loose clothing.',
          },
          { type: 'subheading', text: 'What it tells you' },
          {
            type: 'paragraph',
            text: 'Two key numbers are **FEV1** (air blown out in the first second) and **FVC** (total air blown out). Their ratio helps distinguish obstructive conditions such as asthma and COPD from restrictive conditions such as lung fibrosis.',
          },
        ],
      },
      {
        heading: 'Asthma treatment in Nizamabad',
        blocks: [
          {
            type: 'paragraph',
            text: 'Asthma cannot be cured, but it can usually be controlled very well. Treatment has three parts:',
          },
          {
            type: 'list',
            items: [
              '**Controller medicines** (usually inhaled corticosteroids) taken regularly to reduce airway inflammation.',
              '**Reliever inhalers** for sudden symptoms.',
              '**Trigger control:** reducing exposure to dust, smoke, pollen, cold air and other personal triggers.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Correct inhaler technique is as important as the medicine itself. Many people use inhalers incorrectly, so your technique should be checked at every visit. Never stop controller medicines on your own just because symptoms have settled.',
          },
        ],
      },
      {
        heading: 'COPD treatment in Nizamabad',
        blocks: [
          {
            type: 'paragraph',
            text: 'COPD is a long-term disease. It cannot be reversed, but its progression can be slowed and symptoms controlled. Treatment commonly includes:',
          },
          {
            type: 'list',
            items: [
              '**Stopping smoking**, the single most effective step to slow lung function decline.',
              'Long-acting inhaled bronchodilators, with inhaled steroids for some patients.',
              'Influenza and pneumococcal vaccines, as recommended by your doctor.',
              'Pulmonary rehabilitation: supervised exercise and breathing training.',
              'Oxygen therapy for patients with low oxygen levels, when prescribed.',
              'Reducing exposure to biomass smoke and dust.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Remember that in India COPD is not only a smoker\'s disease. Long-term exposure to indoor smoke from solid cooking fuels is a well-known cause.',
          },
        ],
      },
      {
        heading: 'TB treatment in Nizamabad',
        blocks: [
          {
            type: 'paragraph',
            text: 'TB is curable when the full course of treatment is completed. Key facts:',
          },
          {
            type: 'list',
            items: [
              '**Symptoms:** cough for 2 weeks or longer, fever, night sweats, weight loss, loss of appetite and sometimes blood in the sputum. TB can also affect organs other than the lungs.',
              '**Diagnosis:** sputum testing (including rapid molecular tests where appropriate), chest X-ray and other tests as needed.',
              '**Treatment:** a combination of anti-TB medicines taken daily for several months. Drug-sensitive TB is usually treated for 6 months; drug-resistant TB needs specialised treatment.',
              '**Do not stop early.** Stopping medicines too soon is a major cause of relapse and drug resistance.',
              '**Notification and support:** TB patients are registered on the government\'s Ni-kshay portal. Under the Ni-kshay Poshan Yojana, nutrition support was increased from ₹500 to ₹1,000 per month for the duration of treatment. Check with your treating team or local health centre for registration details, as procedures and eligibility may change.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Free TB testing and treatment are available at government centres under the National TB Elimination Programme (NTEP). Private pulmonologists can also diagnose and manage TB, and these cases are also notified to the programme.',
          },
        ],
      },
      {
        heading: 'Tips to protect your lung health',
        blocks: [
          {
            type: 'list',
            items: [
              'Do not smoke, and avoid second-hand smoke. If you smoke, ask your doctor for help to quit.',
              'Reduce indoor smoke: cook with clean fuel or ensure good ventilation.',
              'Wear a well-fitting mask (such as N95/FFP2) around dust, construction material or burning crop residue.',
              'Stay physically active. Walking and aerobic exercise improve breathing efficiency.',
              'If you have a lung condition, learn breathing exercises such as pursed-lip and diaphragmatic breathing, ideally with a physiotherapist.',
              'Keep vaccinations up to date, especially if you are older or have a chronic illness.',
              'Treat infections promptly and do not ignore a cough that will not go away.',
              'Maintain a healthy weight; excess weight makes breathing harder.',
            ],
          },
          {
            type: 'callout',
            tone: 'info',
            text: 'No food or supplement is known to "detox" or heal damaged lungs. Be wary of products that claim to.',
          },
        ],
      },
      {
        heading: 'How to choose a pulmonologist in Nizamabad',
        blocks: [
          {
            type: 'paragraph',
            text: 'Rather than searching for a "best" label, look for these practical points:',
          },
          {
            type: 'list',
            items: [
              '**Qualification:** MD/DNB or diploma in Pulmonary/Respiratory Medicine, with registration with the Telangana State Medical Council or National Medical Commission.',
              '**Experience** with your condition, whether asthma, COPD, TB or sleep problems.',
              '**On-site diagnostics:** spirometry/PFT, X-ray, CT and laboratory testing.',
              '**Emergency readiness:** nebulisation, oxygen, and an ICU or referral pathway for severe breathlessness.',
              '**Clear communication:** the doctor explains the diagnosis, demonstrates inhaler technique and gives a written plan.',
              '**Follow-up:** convenient OPD hours and an easy way to reach the clinic with questions.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a chest specialist the same as a pulmonologist?',
        a: 'Usually, yes. A doctor trained in pulmonary or respiratory medicine is commonly called a chest specialist.',
      },
      {
        q: 'Can I see a pulmonologist without a referral?',
        a: 'Yes, in most private hospitals you can book directly. Some insurance policies may require a referral for claims.',
      },
      {
        q: 'When should I see a doctor for a cough?',
        a: 'If it lasts more than 2–3 weeks, or comes with fever, weight loss or blood in the sputum, get it evaluated.',
      },
      {
        q: 'Is asthma curable?',
        a: 'No, but most people control it well with the right medicines, correct inhaler technique and trigger control.',
      },
      {
        q: 'Is smoking the only cause of COPD?',
        a: 'No. Smoking is the main cause, but long-term exposure to biomass smoke, air pollution and occupational dust can also cause COPD.',
      },
      {
        q: 'Is TB contagious?',
        a: 'Lung TB can spread through the air when an infected person coughs. People become much less infectious once on effective treatment, and your doctor will advise you on precautions.',
      },
      {
        q: 'Is spirometry painful?',
        a: 'No. You need to blow out hard, and some people feel briefly light-headed or cough, but it is not painful.',
      },
    ],
    conclusion:
      'A cough, breathlessness, wheezing or repeated chest infections that persist should not be ignored or self-medicated. A pulmonologist\'s examination, together with tests such as spirometry and a chest X-ray, can find the cause and set out a clear treatment plan. If you or a family member have these symptoms, book a consultation with our pulmonology team.',
  },
  {
    slug: 'eye-allergy-treatment-in-nizamabad',
    title: 'Eye Allergy Treatment in Nizamabad: Symptoms, Causes and When to See an Ophthalmologist',
    metaTitle: 'Eye Allergy Treatment in Nizamabad: Symptoms & Causes',
    description:
      'Eye allergy (allergic conjunctivitis) symptoms, causes, how to tell it apart from an eye infection, treatment options, and when to see an ophthalmologist in Nizamabad.',
    category: 'Ophthalmology',
    doctorId: 'doc-2',
    publishedAt: '2026-10-23',
    readMinutes: 9,
    intro: [
      'Eye allergy (allergic conjunctivitis) happens when the eyes react to a harmless substance such as dust, pollen, pet dander or smoke. It causes itching, redness and watering, usually in both eyes.',
      'This guide covers the symptoms and causes, how to tell an allergy from an infection, what treatment involves, and when to see an ophthalmologist in Nizamabad.',
    ],
    quickAnswer:
      'Eye allergy typically causes itching, redness, watery or stringy discharge and mild swelling in both eyes, without pain or loss of vision. See an eye doctor if symptoms last more than a few days despite simple measures, keep coming back, or if you have eye pain, light sensitivity, thick discharge or any drop in vision. Those symptoms are not typical of allergy.',
    sections: [
      {
        heading: 'What is eye allergy (allergic conjunctivitis)?',
        blocks: [
          {
            type: 'paragraph',
            text: 'The conjunctiva is a thin, clear membrane that covers the white of the eye and lines the inside of the eyelids. When it meets an allergen, immune cells called mast cells release histamine and other chemicals. These widen blood vessels (redness), stimulate nerves (itching) and increase tear production (watering).',
          },
          {
            type: 'paragraph',
            text: 'Eye allergy is **not contagious**. It cannot spread from person to person.',
          },
        ],
      },
      {
        heading: 'Eye allergy symptoms',
        blocks: [
          {
            type: 'list',
            items: [
              'Itching, the hallmark and most bothersome symptom',
              'Pink or red eyes',
              'Watery eyes, sometimes with clear or stringy mucus',
              'Puffy or swollen eyelids',
              'A burning or gritty feeling',
              'Mild sensitivity to light in some people',
              'Usually both eyes, often with sneezing, a runny nose or an itchy throat',
            ],
          },
          {
            type: 'callout',
            tone: 'warning',
            text: 'Eye allergy does not usually cause significant pain, thick yellow-green pus or reduced vision. If you have any of these, get your eyes checked promptly.',
          },
        ],
      },
      {
        heading: 'What causes eye allergy?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Triggers vary from person to person and from season to season. Common ones include:',
          },
          {
            type: 'table',
            headers: ['Trigger type', 'Examples'],
            rows: [
              ['Outdoor', 'Dust, and pollen from grass, weeds and trees, especially on dry, windy days'],
              ['Indoor', 'Dust mites, pet dander, mould, cockroach allergens'],
              ['Irritants', 'Smoke, vehicle exhaust, strong perfumes'],
              ['Products', 'Preservative-containing eye drops, contact lens solutions, some cosmetics'],
              ['Contact lenses', 'Protein deposits on lenses can cause giant papillary conjunctivitis'],
            ],
          },
          {
            type: 'paragraph',
            text: '**Rubbing makes it worse.** Rubbing releases more histamine, increases redness and can irritate the cornea. Frequent eye rubbing in people with long-standing allergy is also linked to keratoconus (thinning and bulging of the cornea).',
          },
        ],
      },
      {
        heading: 'Types of eye allergy',
        blocks: [
          {
            type: 'paragraph',
            text: 'The type determines both the treatment and how urgently it needs attention.',
          },
          {
            type: 'list',
            items: [
              '**Seasonal allergic conjunctivitis:** the most common type, caused by pollen or other outdoor allergens at certain times of year.',
              '**Perennial allergic conjunctivitis:** symptoms all year round, usually from dust mites, pet dander or mould.',
              '**Vernal keratoconjunctivitis (VKC):** a more severe form, mostly in children and adolescents (more often boys), with intense itching and thick mucus. It can affect the cornea and needs specialist treatment.',
              '**Atopic keratoconjunctivitis:** a chronic form linked to eczema and atopy that can threaten vision.',
              '**Giant papillary conjunctivitis:** associated with contact lenses or other eye devices.',
              '**Contact allergy:** a reaction to eye drops, cosmetics or other products used near the eyes.',
            ],
          },
        ],
      },
      {
        heading: 'Eye allergy vs eye infection: how to tell the difference',
        blocks: [
          {
            type: 'paragraph',
            text: 'This is the most common question, and the most important one to get right.',
          },
          {
            type: 'table',
            headers: ['Feature', 'Allergic', 'Viral', 'Bacterial'],
            rows: [
              ['Main symptom', 'Itching', 'Watering, gritty feeling, redness', 'Redness with sticky discharge'],
              ['Discharge', 'Clear, watery or stringy', 'Watery, sometimes mild mucus', 'Thick yellow or green'],
              ['Eyes affected', 'Usually both', 'Often starts in one, spreads to the other', 'Often starts in one, may spread to the other'],
              ['Eyelids stuck on waking', 'Uncommon', 'Sometimes', 'Common'],
              ['Associated symptoms', 'Sneezing, runny nose', 'Cold or sore throat often present', 'Not typical'],
              ['Contagious', 'No', 'Yes', 'Yes'],
              ['Pain or vision change', 'Not typical', 'Mild discomfort', 'Mild to moderate discomfort'],
            ],
          },
          {
            type: 'callout',
            tone: 'info',
            text: 'These patterns are a guide, not a diagnosis. They overlap, and a slit-lamp examination is needed to be sure. Never self-prescribe antibiotic drops: they do not work for allergy or viral infection.',
          },
        ],
      },
      {
        heading: 'Why do allergic eyes itch and water?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Itching comes from histamine acting on nerve endings in the conjunctiva. Watering is the eye\'s defence: the tear glands produce extra tears to wash the allergen away. Watery eyes do not necessarily mean the eye is being cleaned effectively.',
          },
          {
            type: 'paragraph',
            text: 'Dry eye disease, blepharitis (inflammation of the eyelid margins), digital eye strain and blocked tear ducts can also cause itching and watering. If itching continues despite allergy treatment, ask your eye doctor to check for these.',
          },
        ],
      },
      {
        heading: 'Allergic conjunctivitis treatment',
        blocks: [
          {
            type: 'paragraph',
            text: 'Treatment works in three layers.',
          },
          { type: 'subheading', text: '1. Avoid and reduce triggers' },
          {
            type: 'list',
            items: [
              'Keep windows closed when dust or pollen levels are high.',
              'Wash bedding in hot water regularly to reduce dust mites.',
              'Wear sunglasses outdoors, and a helmet visor when riding.',
              'Wash your face and eyelids when you come indoors.',
              'Do not rub your eyes.',
              'Avoid contact lenses during a flare-up, and use daily disposable lenses if your doctor recommends them.',
            ],
          },
          { type: 'subheading', text: '2. Relieve symptoms at home' },
          {
            type: 'list',
            items: [
              'Place a clean, cold compress over closed eyes for a few minutes.',
              'Use preservative-free lubricating drops (artificial tears) to rinse allergens off the eye surface.',
            ],
          },
          { type: 'subheading', text: '3. Medicines, as prescribed by a doctor' },
          {
            type: 'table',
            headers: ['Type', 'What it does'],
            rows: [
              ['Antihistamine eye drops', 'Relieve itching quickly'],
              ['Mast cell stabiliser drops', 'Prevent histamine release; work best when used regularly before exposure'],
              ['Dual-action drops', 'Combine both effects'],
              ['Oral antihistamines', 'Help when both nose and eyes are affected, but can dry the eyes'],
              ['Steroid eye drops', 'Only for severe cases, under close supervision by an eye doctor'],
              ['Immunomodulator drops', 'For severe or chronic allergy such as VKC'],
            ],
          },
          {
            type: 'callout',
            tone: 'warning',
            title: 'Risks of steroid eye drops',
            text: 'Steroid drops can raise eye pressure (leading to glaucoma), cause cataracts and worsen some infections. Never buy or use them without a prescription and follow-up. Using leftover drops or over-the-counter "red eye" drops that contain steroids is a common and risky habit.',
          },
          {
            type: 'paragraph',
            text: 'For severe or recurring allergy, your ophthalmologist may also recommend allergy testing or refer you to an allergy specialist.',
          },
        ],
      },
      {
        heading: 'When to see an eye doctor for eye allergy',
        blocks: [
          { type: 'subheading', text: 'Book an appointment if' },
          {
            type: 'list',
            items: [
              'Symptoms persist despite avoiding triggers and using lubricating drops.',
              'You need drops almost every day, or symptoms return every season.',
              'A child has severe itching, thick ropy mucus or complains of light sensitivity.',
              'You wear contact lenses and your eyes are red and irritated.',
              'You are not sure whether it is an allergy or an infection.',
              'Your eyelids are persistently swollen or crusty.',
            ],
          },
          { type: 'subheading', text: 'See an eye doctor the same day if you have' },
          {
            type: 'list',
            items: [
              'Eye pain',
              'Reduced, blurred or double vision',
              'Marked sensitivity to light',
              'A persistent feeling of something in the eye',
              'Redness after an eye injury or a chemical splash',
              'Thick pus with swollen eyelids',
              'A red, painful eye while wearing contact lenses',
            ],
          },
          {
            type: 'paragraph',
            text: 'These can be signs of corneal infection, uveitis (inflammation inside the eye) or acute glaucoma (a sudden rise in eye pressure), all of which can threaten vision.',
          },
        ],
      },
      {
        heading: 'What happens at an eye check-up?',
        blocks: [
          {
            type: 'paragraph',
            text: 'An eye examination for allergy or red eyes typically includes:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              '**History:** symptom pattern, triggers, season, contact lens use, medicines tried, and personal or family history of allergy.',
              '**Vision test:** to check whether vision is affected.',
              '**Slit-lamp examination:** a close look at the eyelids, conjunctiva and cornea for signs such as papillae or corneal involvement.',
              '**Eyelid eversion:** checking the inner surface of the upper eyelid, which is often swollen in allergy.',
              '**Other tests where needed:** tear film assessment for dry eye, corneal staining, eye pressure measurement, or corneal shape mapping for keratoconus.',
              '**Treatment plan:** which drops to use, how often, for how long, trigger advice and a follow-up date.',
            ],
          },
        ],
      },
      {
        heading: 'How to choose an eye specialist in Nizamabad',
        blocks: [
          {
            type: 'paragraph',
            text: 'Rather than rankings or "best" labels, look for:',
          },
          {
            type: 'list',
            items: [
              '**Qualification:** MS/DNB/DO in Ophthalmology, with registration with the Telangana State Medical Council or National Medical Commission.',
              '**Proper examination:** slit-lamp examination, eye pressure measurement and retina check.',
              '**Paediatric experience,** if your child has VKC or recurrent allergy.',
              '**A clear plan:** the doctor explains which drop to use, for how long, and the risks of steroids.',
              '**Follow-up and urgent access,** especially for red eyes with pain or vision change.',
              '**Contact lens expertise,** if your problem is related to lenses.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is eye allergy contagious?',
        a: 'No. Allergic conjunctivitis is not contagious. Viral and bacterial conjunctivitis are.',
      },
      {
        q: 'How long does eye allergy last?',
        a: 'It depends on exposure. Seasonal allergy usually settles within days once the trigger is avoided and treatment is started. Perennial and severe forms can persist or recur.',
      },
      {
        q: 'Can I use any red-eye drops from a pharmacy?',
        a: 'Not safely. Whitening drops can cause rebound redness, and steroid or antibiotic drops used without an examination can be harmful. Preservative-free lubricating drops are generally safe for short-term relief.',
      },
      {
        q: 'Can eye allergy damage the eyes?',
        a: 'Mild allergy usually does not. Severe forms such as VKC and atopic keratoconjunctivitis can affect the cornea, and long-term rubbing is linked to keratoconus, which is why persistent symptoms should be checked.',
      },
      {
        q: 'Can children get eye allergy?',
        a: 'Yes, children are prone to it. A child with severe itching, light sensitivity or thick mucus should see an ophthalmologist.',
      },
      {
        q: 'Do home remedies work?',
        a: 'Cold compresses and artificial tears help with comfort. Do not put rose water, milk, herbal preparations or other home remedies in the eye: non-sterile liquids can cause infection.',
      },
      {
        q: 'Do I need a check-up for mild itching?',
        a: 'Not necessarily. Mild symptoms that improve quickly with trigger avoidance and lubricating drops may not need one. If they do not improve or keep returning, get a check-up.',
      },
    ],
    conclusion:
      'Eye allergy is very common and usually treatable, but not every red or itchy eye is an allergy, and some eye problems need urgent attention. Avoid rubbing, do not self-medicate with steroid drops, and see an ophthalmologist if symptoms persist, keep returning, or come with pain or vision changes.',
  },
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);

export const formatBlogDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
