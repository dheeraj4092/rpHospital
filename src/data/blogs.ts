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
  image?: { src: string; alt: string; width: number; height: number };
  intro: string[];
  quickAnswer: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
  conclusion: string;
  resources?: { label: string; href: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'allergic-asthma',
    image: {
      src: '/blog-images/allergic-asthma.webp',
      alt: 'A child uses an inhaler at a clinic visit.',
      width: 1672,
      height: 941,
    },
    title: 'Allergic Asthma: Symptoms, Triggers and What Helps',
    metaTitle: 'Allergic Asthma: Symptoms, Triggers and Treatment',
    description: 'Allergic asthma can cause cough and wheeze around dust, pollen or pets. Learn the symptoms, triggers and treatment, and when to see a lung specialist.',
    category: 'Pulmonology',
    doctorId: 'doc-1',
    publishedAt: '2026-12-10',
    readMinutes: 6,
    intro: [
      "You sweep the room and start coughing. Your child wheezes after hugging the neighbour's cat. Every winter morning your chest feels tight, and by noon you've almost forgotten about it.",
      "If this sounds familiar, allergic asthma could be one explanation. It's asthma set off by things your body is allergic to. It can't be cured, but with the right care most people can control it well.",
    ],
    quickAnswer: 'Allergic asthma can cause coughing, wheezing, chest tightness or shortness of breath after exposure to an allergen. A lung specialist can check your symptoms and use breathing tests to help confirm asthma.',
    sections: [
      {
        heading: 'Key takeaways',
        blocks: [
          {
            type: 'list',
            items: [
              'Allergic asthma happens when an allergy, such as to dust mites or pollen, triggers asthma symptoms in the lungs.',
              'Common signs are cough, wheeze (a whistling sound while breathing), chest tightness and breathlessness.',
              'A doctor confirms it with your history, a breathing test and sometimes skin or blood allergy tests.',
              'Treatment usually includes an inhaled steroid medicine, a plan for flare-ups and limiting your own triggers.',
              'Rapidly worsening breathing, or no relief from a reliever inhaler, is an emergency.',
            ],
          },
        ],
      },
      {
        heading: 'What is allergic asthma?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Asthma is a long-term condition in which the airways swell and tighten, and may make extra mucus. Air has less room to move, so breathing feels harder.',
          },
          {
            type: 'paragraph',
            text: 'In allergic asthma, your immune system treats a harmless thing, like pollen, as a threat. The reaction that makes some people sneeze can also affect the lungs.',
          },
          {
            type: 'paragraph',
            text: "Think of a smoke alarm that goes off when you're only making toast. The alarm works, but it's far too sensitive.",
          },
          {
            type: 'paragraph',
            text: 'Not everyone with allergies has asthma, and not all asthma comes from allergies. A family history of allergies, hay fever or eczema raises the chance.',
          },
        ],
      },
      {
        heading: 'What are the symptoms of allergic asthma?',
        blocks: [
          {
            type: 'list',
            items: [
              'A cough that keeps returning, often at night or early morning',
              'Wheezing, especially when breathing out',
              'Shortness of breath',
              'Chest tightness',
              'Sleep broken by coughing or breathlessness',
            ],
          },
          {
            type: 'paragraph',
            text: "You may also have a blocked or runny nose, sneezing or itchy eyes. Symptoms come and go, so feeling fine today doesn't rule asthma out. Other illnesses can look similar, which is why testing matters.",
          },
        ],
      },
      {
        heading: 'Common triggers at home and outside',
        blocks: [
          {
            type: 'table',
            headers: ['Trigger', 'Where you might meet it'],
            rows: [
              ['House dust mites', 'Mattresses, pillows, blankets, soft furnishings'],
              ['Pollen', 'Grass, trees and weeds, often in certain seasons'],
              ['Mould', 'Damp walls, bathrooms, leaking corners'],
              ['Pet dander (flakes of skin)', 'Cats, dogs and other furry animals'],
              ['Cockroach particles', 'Kitchens, drains, food storage areas'],
            ],
          },
          {
            type: 'paragraph',
            text: "Some things aren't allergens but can still set off symptoms: tobacco smoke, incense or firecracker smoke, air pollution, strong perfumes, colds, cold air, exercise and stress.",
          },
          {
            type: 'paragraph',
            text: "Certain medicines can be a problem too, including some painkillers and blood pressure drugs called beta-blockers. Tell your doctor you have breathing symptoms before taking anything new. Don't stop a prescribed medicine on your own.",
          },
        ],
      },
      {
        heading: 'How is allergic asthma diagnosed?',
        blocks: [
          {
            type: 'paragraph',
            text: "There's no single test. Your doctor puts a few pieces together.",
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Your story. When symptoms start, what seems to set them off, and who else in the family has allergies.',
              "A breathing test. In spirometry, you blow hard into a tube. It's often repeated after an inhaled medicine to see if airflow improves. A peak flow meter is another option.",
              'Allergy tests. A skin prick or blood test can help show which allergens your body reacts to. The result has to match your symptoms.',
            ],
          },
          {
            type: 'paragraph',
            text: 'A chest examination can sound completely normal between flare-ups. Your doctor may also check for other causes of cough, including tuberculosis.',
          },
        ],
      },
      {
        heading: 'Allergic asthma treatment: what helps',
        blocks: [
          { type: 'paragraph', text: 'Treatment is chosen for you, and may change over time.' },
          {
            type: 'paragraph',
            text: 'Inhaled medicines. Inhalers send medicine straight to the lungs. Inhaled corticosteroids calm the swelling in your airways. Reliever medicines open tight airways quickly.',
          },
          {
            type: 'paragraph',
            text: "The 2026 GINA guidance, a global asthma strategy, advises against treating asthma with a short-acting reliever (such as salbutamol) alone. If that's the only inhaler you use, ask your doctor for a review. Don't change anything yourself.",
          },
          {
            type: 'paragraph',
            text: "Allergy treatment. Treating a blocked or runny nose is part of asthma care. For some people, a doctor may suggest immunotherapy (small, controlled amounts of an allergen over time, as shots or under-the-tongue tablets). It isn't suitable for everyone.",
          },
          {
            type: 'paragraph',
            text: 'Specialist medicines. If asthma stays severe despite regular treatment, a specialist may consider injectable medicines called biologics.',
          },
        ],
      },
      {
        heading: 'What you can do today',
        blocks: [
          {
            type: 'paragraph',
            text: "Find out what you react to before spending money on special covers or gadgets. Allergen avoidance makes most sense for triggers you're sensitive to.",
          },
          {
            type: 'list',
            items: [
              'Keep a two-week diary of symptoms, places and activities.',
              'Keep tobacco smoke out of your home and vehicle.',
              'If dust mites are your trigger, ask your doctor which bedding and cleaning steps are worth it.',
              'Fix damp patches if mould affects you.',
              'Stay active. Ask your doctor how to manage symptoms during exercise.',
              'Ask which vaccines, such as the flu vaccine, suit you.',
              'Take medicines as prescribed, even on good days.',
            ],
          },
        ],
      },
      {
        heading: 'When to see a doctor',
        blocks: [
          {
            type: 'paragraph',
            text: 'Book a visit if you have frequent cough or wheeze lasting more than a few days, wake at night with symptoms, or find daily activities harder. If you already have asthma, see your doctor when you need your reliever more often.',
          },
          {
            type: 'subheading',
            text: 'Get emergency care at once if you have any of these symptoms',
          },
          {
            type: 'list',
            items: [
              'Breathlessness or wheezing is getting worse quickly',
              'A reliever inhaler gives no relief',
              "You're breathless with very little activity",
              'Speaking is difficult, lips or nails look blue or grey, or the person is confused or very drowsy',
            ],
          },
          {
            type: 'callout',
            tone: 'warning',
            title: 'Call 108 for an ambulance',
            text: 'In Telangana, call 108 for an ambulance. Follow your asthma action plan while you arrange help. Ask someone else to drive if you need to travel to emergency care.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can allergic asthma be cured?',
        a: "No, there isn't a cure at present. It can usually be controlled with the right medicines, correct inhaler use and attention to your triggers. Symptoms may fade for long periods and return later, so don't stop treatment without talking to your doctor first.",
      },
      {
        q: 'Is a dust allergy the same as asthma?',
        a: 'No. A dust allergy is your immune system reacting to something in dust, often dust mites. It may cause only sneezing or itchy eyes. Asthma affects the airways in the lungs. The two often occur together, and a dust allergy can trigger asthma symptoms.',
      },
      {
        q: 'Are inhalers habit-forming?',
        a: "Asthma inhalers aren't addictive. Many people need them long term because asthma is a long-term condition, much as some people need glasses every day. Inhaled medicines can have side effects, so discuss any concerns with your doctor instead of stopping suddenly.",
      },
      {
        q: 'Can children have allergic asthma?',
        a: "Yes. Children may cough at night, wheeze, tire quickly during play or avoid running. Young children can wheeze for other reasons too, so a doctor needs to assess them. Share what you've noticed, including videos of breathing sounds if you have them.",
      },
      {
        q: 'Can I exercise if I have asthma?',
        a: "Usually, yes. Regular activity is good for your health, and well-controlled asthma shouldn't keep most people from it. If running or climbing brings on cough or wheeze, tell your doctor. Your treatment or action plan may need a change.",
      },
    ],
    conclusion: "You don't have to guess what's behind that recurring cough. A consultation can help you find out whether it's asthma, what may be triggering it and how to manage it. Bring your previous reports and every inhaler or medicine you use.",
    resources: [
      {
        label: 'Global Initiative for Asthma summary guide',
        href: 'https://ginasthma.org/2026-gina-summary-guide/',
      },
      {
        label: 'World Health Organization asthma fact sheet',
        href: 'https://www.who.int/news-room/fact-sheets/detail/asthma',
      },
      { label: 'Pulmonary function testing', href: '/blog/pulmonary-function-test-pft' },
    ],
  },
  {
    slug: 'pulmonary-function-test-pft',
    image: {
      src: '/blog-images/pulmonary-function-test.webp',
      alt: 'A patient blows into a spirometer while a clinician monitors the test.',
      width: 1672,
      height: 941,
    },
    title: "Pulmonary Function Test (PFT): Why It's Done and What to Expect",
    metaTitle: 'Pulmonary Function Test (PFT): Uses, Prep and Results',
    description: "A pulmonary function test (PFT) shows how well your lungs work. Learn why it's done, how to prepare, what to expect and what the results mean.",
    category: 'Pulmonology',
    doctorId: 'doc-1',
    publishedAt: '2026-12-10',
    readMinutes: 8,
    intro: [
      "Your doctor says, \"Let's do a PFT.\" You nod, then wonder on the way home. Is it a scan? Will it hurt? Do I need to stop my inhaler?",
      'Pulmonary function tests (PFTs) measure how well your lungs work. During the most common test, spirometry, you blow into a tube connected to a machine. This guide explains why doctors request these tests, how to prepare, what happens during the appointment and what the results mean.',
    ],
    quickAnswer: 'Pulmonary function tests measure how well your lungs work. The most common test is spirometry, which measures how much air you can breathe out and how quickly. Ask your clinic how to prepare and whether to change any inhaler use before your test.',
    sections: [
      {
        heading: 'Key takeaways',
        blocks: [
          {
            type: 'list',
            items: [
              'A PFT, also called a lung function test, shows how well your lungs work by measuring how much air you move and how fast.',
              "The most common type is spirometry. It isn't painful, and you can usually go back to normal activities afterwards.",
              'Doctors use it to find or track asthma, COPD and other lung problems, and to check the lungs before surgery.',
              'Ask the clinic how to prepare. You may be told to avoid a big meal, smoking, alcohol and sometimes certain inhalers.',
              'Results are read together with your symptoms, never as a single number.',
            ],
          },
        ],
      },
      {
        heading: 'What is a pulmonary function test?',
        blocks: [
          {
            type: 'paragraph',
            text: 'A pulmonary function test checks how well your lungs are working. The American Lung Association says these tests are not painful, and a trained technician guides you through them.',
          },
          {
            type: 'paragraph',
            text: 'Most people have spirometry. It measures how much air you breathe in, how much you breathe out and how quickly you breathe out. Think of a balloon: spirometry shows how fast yours empties.',
          },
          {
            type: 'paragraph',
            text: 'A full PFT can include other tests. Your doctor picks the ones that fit your symptoms.',
          },
          {
            type: 'table',
            headers: ['Test', 'What it shows', 'What you do'],
            rows: [
              [
                'Spirometry',
                'How much air you can blow out, and how fast',
                'Breathe in fully, then blow out hard into a mouthpiece',
              ],
              [
                'Bronchodilator test',
                'Whether airflow improves after an inhaled medicine',
                'Repeat spirometry after the inhaler, usually about 15 minutes later',
              ],
              [
                'Lung volume test',
                'How much air your lungs can hold',
                'Breathe through a mouthpiece, sometimes inside a sealed booth',
              ],
              [
                'Diffusion test',
                'How well gas passes from the air you breathe into your blood',
                'Breathe in a gas that holds a tiny amount of carbon monoxide',
              ],
              [
                'Exercise test',
                'How your lungs cope with activity',
                'Walk for six minutes, or use a bike or treadmill',
              ],
            ],
          },
          {
            type: 'paragraph',
            text: "Not everyone needs every test. A clinic may offer only some of them, so ask which tests you've been advised.",
          },
        ],
      },
      {
        heading: 'Why would a doctor advise a PFT?',
        blocks: [
          { type: 'paragraph', text: 'Some common reasons:' },
          {
            type: 'list',
            items: [
              'Cough, wheeze or breathlessness that needs an explanation.',
              'Finding a lung condition such as asthma, COPD, chronic bronchitis, emphysema or pulmonary fibrosis.',
              'Tracking a known condition and checking whether your medicines are working.',
              'Checking your lungs before planned surgery.',
              'Screening for job-related lung problems, for example after years of dust or fumes at work.',
            ],
          },
          {
            type: 'paragraph',
            text: 'The Mayo Clinic lists all of these. For asthma, the 2026 GINA guidance says the diagnosis rests on variable symptoms plus evidence that airflow varies, ideally shown by spirometry before and after a bronchodilator.',
          },
          {
            type: 'paragraph',
            text: 'Spirometry can detect reduced airflow. Your doctor may order other tests to find the cause. A cough that lasts two weeks or more may also need tests such as a sputum test or chest X-ray.',
          },
        ],
      },
      {
        heading: 'How to prepare for a PFT',
        blocks: [
          {
            type: 'paragraph',
            text: 'Your clinic will give its own instructions. The advice below is what trusted sources commonly suggest, and the timings differ from place to place.',
          },
          {
            type: 'list',
            items: [
              'Food. Avoid a large meal for at least 2 hours before the test.',
              "Smoking. The NHS says up to 24 hours before. The American Lung Association says at least six hours. Follow your clinic's rule.",
              'Alcohol. The NHS advises none for at least 4 hours.',
              'Clothing. Wear something loose, so a deep breath is easy.',
              "Inhalers and tablets. You may be asked to skip some inhalers for several hours. The American Lung Association says to continue daily medicines unless you're told otherwise. Ask the clinic which of yours to hold and for how long, and never stop a prescribed medicine on your own.",
              'What to bring. A list of your medicines, your inhalers and any old chest X-rays or reports.',
              "If you're unwell. Tell the clinic if you have a chest infection, because it may not be safe to test.",
            ],
          },
        ],
      },
      {
        heading: 'What happens during the test',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Staff ask about your health and measure your height and weight. They use details such as your age, height and sex to interpret the results.',
              'You sit next to the machine, and a soft clip goes on your nose.',
              'You take a deep breath in, seal your lips around the tube and blow out as hard and fast as you can, for several seconds.',
              'You repeat this at least three times. The best of the close results is used.',
              'If advised, you take an inhaler, wait about 15 minutes and repeat the test.',
            ],
          },
          {
            type: 'paragraph',
            text: "Spirometry takes 15 to 30 minutes. The NHS says the whole appointment should take no more than an hour. The technician coaches you to keep blowing until your lungs feel empty, so don't worry about doing it wrong.",
          },
        ],
      },
      {
        heading: 'Is a PFT safe?',
        blocks: [
          {
            type: 'paragraph',
            text: 'For most people, yes. You may feel lightheaded, dizzy or briefly short of breath after blowing so hard. These feelings usually pass quickly. Rarely, the test causes more serious breathing trouble.',
          },
          {
            type: 'paragraph',
            text: 'The test may not be suitable soon after a heart attack or stroke, with some heart conditions or uncontrolled high blood pressure, with a chest infection, or after certain surgery. Tell the staff about any of these before you start.',
          },
        ],
      },
      {
        heading: 'What do the results mean?',
        blocks: [
          { type: 'paragraph', text: 'The two main numbers from spirometry are:' },
          {
            type: 'list',
            items: [
              'FVC (forced vital capacity): the most air you can blow out after breathing in fully. A lower value can point to restricted breathing.',
              'FEV1 (forced expiratory volume in one second) measures how much air you blow out in the first second. A low FEV1/FVC ratio can suggest narrowed airways, as in asthma or COPD.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Your result is compared with a predicted value for someone of your age, height and sex. Some reports show a z-score, which tells you how far your result sits from that average.',
          },
          {
            type: 'paragraph',
            text: 'If you took an inhaler and your airflow improves, that tells your doctor your airways open with medicine, which helps in judging asthma.',
          },
          {
            type: 'paragraph',
            text: 'No single number gives a diagnosis. The American Lung Association notes that a person with normal lungs can sometimes have an abnormal value. Your doctor reads the report with your symptoms and examination, and may add other tests.',
          },
        ],
      },
      {
        heading: 'What you can do today',
        blocks: [
          {
            type: 'list',
            items: [
              'Note when your cough or breathlessness happens and what seems to set it off.',
              'Gather old X-rays, scans and prescriptions in one folder.',
              'Ask the clinic what to avoid, and whether to hold any inhaler before the test.',
              'Keep smoke away from your lungs, including incense and smoke from cooking fires.',
              'If you smoke, ask your doctor about ways to quit.',
            ],
          },
        ],
      },
      {
        heading: 'When to see a doctor',
        blocks: [
          {
            type: 'paragraph',
            text: 'Book a visit if you have a cough or wheeze that keeps going, breathlessness during everyday work, nights broken by cough or breathlessness, or repeated chest infections.',
          },
          {
            type: 'subheading',
            text: 'Get emergency care at once if you have any of these symptoms',
          },
          {
            type: 'list',
            items: [
              'Breathing suddenly becomes severely difficult',
              'Breathlessness comes with chest pain, fainting or blue lips',
              "You can't speak in full sentences because of breathlessness",
            ],
          },
          {
            type: 'callout',
            tone: 'warning',
            title: 'Call 108 for an ambulance',
            text: 'In Telangana, call 108 for an ambulance. Ask someone else to drive if you need to travel to emergency care.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a pulmonary function test painful?',
        a: "No. The American Lung Association says these tests aren't painful. You're asked to blow out as hard as you can, which can leave you lightheaded or dizzy for a short time. The technician repeats the blow several times for accuracy, so it can feel tiring. Tell the staff if you feel unwell.",
      },
      {
        q: 'How long does a PFT take?',
        a: 'Spirometry takes about 15 to 30 minutes, according to Mayo Clinic. If you also take an inhaler and repeat the test, add about 15 minutes. Lung volume or diffusion tests can take longer, so ask the clinic how much time to plan for and whether someone should come with you.',
      },
      {
        q: 'Can I use my inhaler before a PFT?',
        a: "Ask the clinic first. Some tests need certain inhalers held back for several hours, while others don't. The American Lung Association says to continue daily medicines unless you're told otherwise. Don't stop or skip a prescribed medicine on your own, and bring all your inhalers to the test.",
      },
      {
        q: 'Can a PFT diagnose asthma or COPD?',
        a: "It's a key part of the diagnosis, but not the whole picture. Spirometry helps diagnose asthma and COPD, and your doctor reads it with your symptoms, history and examination. Other tests, such as a chest X-ray, may be added to look for other causes of your breathing problem.",
      },
      {
        q: 'Can children have a PFT?',
        a: 'Yes. Trained staff can coach children through breathing tests. Explain what will happen and tell your child that the test usually does not hurt. Ask the clinic ahead of time whether it tests children and whether any medicines need to be held.',
      },
    ],
    conclusion: 'If a cough or breathlessness has hung around, a PFT can turn a vague worry into numbers your doctor can work with. Call the hospital to ask about test availability, preparation and scheduling. Bring your previous reports and every inhaler you use.',
    resources: [
      {
        label: 'NHS guide to spirometry',
        href: 'https://www.nhs.uk/tests-and-treatments/spirometry/',
      },
      {
        label: 'American Lung Association guide to pulmonary function tests',
        href: 'https://www.lung.org/lung-health-diseases/lung-procedures-and-tests/lung-function-tests',
      },
      { label: 'Allergic asthma symptoms and triggers', href: '/blog/allergic-asthma' },
    ],
  },
  {
    slug: 'myopia-nearsightedness',
    image: {
      src: '/blog-images/myopia.webp',
      alt: 'An eye specialist examines a patient with a slit lamp.',
      width: 1280,
      height: 853,
    },
    title: 'Myopia (Nearsightedness): Early Symptoms, Causes, Treatment and Prevention',
    metaTitle: 'Myopia (Nearsightedness): Symptoms, Causes and Treatment',
    description: 'Learn the early signs of myopia, what causes blurry distance vision, and how eye examinations, glasses and myopia control can help.',
    category: 'Ophthalmology',
    doctorId: 'doc-2',
    publishedAt: '2026-12-10',
    readMinutes: 7,
    intro: [
      'Have you ever noticed that distant objects look blurry while things nearby appear clear? For example, you may be able to read a book comfortably but struggle to see a classroom board, road signs or television subtitles from a distance. This could be a sign of myopia, commonly known as nearsightedness.',
      'Myopia is a common vision condition that affects both children and adults. It often develops during childhood and may gradually increase as children grow. Recognising the early symptoms and getting regular eye examinations can help identify myopia and manage changes in vision.',
      "In this article, let's understand what myopia is, its early warning signs, causes, treatment options and ways to help prevent or control its progression.",
    ],
    quickAnswer: 'Myopia, or nearsightedness, makes distant objects look blurry. Squinting at the classroom board or road signs is a common early clue. An eye examination can check for myopia and help you choose the right vision correction or treatment.',
    sections: [
      {
        heading: 'What Is Myopia?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Myopia, or nearsightedness, is a common vision condition in which a person can see nearby objects clearly but distant objects appear blurry. It usually occurs when the eyeball is too long or the cornea has too much curvature, causing light to focus in front of the retina instead of directly on it.',
          },
          {
            type: 'paragraph',
            text: 'Myopia can be corrected using prescription glasses or contact lenses. Certain treatments can also help slow its progression, particularly in children.',
          },
        ],
      },
      {
        heading: 'Common Symptoms, Causes and Treatment Options for Myopia',
        blocks: [
          {
            type: 'table',
            headers: ['Category', 'Details'],
            rows: [
              [
                'Common symptoms',
                'Blurry distance vision, squinting, headaches and eye strain',
              ],
              ['Common causes', 'Genetics, eye growth and environmental factors'],
              ['Diagnosis', 'Comprehensive eye examinations'],
              ['Vision correction', 'Prescription glasses and contact lenses'],
              [
                'Myopia control',
                'Specialised lenses, selected contact lenses and prescribed low-dose atropine eye drops',
              ],
              [
                'Prevention and management',
                'Outdoor activities, regular eye examinations and healthy visual habits',
              ],
            ],
          },
        ],
      },
      {
        heading: 'What Are the Early Symptoms of Myopia?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Recognising the early symptoms of myopia is important, especially in children who may not realise that their vision is becoming blurry.',
          },
          { type: 'paragraph', text: 'Some common warning signs include:' },
          {
            type: 'list',
            items: [
              'Blurry distance vision: Difficulty seeing objects clearly from a distance, such as road signs or classroom boards.',
              'Frequent squinting: Narrowing the eyes to make distant objects appear clearer.',
              'Headaches: Experiencing headaches after activities that require visual concentration.',
              'Eye strain: Feeling tired eyes after reading, studying or using digital screens.',
              'Sitting close to screens: Children may sit very close to televisions or hold mobile phones close to their faces.',
              'Difficulty seeing at night: Some people with myopia experience difficulty seeing clearly in low-light conditions.',
            ],
          },
          { type: 'subheading', text: 'Example: How Myopia Can Affect Everyday Life' },
          {
            type: 'paragraph',
            text: 'Imagine a school student who can read textbooks without difficulty but cannot clearly see what the teacher writes on the classroom board.',
          },
          {
            type: 'paragraph',
            text: 'Initially, the child may think the problem is due to sitting far away. However, if this happens regularly, it could be a sign of myopia.',
          },
          {
            type: 'paragraph',
            text: 'An eye examination can help identify whether the child needs vision correction.',
          },
        ],
      },
      {
        heading: 'What Causes Myopia?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Myopia develops when the shape of the eye causes light to focus in front of the retina rather than directly on it.',
          },
          { type: 'paragraph', text: 'Several factors may contribute to its development:' },
          { type: 'subheading', text: '1. Genetics' },
          {
            type: 'paragraph',
            text: 'Children with one or both parents who have myopia are more likely to develop the condition.',
          },
          { type: 'subheading', text: '2. Excessive near work' },
          {
            type: 'paragraph',
            text: 'Spending long periods reading, studying or focusing on nearby objects may be associated with myopia development and progression.',
          },
          { type: 'subheading', text: '3. Increased screen time' },
          {
            type: 'paragraph',
            text: 'Extended screen use can contribute to visual discomfort and may be associated with increased myopia risk, particularly when it replaces outdoor activities.',
          },
          { type: 'subheading', text: '4. Limited outdoor activities' },
          {
            type: 'paragraph',
            text: 'Studies suggest that spending more time outdoors, particularly during childhood, can help reduce the risk of developing myopia.',
          },
        ],
      },
      {
        heading: 'What Are the Treatment Options for Myopia?',
        blocks: [
          {
            type: 'paragraph',
            text: "Myopia treatment depends on a person's age, eye condition and prescription. The main goal is to improve clear vision and, particularly in children, manage the progression of myopia.",
          },
          { type: 'subheading', text: '1. Prescription Glasses' },
          {
            type: 'paragraph',
            text: 'Glasses are one of the most common ways to correct myopia. They use specially prescribed lenses to help focus light correctly on the retina, making distant objects appear clearer.',
          },
          { type: 'subheading', text: '2. Contact Lenses' },
          {
            type: 'paragraph',
            text: 'Contact lenses can provide clear vision without wearing glasses. They must be prescribed and used with proper hygiene and care.',
          },
          { type: 'subheading', text: '3. Myopia Control Treatment' },
          {
            type: 'paragraph',
            text: 'For children whose myopia is progressing, an eye specialist may recommend specific myopia-control options, such as:',
          },
          {
            type: 'list',
            items: [
              'Specially designed spectacle lenses.',
              'Certain specialised contact lenses.',
              'Low-dose atropine eye drops under medical supervision.',
            ],
          },
          {
            type: 'paragraph',
            text: 'These options aim to slow myopia progression. Their suitability depends on the individual patient.',
          },
          { type: 'subheading', text: '4. Laser Vision Correction' },
          {
            type: 'paragraph',
            text: 'Laser vision correction is generally considered for adults whose prescription is stable and who meet the required eye-health criteria',
          },
          {
            type: 'paragraph',
            text: 'These procedures reshape the cornea to correct refractive errors. However, they are not suitable for everyone, and an eye specialist must assess eligibility. Laser surgery does not necessarily stop the underlying progression of myopia.',
          },
        ],
      },
      {
        heading: 'Experiencing Myopia Symptoms? Consult an Eye Specialist in Nizamabad',
        blocks: [
          {
            type: 'paragraph',
            text: "If you are experiencing blurry distance vision, frequent squinting, headaches or difficulty seeing objects clearly, don't ignore these symptoms. An eye examination can help identify whether you have myopia and determine the appropriate treatment. Visit RP Hospital in Nizamabad to consult an eye specialist and book an appointment for a proper eye examination and medical guidance.",
          },
        ],
      },
      {
        heading: 'How Can You Prevent or Control Myopia?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Although myopia cannot always be prevented, certain habits may help reduce the risk of developing it during childhood and support better eye health.',
          },
          { type: 'subheading', text: '1. Spend More Time Outdoors' },
          {
            type: 'paragraph',
            text: 'Encourage children to spend time outdoors every day. Outdoor activities are associated with a lower risk of developing myopia.',
          },
          { type: 'subheading', text: '2. Follow Healthy Screen Habits' },
          {
            type: 'paragraph',
            text: 'Avoid holding mobile phones or tablets too close to the eyes. Encourage regular breaks during prolonged screen use.',
          },
          { type: 'subheading', text: '3. Maintain Proper Reading Distance' },
          {
            type: 'paragraph',
            text: 'Keep books and digital devices at a comfortable viewing distance instead of holding them very close to the face.',
          },
          { type: 'subheading', text: '4. Get Regular Eye Examinations' },
          {
            type: 'paragraph',
            text: 'Regular eye checkups can help identify changes in vision early, particularly in children with a family history of myopia.',
          },
          { type: 'subheading', text: '5. Follow the Prescribed Treatment' },
          {
            type: 'paragraph',
            text: 'If an eye specialist prescribes glasses, contact lenses or myopia-control treatment, follow the recommended instructions and attend follow-up appointments.',
          },
        ],
      },
      {
        heading: 'Myopia vs Normal Vision: What Is the Difference?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Understanding the difference between normal vision and myopia can help identify why some people struggle to see distant objects.',
          },
          {
            type: 'table',
            headers: ['Feature', 'Normal Vision', 'Myopia'],
            rows: [
              ['Distant vision', 'Usually clear', 'Blurry'],
              ['Near vision', 'Usually clear', 'Often clear'],
              ['Focusing of light', 'On the retina', 'In front of the retina'],
              ['Glasses', 'May not be needed', 'May be needed for clear distance vision'],
              [
                'Common signs',
                'No distance-blurring symptoms',
                'Squinting and blurry distance vision',
              ],
            ],
          },
        ],
      },
      {
        heading: 'How Is Myopia Diagnosed? Understanding the Eye Examination Process',
        blocks: [
          {
            type: 'paragraph',
            text: 'If you or your child experiences blurry distance vision, an eye examination can help identify whether myopia is present.',
          },
          { type: 'paragraph', text: 'A typical eye examination may involve the following steps:' },
          { type: 'subheading', text: 'Step 1: Discuss Vision Problems' },
          {
            type: 'paragraph',
            text: 'The eye specialist may ask about symptoms, family history and any difficulty seeing distant objects.',
          },
          { type: 'subheading', text: 'Step 2: Vision Clarity Test' },
          {
            type: 'paragraph',
            text: 'You may be asked to read letters or symbols from an eye chart to assess how clearly you can see.',
          },
          { type: 'subheading', text: 'Step 3: Refraction Test' },
          {
            type: 'paragraph',
            text: 'This test helps determine the correct lens power needed to improve your vision.',
          },
          { type: 'subheading', text: 'Step 4: Comprehensive Eye Test' },
          {
            type: 'paragraph',
            text: 'The specialist may examine the health of your eyes and check for other vision-related problems.',
          },
          { type: 'subheading', text: 'Step 5: Treatment Recommendations' },
          {
            type: 'paragraph',
            text: 'Based on the test results, the eye specialist may recommend glasses, contact lenses or suitable myopia-control options.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'What are the first signs of myopia?',
        a: 'The first signs of myopia commonly include blurry distance vision, squinting, headaches and difficulty seeing distant objects clearly.',
      },
      {
        q: 'Can myopia be cured permanently?',
        a: 'Myopia can be corrected using glasses, contact lenses or suitable refractive surgery. However, these methods do not necessarily eliminate the underlying tendency of the eye to develop myopia.',
      },
      {
        q: 'Does myopia get worse with age?',
        a: 'Myopia often progresses during childhood and adolescence. It commonly stabilises in early adulthood, although progression can continue in some people.',
      },
      {
        q: 'Can mobile phones cause myopia?',
        a: 'Extended near work and screen use may be associated with myopia development, particularly when combined with limited outdoor time. Screen use alone is not established as the only cause.',
      },
      {
        q: 'Can eye exercises cure myopia?',
        a: "No. Eye exercises cannot reverse the structural changes responsible for myopia or permanently reduce the eye's prescription.",
      },
      {
        q: 'Can children outgrow myopia?',
        a: 'Most children do not simply outgrow myopia. Their prescription may change as they grow, so regular eye examinations are important.',
      },
      {
        q: 'How can parents help prevent myopia in children?',
        a: 'Parents can encourage outdoor activities, healthy screen habits, appropriate reading distances and regular eye examinations. These habits may help reduce the risk of myopia or support its management.',
      },
      {
        q: 'What happens if myopia is left untreated?',
        a: 'Uncorrected myopia can make everyday activities difficult, including reading distant signs, driving and classroom learning. High myopia can also increase the risk of certain eye conditions, so regular eye examinations are important.',
      },
    ],
    conclusion: 'Myopia is a common vision condition, but recognising its early symptoms can make a meaningful difference in managing eye health. Blurry distance vision, frequent squinting and headaches should not be ignored, particularly in children. With regular eye examinations, appropriate vision correction and healthy daily habits, people with myopia can maintain clearer vision and manage its progression. If you or your child experiences blurry distance vision or other symptoms of myopia, consult RP Hospital specialists in Nizamabad for an eye examination and appropriate medical guidance.',
    resources: [
      {
        label: 'National Eye Institute guide to nearsightedness',
        href: 'https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/nearsightedness-myopia',
      },
    ],
  },
  {
    slug: 'chalazion-causes-symptoms-treatment',
    image: {
      src: '/blog-images/chalazion.webp',
      alt: 'An eye specialist examines a patient’s eyelid.',
      width: 960,
      height: 600,
    },
    title: 'What Is a Chalazion? Causes, Symptoms, Treatment and Removal of Eyelid Lumps',
    metaTitle: 'What Is a Chalazion? Causes, Symptoms, Treatment & Removal',
    description: 'What is a chalazion? Learn about its causes, symptoms, treatment and removal. Find out when an eyelid lump needs medical attention.',
    category: 'Ophthalmology',
    doctorId: 'doc-2',
    publishedAt: '2026-12-10',
    readMinutes: 8,
    intro: [
      'Have you ever noticed a small lump or swelling on your upper or lower eyelid? Sometimes, it may appear suddenly, while in other cases, it develops gradually over several days.',
      'One possible reason for this type of eyelid lump is a chalazion.',
      'A chalazion is a small lump that develops when an oil-producing gland in the eyelid becomes blocked. Although it is usually not painful, it can sometimes cause discomfort, swelling or blurred vision if it becomes large.',
      'Many people wonder whether a chalazion will disappear on its own, whether eye drops can treat it or whether surgery is necessary.',
      'Understanding the causes, symptoms and treatment options for a chalazion can help you recognise the condition early and know when to seek medical advice.',
    ],
    quickAnswer: 'A chalazion is a usually painless eyelid lump caused by a blocked oil gland. A clean, comfortably warm compress may help it drain. See an eye specialist if the lump grows, affects vision, persists or repeatedly returns in the same place.',
    sections: [
      {
        heading: 'What Is a Chalazion?',
        blocks: [
          {
            type: 'paragraph',
            text: 'A chalazion is a small, usually painless lump that develops on the eyelid due to blockage of an oil-producing gland. It can occur on the upper or lower eyelid. Some chalazia improve with warm compresses and proper eyelid care, while persistent or large lumps may require medical treatment from an eye specialist.',
          },
        ],
      },
      {
        heading: 'Understanding Chalazion: Causes, Symptoms and Treatment',
        blocks: [
          {
            type: 'table',
            headers: ['Category', 'Details'],
            rows: [
              ['Medical condition', 'Chalazion'],
              ['Common appearance', 'Small lump on the upper or lower eyelid'],
              ['Main cause', 'Blockage of an oil-producing eyelid gland'],
              ['Common symptoms', 'Eyelid swelling, lump and mild discomfort'],
              ['Pain', 'Usually painless, but may become tender'],
              ['Home care', 'Warm compresses and gentle eyelid hygiene'],
              ['Treatment', 'Depends on the size, duration and severity'],
              ['Medical consultation', 'Eye specialist or ophthalmologist'],
            ],
          },
        ],
      },
      {
        heading: 'What Causes a Chalazion?',
        blocks: [
          {
            type: 'paragraph',
            text: 'A chalazion develops when one of the small oil-producing glands (meibomian glands) in the eyelid becomes blocked. These glands release oil that helps prevent tears from evaporating too quickly and keeps the eye surface lubricated.',
          },
          {
            type: 'paragraph',
            text: 'When the oil cannot drain properly, it builds up inside the gland and causes a lump to develop.',
          },
          { type: 'paragraph', text: 'Some factors associated with chalazion include:' },
          {
            type: 'list',
            items: [
              'Blocked oil glands: Thickened oil or blockage can prevent normal drainage.',
              'Blepharitis: Inflammation along the eyelid edges can increase the risk of blocked glands.',
              'Previous chalazion: People who have experienced a chalazion before may develop another one.',
              'Certain skin conditions: Conditions such as rosacea may increase the likelihood of eyelid gland problems.',
              'Eyelid inflammation: Ongoing irritation or inflammation can contribute to gland blockage.',
            ],
          },
          {
            type: 'paragraph',
            text: 'A chalazion is not usually caused by an infection, although it can sometimes become inflamed.',
          },
        ],
      },
      {
        heading: 'What Are the Common Symptoms of Chalazion?',
        blocks: [
          {
            type: 'paragraph',
            text: 'The symptoms of chalazion can vary depending on the size and location of the lump.',
          },
          { type: 'paragraph', text: 'Common signs include:' },
          {
            type: 'list',
            items: [
              'A small lump on the upper or lower eyelid.',
              'Swelling around the affected eyelid.',
              'Mild tenderness or discomfort.',
              'Redness around the lump.',
              'A feeling of heaviness in the eyelid.',
              'Blurred vision if a large lump presses against the eye.',
            ],
          },
          {
            type: 'paragraph',
            text: 'In many cases, the lump develops slowly and may not cause pain.',
          },
          {
            type: 'paragraph',
            text: 'If the eyelid lump continues to grow, does not improve with home care or repeatedly develops in the same location, consult an eye specialist for a proper examination .',
          },
        ],
      },
      {
        heading: 'Chalazion Treatment: How Can It Be Managed?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Chalazion treatment depends on the size of the lump, how long it has been present and whether it is causing discomfort or affecting vision.',
          },
          { type: 'subheading', text: '1. Warm Compress' },
          {
            type: 'paragraph',
            text: 'Applying a clean, comfortably warm compress over the closed eyelid can help soften the blocked oil and encourage natural drainage.',
          },
          {
            type: 'paragraph',
            text: 'A warm compress can be applied for around 10–15 minutes, several times a day. Avoid using excessively hot water because it can burn the delicate eyelid skin.',
          },
          { type: 'subheading', text: '2. Proper Eyelid Hygiene' },
          {
            type: 'paragraph',
            text: 'Keeping the eyelids clean may help reduce irritation and support eyelid health.',
          },
          {
            type: 'paragraph',
            text: 'Gently clean the eyelid area using a clean cloth and avoid rubbing the affected eye.',
          },
          { type: 'subheading', text: '3. Medical Treatment' },
          {
            type: 'paragraph',
            text: 'If the chalazion does not improve, an eye specialist may recommend additional treatment after examining the eyelid.',
          },
          {
            type: 'paragraph',
            text: 'Treatment depends on the individual condition. Eye drops or ointments are not routinely required for every chalazion, particularly when there is no associated infection.',
          },
          {
            type: 'paragraph',
            text: 'If the lump does not improve or continues to cause discomfort, consulting an eye specialist is important. Patients in Nizamabad can explore the doctors at RP Hospital https://rphospitals.in/doctors and choose a suitable doctor for an eye examination and treatment guidance.',
          },
          { type: 'subheading', text: '4. Chalazion Removal' },
          {
            type: 'paragraph',
            text: 'If a chalazion becomes large, persistent or affects vision, an eye specialist may recommend a minor procedure called incision and curettage.',
          },
          {
            type: 'paragraph',
            text: 'During this procedure, the doctor makes a small incision, usually on the inner surface of the eyelid, and removes the blocked material. The procedure is generally performed under local anaesthesia.',
          },
          {
            type: 'paragraph',
            text: 'Your eye specialist will examine the condition and explain whether this procedure is necessary.',
          },
          {
            type: 'callout',
            tone: 'warning',
            text: 'Never try to squeeze, puncture or remove a chalazion yourself, as this can cause further irritation, injury or infection.',
          },
        ],
      },
      {
        heading: 'Example: When Should You See a Doctor for a Chalazion?',
        blocks: [
          { type: 'paragraph', text: 'Consider this example:' },
          {
            type: 'paragraph',
            text: 'A person notices a small, painless lump on the upper eyelid. Initially, they may ignore it because it does not affect their daily activities.',
          },
          {
            type: 'paragraph',
            text: 'After some time, the lump becomes larger and starts causing discomfort when blinking.',
          },
          {
            type: 'paragraph',
            text: 'Instead of trying to squeeze the lump or using random eye drops, the person visits an eye specialist. After examining the eyelid, the doctor identifies the cause and recommends suitable treatment.',
          },
          {
            type: 'paragraph',
            text: 'This is why an eye examination is important when an eyelid lump persists or changes.',
          },
        ],
      },
      {
        heading: 'Why Is Early Evaluation of an Eyelid Lump Important?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Getting an eyelid lump examined by an eye specialist can help identify the underlying condition and determine the appropriate treatment.',
          },
          {
            type: 'list',
            items: [
              'Understand the actual reason for eyelid swelling.',
              'Distinguish a chalazion from other eyelid conditions.',
              'Receive appropriate treatment based on the condition.',
              'Avoid unsafe home remedies and self-treatment.',
              'Identify recurring eyelid problems.',
              'Reduce the risk of prolonged discomfort or vision-related problems.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Not every chalazion requires surgery. An eye specialist can determine whether home care, medical management or a minor procedure is appropriate.',
          },
        ],
      },
      {
        heading: 'Chalazion vs Stye: What Is the Difference?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Many people confuse a chalazion with a stye because both can cause a bump on the eyelid. However, they are different conditions.',
          },
          {
            type: 'table',
            headers: ['Feature', 'Chalazion', 'Stye'],
            rows: [
              ['Main cause', 'Blocked oil gland', 'Usually a bacterial infection'],
              ['Appearance', 'Usually a firm lump', 'Often a red, swollen bump'],
              ['Pain', 'Usually painless', 'Usually painful or tender'],
              ['Location', 'Upper or lower eyelid', 'Often near the eyelash line'],
              ['Development', 'Usually develops gradually', 'Often develops more suddenly'],
              [
                'Treatment',
                'Warm compresses and sometimes medical procedures',
                'Warm compresses and sometimes medical treatment',
              ],
            ],
          },
        ],
      },
      {
        heading: 'How Is Chalazion Evaluated and Treated?',
        blocks: [
          {
            type: 'paragraph',
            text: 'If you visit an eye specialist for an eyelid lump, the evaluation generally involves the following steps:',
          },
          { type: 'subheading', text: 'Step 1: Discuss your symptoms' },
          {
            type: 'paragraph',
            text: 'The doctor may ask when the lump first appeared, whether it is painful and whether you have experienced similar problems before.',
          },
          { type: 'subheading', text: 'Step 2: Examine the eyelid' },
          {
            type: 'paragraph',
            text: 'The doctor examines the affected eyelid and checks the size, location and appearance of the lump.',
          },
          { type: 'subheading', text: 'Step 3: Identify the condition' },
          {
            type: 'paragraph',
            text: 'Based on the examination, the doctor determines whether the lump is a chalazion, stye or another eyelid condition.',
          },
          { type: 'subheading', text: 'Step 4: Recommend suitable treatment' },
          {
            type: 'paragraph',
            text: 'Depending on the findings, the doctor may suggest warm compresses, eyelid care, medical treatment or a minor removal procedure.',
          },
          { type: 'subheading', text: 'Step 5: Follow-up if required' },
          {
            type: 'paragraph',
            text: 'If the lump persists or returns, further examination may be recommended.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is a chalazion in the eye?',
        a: 'A chalazion is a small lump that develops on the eyelid when an oil-producing gland becomes blocked. It is usually painless but can sometimes cause swelling and discomfort.',
      },
      {
        q: 'What are the main causes of chalazion?',
        a: 'Chalazion usually develops due to blockage of an oil gland in the eyelid. Blepharitis, previous chalazia and certain skin conditions may also increase the risk.',
      },
      {
        q: 'Can a chalazion go away on its own?',
        a: 'Yes. Many chalazia improve naturally over time. Warm compresses and proper eyelid hygiene may help. However, persistent lumps should be examined by an eye specialist.',
      },
      {
        q: 'How long does a chalazion take to disappear?',
        a: 'The healing time varies from person to person. Many chalazia improve within a few weeks, while some may take longer to disappear completely. If the lump persists or becomes larger, consult an eye specialist.',
      },
      {
        q: 'Is chalazion painful?',
        a: 'A chalazion is generally painless. However, it may cause mild tenderness or discomfort, especially if there is associated inflammation.',
      },
      {
        q: 'Can I treat a chalazion at home?',
        a: 'Yes. Applying a clean, warm compress to the closed eyelid for 10–15 minutes, around 3–5 times a day, may help soften the blocked oil and encourage drainage. Avoid squeezing the lump or using unprescribed eye drops.',
      },
      {
        q: 'Does chalazion require surgery?',
        a: 'No. Most chalazia do not require surgery. A minor removal procedure may be recommended if the lump is large, persistent or causing problems.',
      },
      {
        q: 'Can chalazion affect eyesight?',
        a: 'A large chalazion may press against the eye and temporarily affect vision. If you notice blurred vision, consult an eye specialist.',
      },
      {
        q: 'What is the difference between chalazion and a stye?',
        a: 'A chalazion usually develops due to a blocked oil gland and is generally painless. A stye is usually an infection and often causes a painful, red bump.',
      },
      {
        q: 'When should I consult an eye specialist for chalazion?',
        a: 'Consult an eye specialist if the eyelid lump continues to grow, does not improve, repeatedly develops in the same location or causes discomfort. Seek prompt medical attention if you experience vision changes, significant pain or spreading redness and swelling.',
      },
    ],
    conclusion: 'A chalazion is a common eyelid condition that develops when an oil-producing gland becomes blocked. Although many cases improve with warm compresses and proper eyelid hygiene, some persistent or large lumps may require medical evaluation or a minor removal procedure. Recognising the symptoms and understanding the available treatment options can help you take appropriate steps to protect your eye health. If you experience persistent eyelid swelling, a growing lump or other eye-related discomfort, consult an eye specialist at RP Hospital in Nizamabad for an eye examination and appropriate treatment guidance.',
    resources: [
      {
        label: 'American Academy of Ophthalmology guidance on chalazion and stye treatment',
        href: 'https://www.aao.org/eye-health/diseases/chalazion-stye-treatment',
      },
    ],
  },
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
