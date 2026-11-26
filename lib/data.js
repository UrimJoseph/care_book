// Static data shared across components

export const ST = {
  "AL": "Alabama",
  "AK": "Alaska",
  "AZ": "Arizona",
  "AR": "Arkansas",
  "CA": "California",
  "CO": "Colorado",
  "CT": "Connecticut",
  "DE": "Delaware",
  "DC": "District of Columbia",
  "FL": "Florida",
  "GA": "Georgia",
  "HI": "Hawaii",
  "ID": "Idaho",
  "IL": "Illinois",
  "IN": "Indiana",
  "IA": "Iowa",
  "KS": "Kansas",
  "KY": "Kentucky",
  "LA": "Louisiana",
  "ME": "Maine",
  "MD": "Maryland",
  "MA": "Massachusetts",
  "MI": "Michigan",
  "MN": "Minnesota",
  "MS": "Mississippi",
  "MO": "Missouri",
  "MT": "Montana",
  "NE": "Nebraska",
  "NV": "Nevada",
  "NH": "New Hampshire",
  "NJ": "New Jersey",
  "NM": "New Mexico",
  "NY": "New York",
  "NC": "North Carolina",
  "ND": "North Dakota",
  "OH": "Ohio",
  "OK": "Oklahoma",
  "OR": "Oregon",
  "PA": "Pennsylvania",
  "RI": "Rhode Island",
  "SC": "South Carolina",
  "SD": "South Dakota",
  "TN": "Tennessee",
  "TX": "Texas",
  "UT": "Utah",
  "VT": "Vermont",
  "VA": "Virginia",
  "WA": "Washington",
  "WV": "West Virginia",
  "WI": "Wisconsin",
  "WY": "Wyoming"
};

export const STATES = Object.keys(ST);

// specialty name -> [short description, icon name]
export const SPECS = {
  "Family Medicine": [
    "Everyday care for all ages",
    "stethoscope"
  ],
  "Internal Medicine": [
    "Adult health and chronic conditions",
    "lungs"
  ],
  "Pediatrics": [
    "Care for babies, children and teens",
    "baby"
  ],
  "Cardiology": [
    "Heart and blood vessel health",
    "heart"
  ],
  "Dermatology": [
    "Skin, hair and nails",
    "layers"
  ],
  "Obstetrics & Gynecology": [
    "Pregnancy and women’s health",
    "female"
  ],
  "Orthopaedic Surgery": [
    "Bones, joints and muscles",
    "bone"
  ],
  "Psychiatry": [
    "Mental health care",
    "chat"
  ],
  "Neurology": [
    "Brain and nervous system",
    "brain"
  ],
  "Ophthalmology": [
    "Eye health and vision",
    "eye"
  ],
  "Dentist": [
    "Teeth and oral health",
    "tooth"
  ]
};

// Words used to find a matching photo for each specialty (MyHealthfinder topics)
export const SPKW = {
  'Family Medicine': ['health screening', 'checkup', 'doctor'],
  'Internal Medicine': ['blood pressure', 'diabetes', 'cholesterol'],
  'Pediatrics': ['child', 'children', 'baby'],
  'Cardiology': ['heart health', 'heart disease'],
  'Dermatology': ['skin cancer', 'sun protection', 'skin'],
  'Obstetrics & Gynecology': ['pregnancy', 'prenatal', 'women'],
  'Orthopaedic Surgery': ['bone', 'osteoporosis', 'arthritis', 'physical activity'],
  'Psychiatry': ['mental health', 'depression', 'anxiety'],
  'Neurology': ['stroke', 'brain', 'dementia'],
  'Ophthalmology': ['eye', 'vision', 'eye exam'],
  'Dentist': ['dental', 'oral health', 'teeth'],
};

// Photo search words for the four tiles in the home hero
export const HERO_KW = [
  ['health screening', 'checkup', 'doctor'],
  ['heart health', 'heart disease'],
  ['child', 'children', 'baby'],
  ['physical activity', 'exercise', 'nutrition'],
];
export const HERO_ICONS = ['stethoscope', 'heart', 'baby', 'dumbbell'];

// specialty name -> search stem for the NPI registry
export const STEM = {
  'Family Medicine': 'family', 'Internal Medicine': 'internal', 'Pediatrics': 'pediatr',
  'Cardiology': 'cardio', 'Dermatology': 'dermat', 'Obstetrics & Gynecology': 'gyn',
  'Orthopaedic Surgery': 'orthop', 'Psychiatry': 'psych', 'Neurology': 'neuro',
  'Ophthalmology': 'ophthal', 'Dentist': 'dent',
};

export const FEAT = ['Family Medicine', 'Pediatrics', 'Cardiology', 'Dermatology'];

export const TOPICS = ['sleep', 'stress', 'nutrition', 'exercise', 'vaccines', 'heart health', 'mental health', 'diabetes'];
export const TE = {
  'sleep': ['moon', 'Rest well, live well'],
  'stress': ['leaf', 'Calm your mind and body'],
  'nutrition': ['apple', 'Eat well, feel well'],
  'exercise': ['dumbbell', 'Move more, every day'],
  'vaccines': ['syringe', 'Stay protected'],
  'heart health': ['heart', 'Look after your heart'],
  'mental health': ['smile', 'Take care of your mind'],
  'diabetes': ['drop', 'Understand and manage blood sugar'],
};

export const TOUR_VER = '2';
export const CONTACT_EMAIL = 'hello@carebook.example'; // TODO: replace with your real address
