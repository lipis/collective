import type { Lang } from './site';

type Text = Record<Lang, string>;

// What each person's drawing shows, see Thing.astro.
export type ThingName =
  | 'board'
  | 'racket'
  | 'medal'
  | 'basket'
  | 'capsule'
  | 'balls'
  | 'whistle'
  | 'rope'
  | 'shot'
  | 'cones'
  | 'can';

interface Person {
  name: Text;
  role: Text;
  flag?: 'es' | 'is';
  thing: ThingName;
  text: Text;
}

const coach = { el: 'Προπονητής', en: 'Coach' };
const founder = {
  el: 'Ιδρυτής και head coach',
  en: 'Founder and head coach',
};

export const people: Person[] = [
  {
    name: { el: 'Κωνσταντίνος Βουρούκος', en: 'Konstantinos Vouroukos' },
    role: founder,
    thing: 'board',
    text: {
      el: 'Ο Κωνσταντίνος προπονεί στη Θεσσαλονίκη από το 2008 και ξεκίνησε την Collective με τον Γιώργο Κάκαλο το 2014. Έχει ταξιδέψει με τους παίκτες του σε πάνω από 100 τουρνουά, και έξι από αυτούς έχουν παίξει στην Εθνική. Ήταν captain της Εθνικής κοριτσιών κάτω των 18 το 2024 και το 2026. Στα προκριματικά του Ευρωπαϊκού του 2024 η ομάδα του κέρδισε τη Μεγάλη Βρετανία και την Τουρκία, το νούμερο 2 και το νούμερο 3 του ταμπλό.',
      en: 'Konstantinos has been coaching in Thessaloniki since 2008 and started Collective with George Kakalos in 2014. He has travelled to more than 100 tournaments with his players, and six of them have played for Greece. He was captain of the national under-18 girls in 2024 and in 2026. In the 2024 qualifiers for the European championship his team beat Great Britain and Turkey, the second and third seeds.',
    },
  },
  {
    name: { el: 'Γιώργος Κάκαλος', en: 'George Kakalos' },
    role: founder,
    thing: 'racket',
    text: {
      el: 'Ο Γιώργος προπονεί στη Θεσσαλονίκη από το 2008 και ξεκίνησε την Collective με τον Κωνσταντίνο Βουρούκο το 2014. Έχει την ευθύνη για τους ενήλικες και για τα παιδιά κάτω των 10, αυτά που ξεκινούν με κόκκινο μπαλάκι και μικρή ρακέτα. Έχει προπονήσει εκατοντάδες παίκτες και φροντίζει να δουλεύουν όλα ρολόι κάθε μέρα. Είναι από το [Λιτόχωρο](litochoro), εκεί όπου γίνονται τα περισσότερα camps ενηλίκων.',
      en: 'George has been coaching in Thessaloniki since 2008 and started Collective with Konstantinos Vouroukos in 2014. He looks after the adults and the under 10s, the ones who start with a red ball and a small racket. He has trained hundreds of players, and he keeps the club running every day. He is from [Litochoro](litochoro), where most of the camps for adults take place.',
    },
  },
  {
    name: { el: 'Κωνσταντίνος Κατσαλής', en: 'Konstantinos Katsalis' },
    role: coach,
    flag: 'es',
    thing: 'medal',
    text: {
      el: 'Ο Κωνσταντίνος είναι στην Collective από το 2017. Ως junior ήταν ψηλά στην πανελλήνια κατάταξη, και τον Ιούνιο του 2024 έγινε πρωταθλητής Ελλάδας στο μικτό διπλό με την [Άρτεμη Ασλανισβίλι](artemis). Προπονεί όλες τις ηλικίες, από τα πιο μικρά παιδιά μέχρι ενήλικες, και στο μάθημά του διασκεδάζεις και μαθαίνεις. Είναι από το [Λιτόχωρο](litochoro).',
      en: 'Konstantinos has been at Collective since 2017. As a junior he was high in the national rankings, and in June 2024 he became national champion in mixed doubles with [Artemis Aslanisvili](artemis). He coaches every age, from the youngest children to adults, and in his sessions you have fun and you learn. He is from [Litochoro](litochoro).',
    },
  },
  {
    name: { el: 'Μπάμπης Καρανίκας', en: 'Babis Karanikas' },
    role: coach,
    flag: 'is',
    thing: 'basket',
    text: {
      el: 'Ο Μπάμπης προπονεί πάνω από 15 χρόνια. Ως junior ήταν ψηλά στην πανελλήνια κατάταξη, και μετά σπούδασε στα ΤΕΦΑΑ με ειδίκευση στο τένις. Δουλεύει με όλες τις ηλικίες, και πιο πολύ με όσους αγωνίζονται. Οι προπονήσεις του έχουν ρυθμό και ενέργεια, και χτίζουν την αυτοπεποίθησή σου όσο και το παιχνίδι σου.',
      en: 'Babis has been coaching for more than 15 years. As a junior he was high in the national rankings, and then he studied sports science with tennis as his subject. He works with every age, and most of all with the players who compete. His sessions are fast and full of energy, and they build your confidence as much as your game.',
    },
  },
  {
    name: { el: 'Χριστίνα Φαρμάκη', en: 'Christina Farmaki' },
    role: {
      el: 'Γυμνάστρια, ιδρύτρια του Sweat Box',
      en: 'Fitness coach, founder of the Sweat Box',
    },
    thing: 'capsule',
    text: {
      el: 'Η Χριστίνα ίδρυσε το Sweat Box, το γυμναστήριο της ακαδημίας, και το τρέχει. Έπαιζε και η ίδια σε τουρνουά τένις μέχρι τα 14. Είναι στην Collective από το 2018, τη χρονιά που πήρε το πτυχίο της Φαρμακευτικής, και έχει μεταπτυχιακό στην άσκηση για πρόληψη και αποκατάσταση από το Αριστοτέλειο. Με λίγα λόγια, μια φαρμακοποιός που δουλεύει με άλλο φάρμακο: την άσκηση.',
      en: 'Christina founded the Sweat Box, the academy’s own gym, and she runs it. She played tennis tournaments herself until she was 14. She has been at Collective since 2018, the year she got her degree in pharmacy, and she has a master’s in exercise for prevention and recovery from the Aristotle University. In short, a pharmacist who works with a different medicine: exercise.',
    },
  },
  {
    name: { el: 'Μάριος Αλεβιζόπουλος', en: 'Marios Alevizopoulos' },
    role: coach,
    thing: 'balls',
    text: {
      el: 'Ο Μάριος ήρθε το 2015, όταν η ακαδημία ήταν ενός έτους. Σπούδασε στα ΤΕΦΑΑ με ειδίκευση στο τένις. Προπονεί παιδιά που μόλις ξεκινούν και ενήλικες που παίζουν χρόνια, και αλλάζει τον τρόπο του για τον καθένα. Οι παίκτες του μιλούν για την υπομονή και την ηρεμία του.',
      en: 'Marios joined in 2015, when the academy was one year old. He studied sports science with tennis as his subject. He coaches children who are just starting and adults who have played for years, and he changes his way of coaching for each of them. His players talk about how patient and calm he is.',
    },
  },
  {
    name: { el: 'Αλέξανδρος Κρυστάλλης', en: 'Alexandros Krystallis' },
    role: coach,
    thing: 'whistle',
    text: {
      el: 'Ο Αλέξανδρος ήρθε το καλοκαίρι του 2025, με σχεδόν 20 χρόνια προπονητικής πίσω του. Όταν τον καλωσόρισε, ο σύλλογος έγραψε για την αφοσίωσή του, για την αγάπη του για το τένις και για τον άνθρωπο που είναι, μέσα κι έξω από το γήπεδο.',
      en: 'Alexandros joined in the summer of 2025 with almost 20 years of coaching behind him. When the club welcomed him, it wrote about his dedication, his love for tennis and the person he is, on the court and off it.',
    },
  },
  {
    name: { el: 'Γιώργος Πετρακόπουλος', en: 'George Petrakopoulos' },
    role: { el: 'Γυμναστής', en: 'Fitness coach' },
    thing: 'rope',
    text: {
      el: 'Ο Γιώργος έχει αναλάβει τη φυσική κατάσταση των juniors: γερό κορμό, ευλυγισία, γρήγορα πόδια και λιγότερους τραυματισμούς. Τα προγράμματά του φτιάχνονται για τον κάθε αθλητή και χτίζουν κάτι που κρατάει χρόνια.',
      en: 'George looks after the fitness of the juniors: a strong core, flexibility, quick feet and fewer injuries. His programmes are made for each player and build something that lasts for years.',
    },
  },
  {
    name: { el: 'Αντώνης', en: 'Antonis' },
    role: coach,
    thing: 'shot',
    text: {
      el: 'Ως junior ο Αντώνης ξεχώρισε στα πανελλήνια πρωταθλήματα. Τώρα είναι προπονητής και sparring partner, και η ενέργειά του δίνει ζωή σε όλη την ομάδα.',
      en: 'As a junior Antonis stood out at the national championships. Now he is a coach and a sparring partner, and his energy lifts the whole team.',
    },
  },
  {
    name: { el: 'Αποστόλης', en: 'Apostolis' },
    role: coach,
    thing: 'cones',
    text: {
      el: 'Ο Αποστόλης ήταν στις πρώτες θέσεις της πανελλήνιας κατάταξης ως junior. Προπονεί με μέθοδο, έχει χρόνο για τον καθένα, και όταν κάποιος χρειάζεται δυνατό αντίπαλο στην προπόνηση, μπαίνει κι ο ίδιος.',
      en: 'Apostolis was among the top juniors in the national rankings. He coaches with method, has time for each player, and steps in himself when someone needs a strong partner to hit with.',
    },
  },
  {
    name: { el: 'Γιώργος', en: 'George' },
    role: coach,
    thing: 'can',
    text: {
      el: 'Ο Γιώργος αγωνίστηκε ως junior σε υψηλό εθνικό επίπεδο. Τώρα είναι ο sparring partner των juniors που αγωνίζονται, οπότε ξέρει τι περνάνε.',
      en: 'George competed at a high national level as a junior. Now he is the sparring partner of the juniors who compete, so he knows what they are going through.',
    },
  },
];
