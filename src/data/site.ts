export type Lang = 'el' | 'en';

export const pages = [
  'home',
  'team',
  'artemis',
  'litochoro',
  'titles',
] as const;
export type PageName = (typeof pages)[number];

export function link(lang: Lang, page: PageName) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return `${base}${lang === 'en' ? 'en/' : ''}${page === 'home' ? '' : `${page}/`}`;
}

// Turns [text](page) into a link to one of our own pages.
export function rich(lang: Lang, text: string) {
  return text.replace(
    /\[(.+?)\]\((\w+)\)/g,
    (_, label, page) => `<a href="${link(lang, page)}">${label}</a>`,
  );
}

// Set to true once the club approves the site.
export const indexable = false;

const services = 'https://www.collective-tennis.gr/services/';

export const club = {
  name: 'Collective Tennis School',
  site: 'https://www.collective-tennis.gr',
  phone: '6938 040 400',
  tel: '+306938040400',
  email: 'info@collective-tennis.gr',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=40.563573,22.9877257',
  instagram: 'https://www.instagram.com/collective_tennis_school/',
  facebook: 'https://www.facebook.com/collectivetennis',
  reviews: 'https://www.facebook.com/collectivetennis/reviews',
  programs: {
    kids: `${services}paidika-efhbika-tmimata/`,
    pre: `${services}προαγωνιστικά-τμήματα/`,
    compete: `${services}αγωνιστικά-τμήματα/`,
    adults: `${services}τμήματα-ενηλίκων/`,
    solo: `${services}atomiki-proponisi/`,
    sweat: `${services}sweat-box/`,
  },
};

export type Program = keyof typeof club.programs;

// The club's own age groups. The size of each court and the speed of each ball
// are in global.css, next to the drawing.
export const ages: { id: string; years: string; programs: Program[] }[] = [
  { id: 'red', years: '4–7', programs: ['kids'] },
  { id: 'orange', years: '8–9', programs: ['kids'] },
  { id: 'green', years: '10', programs: ['kids', 'pre'] },
  { id: 'teen', years: '11–17', programs: ['kids', 'compete'] },
  { id: 'adult', years: '18+', programs: ['adults'] },
];

const el = {
  title: 'Collective Tennis School | Τένις στη Θεσσαλονίκη',
  description:
    'Μαθήματα τένις για παιδιά, εφήβους και ενήλικες στην Πυλαία Θεσσαλονίκης. Η ομάδα, οι τίτλοι και τα camps της Collective Tennis School.',
  descriptions: {
    team: 'Οι ιδρυτές, οι προπονητές και οι γυμναστές της Collective Tennis School στη Θεσσαλονίκη.',
    artemis:
      'Η Άρτεμις Ασλανισβίλι κέρδισε το 2026 μονό, διπλό και μικτό στο ίδιο πανελλήνιο πρωτάθλημα. Η διαδρομή της από την Collective μέχρι το Vanderbilt.',
    litochoro:
      'Τα καλοκαιρινά camps της Collective στο Λιτόχωρο, κάτω από τον Όλυμπο.',
    titles:
      'Πανελλήνιοι τίτλοι, εθνικές ομάδες και υποτροφίες των αθλητών της Collective Tennis School.',
  },
  skip: 'Μετάβαση στο περιεχόμενο',
  menu: 'Σελίδες',
  nav: {
    team: 'Ομάδα',
    artemis: 'Άρτεμις',
    litochoro: 'Λιτόχωρο',
    titles: 'Τίτλοι',
  },
  headline: 'Τένις από τα 4 και για πάντα',
  lead: 'Μαθήματα για παιδιά, εφήβους και ενήλικες κάθε επιπέδου, σε πέντε γήπεδα στην Πυλαία Θεσσαλονίκης.',
  call: 'Πάρε τηλέφωνο',
  visit: 'Πέρνα από κοντά',
  street: 'Χάλκης\u00a024',
  town: 'Πυλαία',
  who: 'Ποιος θα παίξει;',
  pick: 'Διάλεξε ηλικία',
  courtLabel: 'Το γήπεδο μεγαλώνει μαζί με τον παίκτη',
  balls: {
    red: 'Κόκκινο μπαλάκι, μεγαλύτερο από το κανονικό και περίπου 75% πιο αργό. Το γήπεδο έχει μήκος 11 με 12 μέτρα, το μισό από το κανονικό.',
    orange:
      'Πορτοκαλί μπαλάκι, περίπου 50% πιο αργό από το κανονικό. Το γήπεδο μεγαλώνει στα 18 μέτρα.',
    green:
      'Πράσινο μπαλάκι, περίπου 25% πιο αργό από το κανονικό, σε γήπεδο κανονικών διαστάσεων.',
    teen: 'Κίτρινο μπαλάκι και κανονικό γήπεδο, όπως στους αγώνες.',
    adult:
      'Κανονικό γήπεδο. Οι αρχάριοι ξεκινούν με πιο αργό μπαλάκι και παίζουν από την πρώτη μέρα.',
  },
  programs: {
    kids: [
      'Παιδικά και εφηβικά τμήματα',
      '2 ή 3 φορές την εβδομάδα από μία ώρα, έως 6 μαζί',
    ],
    pre: [
      'Προαγωνιστικά τμήματα',
      '5 φορές την εβδομάδα από 90 λεπτά, 3 ή 4 μαζί',
    ],
    compete: [
      'Αγωνιστικά τμήματα',
      '6 φορές την εβδομάδα από δύο ώρες, 3 ή 4 μαζί',
    ],
    adults: [
      'Τμήματα ενηλίκων',
      '2 ή 3 φορές την εβδομάδα από μία ώρα, 3 ή 4 μαζί',
    ],
    solo: ['Ατομική προπόνηση', 'Για ένα ή δύο άτομα, 60 λεπτά'],
    sweat: ['Sweat Box', 'Το γυμναστήριο της ακαδημίας'],
  },
  story: 'Η ιστορία τους',
  moments: [
    [
      '2014',
      'Ο Κωνσταντίνος Βουρούκος και ο Γιώργος Κάκαλος ξεκινούν την Collective. Τα πρώτα οκτώ χρόνια η ακαδημία μεγαλώνει στα γήπεδα του Γιώτη Τριανταφυλλίδη.',
    ],
    [
      '2015',
      'Το πρώτο καλοκαιρινό camp για παιδιά, πέντε μέρες στο Πευκοχώρι. Έναν χρόνο μετά ξεκινάει και το camp ενηλίκων.',
    ],
    [
      '2022',
      'Δικές τους εγκαταστάσεις στην Πυλαία: πέντε γήπεδα, ένα μικρότερο για παιδιά, γυμναστήριο και καφέ. Την ίδια χρονιά ιδρύεται ο Α.Σ. Αστέρας Θεσσαλονίκης.',
    ],
    [
      '2025',
      '130 παιδιά παίζουν στα γήπεδά τους στο πρωτάθλημα Red και Orange της Β΄ Ένωσης.',
    ],
    [
      '2026',
      'Η γυναικεία ομάδα ανεβαίνει στην Α΄ Εθνική, έναν χρόνο αφότου ανέβηκε στη Β΄.',
    ],
  ],
  extras: [
    [
      'Camps',
      'Κάθε καλοκαίρι, για παιδιά και για ενήλικες. Τα περισσότερα camps ενηλίκων έχουν γίνει στο [Λιτόχωρο](litochoro).',
    ],
    [
      'Running team',
      'Μια ομάδα από το γήπεδο και το γυμναστήριο, για τους αγώνες 5 και 10 χιλιομέτρων της πόλης.',
    ],
    [
      'Ασφάλεια',
      'Το προσωπικό έχει εκπαιδευτεί στις πρώτες βοήθειες, και στα γήπεδα υπάρχει απινιδωτής.',
    ],
  ],
  reviews: '35 κριτικές στο Facebook, και οι 35 το συστήνουν',
  explore: 'Γνώρισέ τους',
  cards: {
    team: 'Έντεκα άνθρωποι στο γήπεδο και στο γυμναστήριο',
    artemis: 'Μονό, διπλό και μικτό στο ίδιο πρωτάθλημα',
    litochoro: 'Τα camps κάτω από τον Όλυμπο',
    titles: 'Πρωταθλήματα, εθνικές ομάδες, υποτροφίες',
  },
  teamTitle: 'Η ομάδα',
  teamLead: 'Δύο ιδρυτές, επτά προπονητές και δύο γυμναστές.',
  flags: { es: 'Σημαία της Ισπανίας', is: 'Σημαία της Ισλανδίας' },
  artemis: {
    name: 'Άρτεμις Ασλανισβίλι',
    lead: 'Μονό, διπλό και μικτό. Στο ίδιο πρωτάθλημα.',
    numbers: [
      ['3', 'πανελλήνιοι τίτλοι στο πρωτάθλημα του Ιουνίου 2026'],
      ['18–0', 'στα μονά με την ομάδα του Clemson, στη δεύτερη σεζόν της'],
      ['4', 'συνεχόμενα χρόνια πρωταθλήτρια Ελλάδας στα juniors'],
    ],
    text: [
      'Το 2021 η Άρτεμις κέρδισε τέσσερα τουρνουά Tennis Europe κάτω των 16 στη σειρά. Το φθινόπωρο βρέθηκε στο Μόντε Κάρλο, στο Junior Masters με τις οκτώ καλύτερες της σεζόν, με τον προπονητή της [Κωνσταντίνο Βουρούκο](team) δίπλα της, και βγήκε πέμπτη. Το 2023 έφτασε στις οκτώ καλύτερες του Ευρωπαϊκού πρωταθλήματος κάτω των 18.',
      'Τον Ιούνιο του 2024 πήρε το πανελλήνιο στο μικτό διπλό με τον [Κωνσταντίνο Κατσαλή](team), προπονητή του συλλόγου, και έφυγε για την Αμερική. Σε δύο σεζόν στο Clemson κέρδισε 58 αγώνες. Από το 2026 παίζει στο Vanderbilt.',
      'Τον Ιούνιο του 2026 γύρισε για το πανελλήνιο πρωτάθλημα και κέρδισε και τους τρεις τίτλους. Ο τελικός του μικτού κρίθηκε με 12-10 στο τελευταίο tie-break.',
    ],
    titles: 'Δώδεκα πανελλήνιοι τίτλοι',
    events: ['Μονό', 'Διπλό', 'Μικτό'],
    year: 'Χρονιά',
    open: 'Ανδρών-Γυναικών',
    key: 'U16 και U18 είναι τα πρωταθλήματα juniors. Τα υπόλοιπα είναι το Πανελλήνιο Ανδρών-Γυναικών. Μετράνε όσοι τίτλοι βρέθηκαν σε δημοσιευμένα αποτελέσματα.',
    follow: 'Η Άρτεμις στο Instagram',
    photo:
      'Selfie σε γήπεδο τένις κάτω από συννεφιασμένο ουρανό: Lipis, Κωνσταντίνος Κατσαλής και Άρτεμις Ασλανισβίλι',
    caption: 'Lipis, Κωνσταντίνος, Άρτεμις\nΙούλιος 2024',
  },
  litochoro: {
    title: 'Λιτόχωρο',
    lead: 'Εδώ γίνονται τα camps, κάτω από τον Όλυμπο.',
    text: [
      'Το Λιτόχωρο είναι στους πρόποδες του Ολύμπου. Από εκεί είναι ο [Γιώργος Κάκαλος](team) και ο [Κωνσταντίνος Κατσαλής](team), και εκεί έχει κάνει ο σύλλογος τα περισσότερα camps ενηλίκων.',
      'Τα τέσσερα γήπεδα του Litochoro Tennis Club είναι μέσα στα δέντρα, με θέα το βουνό. Παίζεις, περπατάς στον Όλυμπο και ξαναπαίζεις. Το 2026 το camp άνοιξε για οικογένειες, φίλους και κατοικίδια, και δεν χρειάζεται να είσαι αθλητής.',
    ],
    dayTitle: 'Μια μέρα στο camp',
    day: [
      'Πρωινό τένις στο Litochoro Tennis Club',
      'Περπάτημα από το μοναστήρι του Αγίου Διονυσίου μέχρι το Άγιο Σπήλαιο και πίσω',
      'Φαγητό στην ταβέρνα στα Πριόνια',
    ],
    campsTitle: 'Τα camps ενηλίκων',
    camps: [
      ['2016–2017', 'Λεπτοκαρυά, με μια βόλτα στον Όλυμπο'],
      ['2018–2022', 'Λιτόχωρο'],
      ['2023', 'Βόλος'],
      ['2024', 'Στα γήπεδά τους, στην Πυλαία'],
      ['2026', 'Λιτόχωρο, ανοιχτό σε όλη την οικογένεια'],
    ],
    climbTitle: 'Η πρώτη ανάβαση',
    climb:
      'Στις 2 Αυγούστου 1913 ο Χρήστος Κάκαλος, κυνηγός από το Λιτόχωρο, οδήγησε δύο Ελβετούς ταξιδιώτες στον Μύτικα, την ψηλότερη κορυφή του Ολύμπου. Ήταν η πρώτη καταγεγραμμένη ανάβαση. Πήγαινε πρώτος στο σκοινί, ξυπόλητος. Έγινε ο πρώτος επίσημος οδηγός του βουνού, και ένα καταφύγιο εκεί πάνω έχει το όνομά του.',
    drawing:
      'Σχέδιο του Ολύμπου με το Λιτόχωρο στους πρόποδες και γυμνές πατημασιές μέχρι τον Μύτικα',
  },
  titlesPage: {
    title: 'Οι τίτλοι',
    lead: 'Στα επίσημα αποτελέσματα ο σύλλογος εμφανίζεται ως Α.Σ. Αστέρας Θεσσαλονίκης.',
    note: 'Οι αθλητές κάτω των 18 δεν αναφέρονται με το όνομά τους.',
  },
  footer: {
    about: 'Ακαδημία τένις στην Πυλαία Θεσσαλονίκης',
    contact: 'Επικοινωνία',
    follow: 'Ακολούθησέ τους',
    official: 'Ανεπίσημη σελίδα. Η επίσημη είναι το',
    made: 'Φτιαγμένο με',
    by: 'από',
  },
};

const en: typeof el = {
  title: 'Collective Tennis School | Tennis in Thessaloniki',
  description:
    'Tennis lessons for children, teens and adults in Pylaia, Thessaloniki. The team, the titles and the camps of Collective Tennis School.',
  descriptions: {
    team: 'The founders, the coaches and the fitness coaches of Collective Tennis School in Thessaloniki.',
    artemis:
      'In 2026 Artemis Aslanisvili won singles, doubles and mixed doubles at the same Greek national championship. Her path from Collective to Vanderbilt.',
    litochoro:
      'The summer camps of Collective in Litochoro, at the foot of Mount Olympus.',
    titles:
      'National titles, national teams and university scholarships of the athletes of Collective Tennis School.',
  },
  skip: 'Skip to content',
  menu: 'Pages',
  nav: {
    team: 'Team',
    artemis: 'Artemis',
    litochoro: 'Litochoro',
    titles: 'Titles',
  },
  headline: 'Tennis from age 4, and for life',
  lead: 'Lessons for children, teens and adults of every level, on five courts in Pylaia, Thessaloniki.',
  call: 'Call them',
  visit: 'Drop by',
  street: 'Chalkis\u00a024',
  town: 'Pylaia',
  who: 'Who’s going to play?',
  pick: 'Pick an age',
  courtLabel: 'The court grows with the player',
  balls: {
    red: 'A red ball, bigger than a normal one and about 75% slower. The court is 11 to 12 metres long, half the length of a full one.',
    orange:
      'An orange ball, about 50% slower than a normal one. The court grows to 18 metres.',
    green:
      'A green ball, about 25% slower than a normal one, on a full-size court.',
    teen: 'A yellow ball and a full-size court, as in tournaments.',
    adult:
      'A full-size court. Beginners start with a slower ball and play from the first day.',
  },
  programs: {
    kids: [
      'Children and teens',
      '2 or 3 times a week for an hour, up to 6 in a group',
    ],
    pre: [
      'Pre-competitive',
      '5 times a week for 90 minutes, 3 or 4 in a group',
    ],
    compete: ['Competitive', '6 times a week for two hours, 3 or 4 in a group'],
    adults: ['Adults', '2 or 3 times a week for an hour, 3 or 4 in a group'],
    solo: ['Individual', 'For one or two people, 60 minutes'],
    sweat: ['Sweat Box', 'The academy’s own gym'],
  },
  story: 'Their story',
  moments: [
    [
      '2014',
      'Konstantinos Vouroukos and George Kakalos start Collective. For its first eight years the academy grows up on the courts of Giotis Triantafyllidis.',
    ],
    [
      '2015',
      'The first summer camp for children, five days in Pefkochori. A year later the camp for adults begins too.',
    ],
    [
      '2022',
      'A place of their own in Pylaia: five courts, a smaller one for children, a gym and a café. The athletic club Asteras Thessalonikis is founded the same year.',
    ],
    [
      '2025',
      '130 children play on their courts in the regional Red and Orange championship.',
    ],
    [
      '2026',
      'The women’s team moves up to the top national division, a year after moving up to the second.',
    ],
  ],
  extras: [
    [
      'Camps',
      'Every summer, for children and for adults. Most of the adult camps have been in [Litochoro](litochoro).',
    ],
    [
      'Running team',
      'A team from the courts and the gym, for the city’s 5 and 10 km races.',
    ],
    [
      'Safety',
      'The staff is trained in first aid, and there is a defibrillator at the courts.',
    ],
  ],
  reviews: '35 reviews on Facebook, and all 35 recommend it',
  explore: 'Get to know them',
  cards: {
    team: 'Eleven people, on the court and in the gym',
    artemis: 'Singles, doubles and mixed at the same championship',
    litochoro: 'The camps at the foot of Mount Olympus',
    titles: 'Championships, national teams, scholarships',
  },
  teamTitle: 'The team',
  teamLead: 'Two founders, seven coaches and two fitness coaches.',
  flags: { es: 'Flag of Spain', is: 'Flag of Iceland' },
  artemis: {
    name: 'Artemis Aslanisvili',
    lead: 'Singles, doubles and mixed. At the same championship.',
    numbers: [
      ['3', 'national titles at the championship of June 2026'],
      ['18–0', 'in singles for the Clemson team, in her second season'],
      ['4', 'years in a row as national junior champion'],
    ],
    text: [
      'In 2021 Artemis won four Tennis Europe under-16 tournaments in a row. That autumn she was in Monte Carlo, at the Junior Masters with the eight best players of the season, her coach [Konstantinos Vouroukos](team) beside her, and she finished fifth. In 2023 she reached the last eight of the European under-18 championships.',
      'In June 2024 she won the national mixed doubles with [Konstantinos Katsalis](team), a coach at the club, and left for America. In two seasons at Clemson she won 58 matches. Since 2026 she has played for Vanderbilt.',
      'In June 2026 she came back for the national championships and won all three titles. The mixed final came down to 12-10 in the last tie-break.',
    ],
    titles: 'Twelve national titles',
    events: ['Singles', 'Doubles', 'Mixed'],
    year: 'Year',
    open: 'Open',
    key: 'U16 and U18 are the junior championships. The rest are from the open national championship. These are the titles found in published results.',
    follow: 'Artemis on Instagram',
    photo:
      'A selfie on a tennis court under a cloudy sky: Lipis, Konstantinos Katsalis and Artemis Aslanisvili',
    caption: 'Lipis, Konstantinos, Artemis\nJuly 2024',
  },
  litochoro: {
    title: 'Litochoro',
    lead: 'Where the camps happen, at the foot of Mount Olympus.',
    text: [
      'Litochoro is the town at the foot of Mount Olympus. [George Kakalos](team) and [Konstantinos Katsalis](team) are from there, and it’s where the club has held most of its camps for adults.',
      'The four courts of the Litochoro Tennis Club are in the trees, with a view of the mountain. You play, you walk on Olympus, and you play again. In 2026 the camp opened to families, friends and pets, and you don’t have to be an athlete.',
    ],
    dayTitle: 'A day at the camp',
    day: [
      'Morning tennis at the Litochoro Tennis Club',
      'A walk from the monastery of Saint Dionysios to the Holy Cave and back',
      'Lunch at the taverna at Prionia',
    ],
    campsTitle: 'The camps for adults',
    camps: [
      ['2016–2017', 'Leptokarya, with a walk on Olympus'],
      ['2018–2022', 'Litochoro'],
      ['2023', 'Volos'],
      ['2024', 'On their own courts in Pylaia'],
      ['2026', 'Litochoro, open to the whole family'],
    ],
    climbTitle: 'The first climb',
    climb:
      'On 2 August 1913, Christos Kakalos, a hunter from Litochoro, led two Swiss travellers to the top of Mytikas, the highest peak of Olympus. It was the first recorded climb. He went first on the rope, barefoot. He became the mountain’s first official guide, and a refuge up there has his name.',
    drawing:
      'A drawing of Mount Olympus with Litochoro at its foot and bare footprints up to Mytikas',
  },
  titlesPage: {
    title: 'The titles',
    lead: 'In official results the club appears as A.S. Asteras Thessalonikis.',
    note: 'Athletes under 18 are not named.',
  },
  footer: {
    about: 'Tennis academy in Pylaia, Thessaloniki',
    contact: 'Contact',
    follow: 'Follow them',
    official: 'Unofficial page. The club’s own site is',
    made: 'Made with',
    by: 'by',
  },
};

export const copy = { el, en };
