import type { Lang } from './site';

type Text = Record<Lang, string>;
interface Result {
  what: Text;
  who?: Text;
  source: string;
}

const news = 'https://www.tennisnews.gr/';
const federation =
  'https://efoa.gr/ta-athlemata-mas/tenis/teleutaia-nea-tennis/';
const instagram = 'https://www.instagram.com/collective_tennis_school/p/';

const artemis = { el: 'Άρτεμις Ασλανισβίλι', en: 'Artemis Aslanisvili' };
const pair = {
  el: 'Άρτεμις Ασλανισβίλι και Θεοδώρα Κούσιου',
  en: 'Artemis Aslanisvili and Theodora Kousiou',
};

export const seasons: { year: string; results: Result[] }[] = [
  {
    year: '2026',
    results: [
      {
        what: {
          el: 'Πρωταθλήτρια Ελλάδας στο μονό, στο διπλό και στο μικτό',
          en: 'National champion in singles, women’s doubles and mixed doubles',
        },
        who: {
          el: 'Άρτεμις Ασλανισβίλι, το διπλό με τη Θεοδώρα Κούσιου',
          en: 'Artemis Aslanisvili, the women’s doubles with Theodora Kousiou',
        },
        source: `${federation}3336-panellenio-protathlema-andron-gynaikon-2026-protathletes-o-giannes-xylas-kai-e-artemis-aslanisbili`,
      },
      {
        what: {
          el: 'Πανελλήνιοι τίτλοι στο διπλό κοριτσιών έως 18 και στο διπλό αγοριών έως 16',
          en: 'National titles in under-18 girls’ doubles and under-16 boys’ doubles',
        },
        source: `${news}tournaments-greece/item/68087-panellinio-juniors-draws`,
      },
      {
        what: {
          el: 'Η γυναικεία ομάδα ανεβαίνει στην Α΄ Εθνική',
          en: 'The women’s team moves up to the top national division',
        },
        source: `${instagram}DhAcmh2kbwf/`,
      },
    ],
  },
  {
    year: '2025',
    results: [
      {
        what: {
          el: 'Πανελλήνιοι τίτλοι στο μονό και στο διπλό κοριτσιών έως 16, με δύο αθλήτριες του συλλόγου στον τελικό του μονού',
          en: 'National titles in under-16 girls’ singles and doubles, with two players of the club in the singles final',
        },
        source:
          'https://www.tennis24.gr/panellinio-junior-oi-nikites-stin-katigoria-u16/',
      },
      {
        what: {
          el: 'Πανελλήνιοι τίτλοι στο μονό αγοριών και στο μικτό έως 14',
          en: 'National titles in under-14 boys’ singles and mixed doubles',
        },
        source: `${news}tournaments-greece/item/64405-panelinio-prwtathlima-juniors-telika`,
      },
      {
        what: {
          el: 'Νίκη στο Junior Masters έως 14',
          en: 'Winner of the under-14 Junior Masters',
        },
        source: `${federation}3162-masters-2025-e-ph-o-a`,
      },
      {
        what: {
          el: 'Οι ομάδες ανδρών και γυναικών ανεβαίνουν αήττητες στη Β΄ Εθνική',
          en: 'The men’s and the women’s teams move up to the second national division, unbeaten',
        },
        source: `${instagram}DSXNbR-jJny/`,
      },
    ],
  },
  {
    year: '2024',
    results: [
      {
        what: {
          el: 'Πρωταθλήτριες Ελλάδας στο διπλό γυναικών',
          en: 'National champions in women’s doubles',
        },
        who: pair,
        source: `${news}tournaments-greece/item/60059-panellinio-07-06`,
      },
      {
        what: {
          el: 'Πρωταθλητές Ελλάδας στο μικτό διπλό',
          en: 'National champions in mixed doubles',
        },
        who: {
          el: 'Άρτεμις Ασλανισβίλι και Κωνσταντίνος Κατσαλής',
          en: 'Artemis Aslanisvili and Konstantinos Katsalis',
        },
        source: `${news}tournaments-greece/item/60059-panellinio-07-06`,
      },
      {
        what: {
          el: 'Πανελλήνιοι τίτλοι στο μονό και στο διπλό κοριτσιών έως 18',
          en: 'National titles in under-18 girls’ singles and doubles',
        },
        who: {
          el: 'Άρτεμις Ασλανισβίλι, το διπλό με τη Θεοδώρα Κούσιου',
          en: 'Artemis Aslanisvili, the doubles with Theodora Kousiou',
        },
        source: `${news}tournaments-greece/item/59443-panellinio-juniors-2024-5`,
      },
    ],
  },
];

export const honours: { title: Text; results: Result[] }[] = [
  {
    title: { el: 'Με την Ελλάδα', en: 'For Greece' },
    results: [
      {
        what: {
          el: 'Captain της Εθνικής κοριτσιών κάτω των 18 το 2024 και το 2026',
          en: 'Captain of the national under-18 girls in 2024 and 2026',
        },
        who: { el: 'Κωνσταντίνος Βουρούκος', en: 'Konstantinos Vouroukos' },
        source: `${federation}3377-anachorese-gia-to-maglie-tes-italias-e-ethnike-koritsion-u18`,
      },
      {
        what: {
          el: 'Στις οκτώ καλύτερες του Ευρωπαϊκού κάτω των 18, το 2023',
          en: 'Last eight of the European under-18 championships in 2023',
        },
        who: artemis,
        source:
          'https://www.coretennis.net/tennis-player/artemis-aslanisvili/140074/results.html',
      },
    ],
  },
  {
    title: { el: 'Στην Αμερική', en: 'In America' },
    results: [
      {
        what: {
          el: 'Clemson από το 2024, Vanderbilt από το 2026',
          en: 'Clemson from 2024, Vanderbilt from 2026',
        },
        who: artemis,
        source:
          'https://vucommodores.com/sports/wten/roster/player/artemis-aslanisvili',
      },
      {
        what: { el: 'Northern Illinois', en: 'Northern Illinois' },
        who: { el: 'Θεοδώρα Κούσιου', en: 'Theodora Kousiou' },
        source:
          'https://niuhuskies.com/sports/womens-tennis/roster/theodora-kousiou/18175',
      },
    ],
  },
  {
    title: {
      el: 'Επαγγελματίες που προπονούνται εδώ',
      en: 'Professionals who train here',
    },
    results: [
      {
        what: {
          el: 'Χρυσό στο διπλό και ασημένιο στο μονό, Μεσογειακοί Αγώνες 2026',
          en: 'Gold in doubles and silver in singles, Mediterranean Games 2026',
        },
        who: { el: 'Μάρθα Ματούλα', en: 'Martha Matoula' },
        source: `${federation}3396-deutero-metallio-gia-to-elleniko-tenis-sto-taranto-2026`,
      },
      {
        what: {
          el: 'Κύπελλο Ελλάδας 2026 και τελικός στο πανελλήνιο πρωτάθλημα',
          en: 'Greek Cup 2026 and finalist at the national championship',
        },
        who: { el: 'Γιάννης Κουντουράκης', en: 'Giannis Kountourakis' },
        source: `${news}ellada/men/item/67766-kountourakis-messis`,
      },
    ],
  },
];

// Artemis's national titles. An empty string is the open championship.
export const artemisTitles: { year: string; won: string[][] }[] = [
  { year: '2021', won: [['U16'], [], []] },
  { year: '2022', won: [['U16'], [], []] },
  { year: '2023', won: [['U18'], ['U18', ''], []] },
  { year: '2024', won: [['U18'], ['U18', ''], ['']] },
  { year: '2025', won: [[], [], []] },
  { year: '2026', won: [[''], [''], ['']] },
];
