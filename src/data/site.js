// All site copy, in English and Greek. Source: the old site's database (see archive/AUDIT.md).
// English is copy-edited for grammar only; Greek keeps the original wording with typos fixed.

export const company = {
  en: 'N.K.S. Vassiliades Ltd',
  el: 'Ν.Κ.Σ Βασιλειάδη Λτδ',
  email: 'info@nksvasiliades.com',
  phones: [
    { label: { en: 'Office', el: 'Γραφείο' }, display: '+357 25 575025', tel: '+35725575025' },
    { label: { en: 'Office', el: 'Γραφείο' }, display: '+357 25 575231', tel: '+35725575231' },
    { label: { en: 'Mobile', el: 'Κινητό' }, display: '+357 99 652187', tel: '+35799652187' },
  ],
  fax: '+357 25 578970',
  // WhatsApp on the mobile number; the message is pre-filled in the visitor's language
  whatsapp: {
    number: '35799652187',
    display: '+357 99 652187',
    message: { en: 'Hello, I am contacting you from your website.', el: 'Γεια σας, επικοινωνώ μαζί σας από την ιστοσελίδα σας.' },
  },
  address: {
    en: ['Isaia 10, Agios Spyridonas', '3048 Limassol, Cyprus'],
    el: ['Ησαΐα 10, Άγιος Σπυρίδωνας', '3048 Λεμεσός, Κύπρος'],
  },
  // map pin from the old site's Google Maps embed (34°39'48.7"N 33°00'42.4"E)
  geo: { lat: 34.66353, lng: 33.01178, label: '34.6635° N, 33.0118° E' },
};

// how the site appears when a link is shared (WhatsApp, Facebook, Messenger, LinkedIn...)
export const share = {
  title: { en: 'N.K.S. Vassiliades · Stainless steel, shaped by hand', el: 'Ν.Κ.Σ Βασιλειάδη · Ανοξείδωτο ατσάλι, με μεράκι' },
  description: {
    en: 'A family metal workshop in Limassol since 2001. Railings, staircases, gates and works of art, made by hand with meraki and philotimo.',
    el: 'Οικογενειακό εργαστήριο μεταλλικών κατασκευών στη Λεμεσό από το 2001. Κάγκελα, σκάλες, καγκελόπορτες και έργα τέχνης, φτιαγμένα στο χέρι με μεράκι και φιλότιμο.',
  },
};

export const ui = {
  nav: {
    products: { en: 'Products & projects', el: 'Προϊόντα & έργα' },
    projects: { en: 'Projects', el: 'Έργα' },
    about: { en: 'Our story', el: 'Η ιστορία μας' },
    clients: { en: 'Clients', el: 'Πελάτες' },
    somfy: { en: 'Somfy', el: 'Somfy' },
    contact: { en: 'Contact', el: 'Επικοινωνία' },
  },
  whatsapp: { en: 'Contact us on WhatsApp', el: 'Επικοινωνήστε στο WhatsApp' },
  menu: { en: 'Menu', el: 'Μενού' },
  close: { en: 'Close', el: 'Κλείσιμο' },
  skip: { en: 'Skip to content', el: 'Μετάβαση στο περιεχόμενο' },
  langName: { en: 'English', el: 'Ελληνικά' },
  fig: { en: 'Fig.', el: 'Εικ.' },
  photos: { en: 'photos', el: 'φωτογραφίες' },
  allProducts: { en: 'All products', el: 'Όλα τα προϊόντα' },
  allProjects: { en: 'All projects', el: 'Όλα τα έργα' },
  next: { en: 'Next', el: 'Επόμενο' },
  view: { en: 'View', el: 'Δείτε' },
  backToTop: { en: 'Back to top', el: 'Στην κορυφή' },
  privacy: { en: 'Privacy', el: 'Απόρρητο' },
  rights: { en: 'Made in Limassol.', el: 'Φτιαγμένο στη Λεμεσό.' },
  lightbox: {
    prev: { en: 'Previous photo', el: 'Προηγούμενη φωτογραφία' },
    next: { en: 'Next photo', el: 'Επόμενη φωτογραφία' },
    close: { en: 'Close', el: 'Κλείσιμο' },
    open: { en: 'Open photo', el: 'Άνοιγμα φωτογραφίας' },
  },
};

export const home = {
  title: { en: 'Stainless steel constructions in Cyprus', el: 'Ανοξείδωτες κατασκευές στην Κύπρο' },
  description: {
    en: 'N.K.S. Vassiliades is a family business in Limassol making stainless steel and metal constructions: railings, staircases, doors, furniture and works of art, across Cyprus and abroad.',
    el: 'Η Ν.Κ.Σ Βασιλειάδη είναι οικογενειακή επιχείρηση στη Λεμεσό με μεταλλικές και ανοξείδωτες κατασκευές: κάγκελα, σκάλες, πόρτες, έπιπλα και έργα τέχνης, σε όλη την Κύπρο και στο εξωτερικό.',
  },
  eyebrow: { en: 'Metal & stainless steel · Limassol, Cyprus', el: 'Μεταλλικές & ανοξείδωτες κατασκευές · Λεμεσός' },
  headline: { en: ['Stainless steel,', 'shaped by hand.'], el: ['Ανοξείδωτο ατσάλι,', 'με μεράκι.'] },
  lede: {
    en: 'A family workshop in Limassol, run by a man who has worked since he was twelve. Railings, staircases, doors, furniture and works of art, made to measure.',
    el: 'Οικογενειακό εργαστήριο στη Λεμεσό, με επικεφαλής έναν άνθρωπο που δουλεύει από τα δώδεκά του. Κάγκελα, σκάλες, πόρτες, έπιπλα και έργα τέχνης, στα μέτρα σας.',
  },
  story: {
    title: { en: 'A family affair', el: 'Οικογενειακή υπόθεση' },
    text: {
      en: [
        'At twelve, Kyriakos Vassiliades left his village, Agia Marina Kelokedaron in Paphos, to look for work in Limassol. He started with odd jobs, with his mind and eyes always open. By eighteen he was one of three partners running S.K.S. Vassiliades Ltd, and in 2001 he founded N.K.S. Vassiliades.',
        'He is self-taught and tireless, and he still loves the hard jobs. After more than forty years in metal, every railing, staircase and sculpture leaves the family workshop the same way: with meraki, the love of making a thing well, and philotimo, the pride of keeping your word.',
      ],
      el: [
        'Στα δώδεκά του, ο Κυριάκος Βασιλειάδης έφυγε από το χωριό του, την Αγία Μαρίνα Κελοκεδάρων της Πάφου, για να βρει δουλειά στη Λεμεσό. Ξεκίνησε από δουλειές του ποδαριού, με το μυαλό και τα μάτια πάντα ανοιχτά. Στα δεκαοχτώ ήταν ένας από τους τρεις μετόχους της Σ.Κ.Σ Βασιλειάδη Λτδ και το 2001 ίδρυσε τη Ν.Κ.Σ Βασιλειάδη.',
        'Είναι αυτοδίδακτος και ακούραστος, και του αρέσουν ακόμα οι δύσκολες δουλειές. Μετά από σαράντα και πλέον χρόνια στο μέταλλο, κάθε κάγκελο, κάθε σκάλα και κάθε γλυπτό φεύγει από το οικογενειακό εργαστήριο με τον ίδιο τρόπο: με μεράκι και φιλότιμο.',
      ],
    },
    link: { en: 'Read our story', el: 'Η ιστορία μας' },
    caption: { en: 'Kyriakos Vassiliades', el: 'Κυριάκος Βασιλειάδης' },
    archive: { en: 'From the family archive', el: 'Από το οικογενειακό αρχείο' },
  },
  ctaWork: { en: 'See our work', el: 'Δείτε τη δουλειά μας' },
  heroStack: { en: 'Photos of our work', el: 'Φωτογραφίες από τη δουλειά μας' },
  specs: [
    { value: '40+', label: { en: 'years working in metal', el: 'χρόνια στις μεταλλικές κατασκευές' } },
    { value: '2001', label: { en: 'N.K.S. Vassiliades Ltd founded', el: 'ίδρυση της Ν.Κ.Σ Βασιλειάδη Λτδ' } },
    { value: '11', label: { en: 'product lines', el: 'κατηγορίες προϊόντων' } },
    { value: '04', label: { en: 'public works of art', el: 'δημόσια έργα τέχνης' } },
  ],
  statement: {
    en: 'A family business that takes on every kind of metal construction, with a clear leaning towards stainless steel.',
    el: 'Οικογενειακή επιχείρηση που αναλαμβάνει παντός είδους μεταλλικές κατασκευές, με σαφή ροπή προς το ανοξείδωτο ατσάλι.',
  },
  materials: { en: ['Stainless steel', 'Metal', 'Safety glass', 'Wood', 'Wire mesh', 'Canvas'], el: ['Ανοξείδωτο', 'Μέταλλο', 'Γυαλί ασφαλείας', 'Ξύλο', 'Πλέγμα', 'Καραβόπανο'] },
  sections: {
    make: { en: 'What we make', el: 'Τι κατασκευάζουμε' },
    makeLink: { en: 'All 11 product lines', el: 'Και οι 11 κατηγορίες' },
    projects: { en: 'Selected projects', el: 'Επιλεγμένα έργα' },
    art: { en: 'Works of art', el: 'Έργα τέχνης' },
    clients: { en: 'Trusted by', el: 'Μας εμπιστεύονται' },
    somfy: { en: 'Somfy gate motors', el: 'Μηχανισμοί Somfy' },
  },
  art: {
    en: 'Some of what we make holds nothing up. It is there to be looked at. Kyriakos has always loved a challenge, and that is how sculpture found its way into a workshop of railings and gates. Every piece was cut, bent and welded by hand in Limassol, and now stands in a public place for everyone to enjoy.',
    el: 'Κάποια από όσα φτιάχνουμε δεν στηρίζουν τίποτα. Υπάρχουν για να τα κοιτάζεις. Ο Κυριάκος αγαπούσε πάντα τις προκλήσεις, και έτσι η γλυπτική βρήκε θέση σε ένα εργαστήριο για κάγκελα και καγκελόπορτες. Κάθε έργο κόπηκε, λύγισε και συγκολλήθηκε με το χέρι στη Λεμεσό, και σήμερα στέκεται σε δημόσιο χώρο, για να το χαίρονται όλοι.',
  },
  artPlaces: [
    { en: 'Limassol Molos', el: 'Μώλος Λεμεσού', logo: 'limassol-municipality.png' },
    { en: 'Paphos International Airport', el: 'Διεθνές Αεροδρόμιο Πάφου', logo: 'hermes-airports.png' },
    { en: 'Cyprus Sport Organisation', el: 'Κυπριακός Οργανισμός Αθλητισμού', logo: 'cyprus-sport-organisation.jpg' },
    { en: 'Hellenic Bank headquarters', el: 'Κεντρικά γραφεία Ελληνικής Τράπεζας', logo: 'hellenic-bank.jpg' },
  ],
  clients: {
    en: 'Hotels, banks, developers, shops and restaurants across Cyprus.',
    el: 'Ξενοδοχεία, τράπεζες, κατασκευαστικές εταιρείες, καταστήματα και εστιατόρια σε όλη την Κύπρο.',
  },
  somfy: {
    en: 'We fit French-made Somfy motors for swinging gates, sliding gates and barriers, with remotes, keypads and accessories.',
    el: 'Τοποθετούμε γαλλικούς μηχανισμούς Somfy για ανοιγόμενες και συρόμενες καγκελόπορτες και μπάρες, με τηλεχειριστήρια, πληκτρολόγια και αξεσουάρ.',
  },
};

// Product lines. `from` is the old URL slug (for redirects), `cover` uses the old tile image.
export const products = [
  { slug: 'staircases', from: 'staircase', en: 'Staircases', el: 'Σκάλες',
    blurb: { en: 'Indoor and outdoor staircases in metal and stainless steel.', el: 'Εσωτερικές και εξωτερικές σκάλες από μέταλλο και ανοξείδωτο.' } },
  { slug: 'glass-railings', from: 'stainless-steel-rail-with-glass', en: 'Stainless steel & glass railings', el: 'Κάγκελα από ανοξείδωτο και γυαλί',
    blurb: { en: 'Stainless steel railings with safety glass, for stairs, balconies and terraces.', el: 'Κάγκελα από ανοξείδωτο χάλυβα με γυαλί ασφαλείας, για σκάλες, μπαλκόνια και βεράντες.' } },
  { slug: 'metal-railings', from: 'metal-rails', en: 'Metal railings', el: 'Μεταλλικά κάγκελα',
    blurb: { en: 'Railings, fences and gates in steel, made to the line of the house.', el: 'Κάγκελα, περιφράξεις και καγκελόπορτες από μέταλλο, στη γραμμή του σπιτιού.' } },
  { slug: 'wood-railings', from: 'stainless-steel-or-steel-rail-with-surface-from-wood', en: 'Railings with wood', el: 'Κάγκελα με ξύλο',
    blurb: { en: 'Stainless steel or steel railings with a wooden surface.', el: 'Κάγκελα από ανοξείδωτο χάλυβα ή μεταλλικά, με επιφάνεια από ξύλο.' } },
  { slug: 'handrails', from: 'handrail', en: 'Handrails', el: 'Χειρολαβές',
    blurb: { en: 'Handrails for staircases, walls and entrances.', el: 'Χειρολαβές για σκάλες, τοίχους και εισόδους.' } },
  { slug: 'doors', from: 'doors', en: 'Doors', el: 'Πόρτες',
    blurb: { en: 'Entrance and interior doors in metal, stainless steel and glass.', el: 'Πόρτες εισόδου και εσωτερικές, από μέταλλο, ανοξείδωτο και γυαλί.' } },
  { slug: 'protective', from: 'protective', en: 'Protective grilles', el: 'Προστατευτικά',
    blurb: { en: 'Window and door guards that keep the house safe and still look good.', el: 'Προστατευτικά για παράθυρα και πόρτες, ασφαλή και όμορφα.' } },
  { slug: 'kitchens', from: 'kitchens', en: 'Kitchens', el: 'Κουζίνες',
    blurb: { en: 'Stainless steel kitchens, counters and outdoor barbecue stations.', el: 'Κουζίνες, πάγκοι και ψησταριές από ανοξείδωτο χάλυβα.' } },
  { slug: 'furniture', from: 'bases-tables-furniture', en: 'Tables & furniture', el: 'Βάσεις, τραπέζια, έπιπλα',
    blurb: { en: 'Table bases, dining and coffee tables, and furniture.', el: 'Βάσεις, τραπέζια τραπεζαρίας, τραπεζάκια και έπιπλα.' } },
  { slug: 'works-of-art', from: 'works-of-art', en: 'Works of art', el: 'Έργα τέχνης',
    blurb: { en: 'Sculptures and installations, from the Limassol Molos to Paphos airport.', el: 'Γλυπτά και εγκαταστάσεις, από τον Μώλο της Λεμεσού μέχρι το αεροδρόμιο Πάφου.' } },
  { slug: 'brackets', from: 'eum-iure-reprehenderit', en: 'Brackets & fittings', el: 'Διάφορα πρακέττα',
    blurb: { en: 'Brackets, mounts and small fittings in stainless steel.', el: 'Πρακέττα, βάσεις και μικρά εξαρτήματα από ανοξείδωτο.' } },
];

export const productsPage = {
  title: { en: 'Products', el: 'Προϊόντα' },
  description: {
    en: 'Railings, staircases, handrails, doors, kitchens, furniture and works of art in metal and stainless steel, made in Limassol.',
    el: 'Κάγκελα, σκάλες, χειρολαβές, πόρτες, κουζίνες, έπιπλα και έργα τέχνης από μέταλλο και ανοξείδωτο, κατασκευασμένα στη Λεμεσό.',
  },
  intro: {
    en: 'In our workshop we make every kind of metal and stainless steel construction, to measure.',
    el: 'Στο εργαστήριό μας γίνονται παντός είδους μεταλλικές και ανοξείδωτες κατασκευές, στα μέτρα σας.',
  },
};

export const projects = [
  { slug: 'anthoupoli', from: 'modern-house-in-anthoupoli',
    title: { en: 'Modern house', el: 'Μοντέρνα κατοικία' }, place: { en: 'Anthoupoli', el: 'Ανθούπολη' },
    tags: { en: ['Bridge', 'Staircase', 'Canopy'], el: ['Γέφυρα', 'Σκάλα', 'Στέγαστρο'] },
    text: {
      en: 'An internal bridge on a stainless steel frame, with tube railings and a wooden handrail, joins the central staircase of stainless steel and safety-glass treads. Outside, a canopy of metal tube and canvas.',
      el: 'Εσωτερική γέφυρα με σκελετό από ανοξείδωτο χάλυβα, κάγκελα με ανοξείδωτους σωλήνες και ξύλινη χειρολαβή, που ενώνεται με την κεντρική σκάλα από ανοξείδωτο με σκαλοπάτια από γυαλί ασφαλείας. Εξωτερικά, στέγαστρο από μεταλλικά στοιχεία και καραβόπανο.',
    } },
  { slug: 'latsia', from: 'modern-residence-in-latsia',
    title: { en: 'Modern residence', el: 'Μοντέρνα κατοικία' }, place: { en: 'Latsia', el: 'Λατσιά' },
    tags: { en: ['Glass railings', 'Canopy', 'Barbecue'], el: ['Κάγκελα με γυαλί', 'Στέγαστρο', 'Ψησταριά'] },
    text: {
      en: 'Modern railings with a stainless steel handrail and safety glass. A canopy on stainless steel posts with canvas on top, and a stainless steel barbecue with an extractor hood.',
      el: 'Μοντέρνα κάγκελα με χειρολαβή από ανοξείδωτο χάλυβα και γυαλί ασφαλείας. Στέγαστρο με πασσάλους από ανοξείδωτο και καραβόπανο, και ψησταριά από ανοξείδωτο χάλυβα με εξαερισμό.',
    } },
  { slug: 'piano-gallery-nicosia', from: 'piano-gallery-in-nicosia',
    title: { en: 'Piano gallery', el: 'Γκαλερί πιάνου' }, place: { en: 'Nicosia', el: 'Λευκωσία' },
    tags: { en: ['Staircase railings'], el: ['Κάγκελα σκάλας'] },
    text: { en: 'Modern-line metal railings for the staircase.', el: 'Μεταλλικά κάγκελα σκάλας μοντέρνας γραμμής.' } },
  { slug: 'ekali', from: 'modern-residence-in-ekali',
    title: { en: 'Modern residence', el: 'Μοντέρνα κατοικία' }, place: { en: 'Ekali', el: 'Εκάλη' },
    tags: { en: ['Metal railings', 'Wire mesh'], el: ['Μεταλλικά κάγκελα', 'Πλέγμα'] },
    text: { en: 'Modern metal railings with stainless steel wire mesh.', el: 'Μοντέρνα μεταλλικά κάγκελα με πλέγμα από ανοξείδωτο χάλυβα.' } },
  { slug: 'trachoni', from: 'house-in-trachoni',
    title: { en: 'House', el: 'Οικία' }, place: { en: 'Trachoni', el: 'Τραχώνι' },
    tags: { en: ['Railings', 'Gates', 'Somfy'], el: ['Κάγκελα', 'Καγκελόπορτες', 'Somfy'] },
    text: { en: 'Exterior stainless steel railings, with Somfy motors for the swinging gates.', el: 'Εξωτερικά κάγκελα από ανοξείδωτο χάλυβα, με μηχανισμούς Somfy για ανοιγόμενες καγκελόπορτες.' } },
];

export const projectsPage = {
  title: { en: 'Projects', el: 'Έργα' },
  description: { en: 'Selected projects by N.K.S. Vassiliades, from private homes to a piano gallery in Nicosia.', el: 'Επιλεγμένα έργα της Ν.Κ.Σ Βασιλειάδη, από ιδιωτικές κατοικίες μέχρι μια γκαλερί πιάνου στη Λευκωσία.' },
  intro: { en: 'Selected jobs, from private homes to a piano gallery in Nicosia.', el: 'Επιλεγμένα έργα, από ιδιωτικές κατοικίες μέχρι μια γκαλερί πιάνου στη Λευκωσία.' },
};

export const about = {
  title: { en: 'Our story', el: 'Η ιστορία μας' },
  description: { en: 'The story of N.K.S. Vassiliades Ltd, a family metalwork business in Limassol founded by Kyriakos Vassiliades.', el: 'Η ιστορία της Ν.Κ.Σ Βασιλειάδη Λτδ, οικογενειακής επιχείρησης μεταλλικών κατασκευών στη Λεμεσό, που ίδρυσε ο Κυριάκος Βασιλειάδης.' },
  opening: { en: 'It all started with a twelve-year-old boy.', el: 'Όλα ξεκίνησαν από ένα αγόρι δώδεκα χρόνων.' },
  story: {
    en: [
      'Kyriakos Vassiliades left his village in the Paphos district to look for work in Limassol. He started with odd jobs, but with his mind and eyes always open, and by eighteen he was one of the three shareholders and managers of S.K.S. Vassiliades Ltd. In 2001, by then an accomplished professional, he left that company and founded N.K.S. Vassiliades Ltd.',
      'N.K.S. Vassiliades Ltd is a family business that takes on every kind of metal construction, with a clear leaning towards stainless steel, across the free areas of Cyprus and abroad. We make railings for homes, inside and out, shop displays and fit-outs, dividers, doors, staircases, workbenches, tables and works of art. You can see our artwork on the Limassol Molos, at Paphos airport, at the offices of the Cyprus Sport Organisation and at the Hellenic Bank headquarters.',
      'After more than forty years working in metal, we can stand behind the quality of our work and our service, and behind the creative, imaginative pieces we make to each client’s taste.',
    ],
    el: [
      'Ο Κυριάκος Βασιλειάδης ξεκίνησε από το χωριό του στην επαρχία Πάφου για να βρει δουλειά στην πόλη της Λεμεσού. Ξεκινώντας από δουλειές του ποδαριού, αλλά με το μυαλό και τα μάτια πάντα ανοιχτά, κατέληξε στα δεκαοχτώ του να είναι ένας εκ των τριών μετόχων της εταιρείας Σ.Κ.Σ Βασιλειάδη Λτδ. Το 2001, φτασμένος πλέον επαγγελματικά, αφού αποχώρησε από την εν λόγω εταιρεία, προχώρησε στην ίδρυση της εταιρείας Ν.Κ.Σ Βασιλειάδη Λτδ.',
      'Η εταιρεία Ν.Κ.Σ Βασιλειάδη Λτδ είναι μια οικογενειακή επιχείρηση η οποία αναλαμβάνει παντός είδους μεταλλικές κατασκευές με σαφή ροπή προς τις κατασκευές με ανοξείδωτο ατσάλι σε όλη την επικράτεια της ελεύθερης Κύπρου αλλά και στο εξωτερικό. Συγκεκριμένα κατασκευάζονται κάγκελα σπιτιών (εσωτερικά και εξωτερικά), προθήκες και διακοσμήσεις καταστημάτων, διαχωριστικά, πόρτες, σκάλες, πάγκοι εργασίας, τραπέζια, τραπεζάκια αλλά και έργα τέχνης, με αντιπροσωπευτικά δείγματα στον Μώλο Λεμεσού, στο αεροδρόμιο Πάφου, στα γραφεία του Κυπριακού Οργανισμού Αθλητισμού και στα κεντρικά γραφεία της Ελληνικής Τράπεζας.',
      'Μετά από σαράντα και πλέον χρόνια εξειδίκευσης στις μεταλλικές κατασκευές μπορούμε να εγγυηθούμε την ποιότητα των κατασκευών μας, την άριστη εξυπηρέτηση αλλά και τη δημιουργική και ευφάνταστη δημιουργία που ανταποκρίνεται στα ατομικά γούστα του πελάτη.',
    ],
  },
  timeline: [
    { when: { en: 'Age 12', el: '12 ετών' }, what: { en: 'Leaves Agia Marina Kelokedaron for work in Limassol', el: 'Φεύγει από την Αγία Μαρίνα Κελοκεδάρων για δουλειά στη Λεμεσό' } },
    { when: { en: '1967', el: '1967' }, what: { en: 'Settles in Limassol for good', el: 'Εγκαθίσταται μόνιμα στη Λεμεσό' } },
    { when: { en: 'Age 18', el: '18 ετών' }, what: { en: 'Shareholder and manager of S.K.S. Vassiliades Ltd', el: 'Μέτοχος και διαχειριστής της Σ.Κ.Σ Βασιλειάδη Λτδ' } },
    { when: { en: '2001', el: '2001' }, what: { en: 'Founds N.K.S. Vassiliades Ltd', el: 'Ιδρύει τη Ν.Κ.Σ Βασιλειάδη Λτδ' } },
  ],
  kicker: { en: 'Our story', el: 'Η ιστορία μας' },
  chapters: [
    { when: '12', unit: { en: 'years old', el: 'χρονών' }, title: { en: 'Leaving the village', el: 'Φεύγοντας από το χωριό' },
      text: { en: 'Kyriakos Vassiliades left his village, Agia Marina Kelokedaron in the Paphos district, to look for work in Limassol. He started with odd jobs, but with his mind and eyes always open.',
        el: 'Ο Κυριάκος Βασιλειάδης ξεκίνησε από το χωριό του, την Αγία Μαρίνα Κελοκεδάρων της επαρχίας Πάφου, για να βρει δουλειά στη Λεμεσό. Ξεκίνησε από δουλειές του ποδαριού, αλλά με το μυαλό και τα μάτια πάντα ανοιχτά.' } },
    { when: '1967', unit: { en: '', el: '' }, title: { en: 'Limassol, for good', el: 'Λεμεσός, για πάντα' },
      text: { en: 'From 1967 Limassol became home, and he has lived there ever since.',
        el: 'Από το 1967 η Λεμεσός έγινε το σπίτι του, και ζει εκεί από τότε.' } },
    { when: '18', unit: { en: 'years old', el: 'χρονών' }, title: { en: 'A partner at eighteen', el: 'Μέτοχος στα δεκαοχτώ' },
      text: { en: 'By eighteen he was one of the three shareholders and managers of S.K.S. Vassiliades Ltd. Self-taught and tireless, he learned the trade by doing it.',
        el: 'Στα δεκαοχτώ του ήταν ένας από τους τρεις μετόχους και διαχειριστές της Σ.Κ.Σ Βασιλειάδη Λτδ. Αυτοδίδακτος και ακούραστος, έμαθε τη δουλειά κάνοντάς τη.' } },
    { when: '2001', unit: { en: '', el: '' }, title: { en: 'His own workshop', el: 'Το δικό του εργαστήριο' },
      text: { en: 'In March 2001, by then an accomplished professional, he founded N.K.S. Vassiliades Ltd: a family business that takes on every kind of metal construction, with a clear leaning towards stainless steel.',
        el: 'Τον Μάρτιο του 2001, φτασμένος πλέον επαγγελματικά, ίδρυσε τη Ν.Κ.Σ Βασιλειάδη Λτδ: μια οικογενειακή επιχείρηση που αναλαμβάνει παντός είδους μεταλλικές κατασκευές, με σαφή ροπή προς το ανοξείδωτο ατσάλι.' } },
    { when: { en: 'Today', el: 'Σήμερα' }, unit: { en: '', el: '' }, title: { en: 'From railings to sculpture', el: 'Από κάγκελα μέχρι γλυπτά' },
      text: { en: 'Railings for homes inside and out, shop displays, dividers, doors, staircases, workbenches, tables and works of art, across Cyprus and abroad. He still loves the challenges of the work and keeps looking for new ways to do it better.',
        el: 'Κάγκελα σπιτιών, εσωτερικά και εξωτερικά, προθήκες καταστημάτων, διαχωριστικά, πόρτες, σκάλες, πάγκοι εργασίας, τραπέζια και έργα τέχνης, σε όλη την Κύπρο και στο εξωτερικό. Του αρέσουν ακόμα οι προκλήσεις της δουλειάς και ψάχνει συνεχώς καινούργιους τρόπους να την κάνει καλύτερα.' } },
  ],
  quote: {
    en: 'After more than forty years working in metal, we can stand behind the quality of our work and our service, and behind the creative, imaginative pieces we make to each client’s taste.',
    el: 'Μετά από σαράντα και πλέον χρόνια στις μεταλλικές κατασκευές, μπορούμε να εγγυηθούμε την ποιότητα των κατασκευών μας, την άριστη εξυπηρέτηση και τη δημιουργική, ευφάνταστη δουλειά που ανταποκρίνεται στο γούστο κάθε πελάτη.',
  },
  route: { from: { en: 'Agia Marina Kelokedaron', el: 'Αγία Μαρίνα Κελοκεδάρων' }, fromNote: { en: 'Paphos district', el: 'επαρχία Πάφου' }, to: { en: 'Limassol', el: 'Λεμεσός' } },
  stamp: { en: 'N.K.S. VASSILIADES · LIMASSOL · SINCE 2001 · ', el: 'Ν.Κ.Σ ΒΑΣΙΛΕΙΑΔΗ · ΛΕΜΕΣΟΣ · ΑΠΟ ΤΟ 2001 · ' },
  examplesTitle: { en: 'Where to see our work', el: 'Πού θα δείτε τη δουλειά μας' },
  directorTitle: { en: 'The director', el: 'Ο διευθυντής' },
  director: {
    en: [
      'Kyriakos Vassiliades, director of N.K.S. Vassiliades Ltd, comes from the village of Agia Marina Kelokedaron in Paphos and has lived in Limassol since 1967. He is married to Thekla Kantari Vassiliadou, and together they have five daughters who have given them, so far, nine grandchildren.',
      'He has worked since the age of twelve, and since March 2001 he has been the founder and director of N.K.S. Vassiliades Ltd, a Limassol company specialising in metal constructions. He is self-taught and tireless. He loves the challenges of the work and keeps looking for new methods to improve and enrich it.',
    ],
    el: [
      'Ο Κυριάκος Βασιλειάδης, διευθυντής της εταιρείας Ν.Κ.Σ Βασιλειάδη Λτδ, κατάγεται από το χωριό Αγία Μαρίνα Κελοκεδάρων στην Πάφο αλλά διαμένει μόνιμα στη Λεμεσό από το 1967. Είναι νυμφευμένος με τη Θέκλα Κανταρή Βασιλειάδου και έχουν αποκτήσει μαζί πέντε κόρες, οι οποίες τους έχουν χαρίσει, προς το παρόν, εννιά εγγονάκια.',
      'Εργάζεται από τα δώδεκά του χρόνια και από τον Μάρτιο του 2001 είναι ο ιδρυτής και διευθυντής της εταιρείας Ν.Κ.Σ Βασιλειάδη Λτδ, η οποία ειδικεύεται σε μεταλλικές κατασκευές, με έδρα τη Λεμεσό. Είναι αυτοδίδακτος και ακούραστος επαγγελματίας. Του αρέσουν οι προκλήσεις της δουλειάς και ανακαλύπτει συνεχώς καινούργιες μεθόδους για να βελτιώνει και να εμπλουτίζει την εργασία του.',
    ],
  },
  workshopTitle: { en: 'The workshop', el: 'Το εργαστήριο' },
  workshop: { en: 'Our offices and workshop in Limassol: where every piece is cut, bent, welded and finished.', el: 'Τα γραφεία και το εργαστήριό μας στη Λεμεσό: εκεί όπου κάθε κομμάτι κόβεται, λυγίζει, συγκολλάται και φινιρίζεται.' },
};

// logo file names refer to archive/media/clients (processed into public/img/clients)
export const clients = [
  ['Louis Hotels', 'louishotels.jpg'], ['Amathina Luxury Hotels', 'Amathina-Luxury-Hotels.jpg'], ['Aphrodite Hills', 'Aphrodite-Hills-wp.jpg'],
  ['Hellenic Bank', 'Hellenic-Bank.jpg'], ['Barclays Bank', 'Barclays-Bank.jpg'], ['Emporiki Bank', 'Emporiki-Bank.jpg'],
  ['McDonald’s', 'Facebook-Share-Image.jpg'], ['Cybarco', 'Cybarco.jpg'], ['Chr. Athanasiou', 'athanasioulogo.png'],
  ['Lanitis Aristophanous', 'Lanitis-Aristophanous.jpg'], ['Interlink', 'Interlink.jpg'], ['Compass Developers', 'Compass-Developers-Ltd.jpg'],
  ['GCC General Construction Company', 'GCC-General-Construction-Company-.jpg'], ['C & A Toumazis', 'C-A-Toumazis.jpg'], ['P. Harakis', 'Harakis.jpg'],
  ['Iacovou Bros', 'Iacovou-Bros.jpg'], ['Yiannakis Kokkinos', 'yiannakis-Kokkinos.jpg'], ['Andreas Kokkinos Home Systems', 'Andreas-Kokkinos-Home-Systems.jpg'],
  ['Pantheo Eye Center', 'Pantheo-Eye-Center.jpg'], ['Andreas Neocleous', 'Neocleous1.jpg'], ['Fereos & Associates Architects', 'Fereos-Associates-Architects-.jpg'],
  ['Meri Tservous Secretarial', 'Meri-Tservous-Secretarial-Ltd.jpg'], ['SP Securiton', 'SP-securiton.jpg'], ['GVS Furniture Fittings', 'GVS-Furniture-Fittings.jpg'],
  ['Piperaris', 'Piperaris.jpg'], ['Cele Boutiques', 'CELE-BOUTIQUES.jpg'], ['Alaloum Versace Boutique', 'Alaloum-boutique.jpg'],
  ['Petoussis Bros', 'Petoussis-Bros.jpg'], ['Arto Bakery', 'Arto-Bakery.jpg'], ['Ladi & Rigani', 'Ladi-Rigani.jpg'],
  ['PHC Franchises Restaurant', 'Phc-franchises-restaurant-ltd.jpg'], ['BFBS Radio Akrotiri', 'BFBS.jpg'],
].map(([name, logo]) => ({ name, logo }));

// Partners: the Greek page listed more names than the English one, so both languages use the full list.
export const partners = [
  { group: { en: 'Architects', el: 'Αρχιτέκτονες' }, names: [
    { en: 'Elena Constantinidou', el: 'Έλενα Κωνσταντινίδου' },
    { en: 'Fereos + Associates', el: 'Φεραίος + Συνεργάτες' },
    { en: 'Kyros Lontos', el: 'Κύρος Λόντος' },
    { en: 'Menelaos Rodis', el: 'Μενέλαος Ρόδης' },
    { en: 'Andreas Christofides, Praxis Design', el: 'Αντρέας Χριστοφίδης, Praxis Design' },
    { en: 'Perdikis & Andronikou', el: 'Περδίκης & Ανδρονίκου' },
    { en: 'Sotiris Psaras, architect & civil engineer', el: 'Σωτήρης Ψαράς, αρχιτέκτονας & πολιτικός μηχανικός' },
    { en: 'Photiou Architects Ltd', el: 'Φωτίου Αρχιτέκτονες Λτδ' },
    { en: 'Paris Elpidoforou, interior designer', el: 'Πάρης Ελπιδοφόρου, διακοσμητής' },
  ] },
  { group: { en: 'Contractors', el: 'Εργολάβοι' }, names: [
    { en: 'Antonis N. Antoniou Ltd', el: 'Αντώνης Ν. Αντωνίου Λτδ' },
    { en: 'C & A Toumazis Ltd', el: 'C & A Toumazis Ltd' },
    { en: 'Cybarco Ltd', el: 'Cybarco Ltd' },
    { en: 'Chr. Athanasiou Constructions & Developments Ltd', el: 'Chr. Athanasiou Constructions & Developments Ltd' },
    { en: 'GCC General Construction Company', el: 'GCC Εταιρεία Γενικών Κατασκευών' },
    { en: 'G & H Heracleous Ltd', el: 'Γ & Η Ηρακλέους Λτδ' },
    { en: 'Ioannou & Paraskevaides Ltd', el: 'Ιωάννου & Παρασκευαΐδης Λτδ' },
    { en: 'K. Rotis & Son Ltd', el: 'Κ. Ρώτης & Υιός Λτδ' },
    { en: 'Lanitis Development Ltd', el: 'Lanitis Development Ltd' },
    { en: 'M & A Christodoulou Ltd', el: 'Μ & Α Χριστοδούλου Λτδ' },
    { en: 'Nikos & Ritsa Chiratou', el: 'Νίκος & Ρίτσα Χηράτου' },
    { en: 'Nicos Christou Ltd', el: 'Νίκος Χρίστου Λτδ' },
    { en: 'P. Charakis Ltd', el: 'Π. Χαράκης Λτδ' },
    { en: 'Sakyrco Ltd', el: 'ΣΑΚΥΡΚΟ Λτδ' },
    { en: 'E. Sakkas & Sons Ltd', el: 'Ε. Σάκκας & Υιοί Λτδ' },
  ] },
  { group: { en: 'Carpenters', el: 'Ξυλουργοί' }, names: [
    { en: 'A. Klokkaris Wood Design Ltd', el: 'Α. Κλόκκαρης Λτδ' },
    { en: 'SKS Vassiliades Bros Ltd', el: 'Α/φοί ΣΚΣ Βασιλειάδη Λτδ' },
    { en: 'BBF Vassiliades Ltd', el: 'BBΦ Βασιλειάδη Λτδ' },
    { en: 'Savvas Leonida & Sons Ltd', el: 'Σάββας Λεωνίδα & Υιοί Λτδ' },
  ] },
  { group: { en: 'Others', el: 'Άλλοι' }, names: [
    { en: 'Andreas Koumparis Constructions Ltd', el: 'Αντρέας Κουμπάρης Κατασκευές Λτδ' },
    { en: 'Christakis Avgousti Ltd', el: 'Χριστάκης Αυγουστή Λτδ' },
    { en: 'S.K. Euromarket Ltd', el: 'S.K. Euromarket Ltd' },
  ] },
];

export const somfyPage = {
  title: { en: 'Somfy', el: 'Somfy' },
  description: { en: 'Somfy motors for swinging gates, sliding gates and barriers, fitted by N.K.S. Vassiliades in Cyprus. Catalogues and data sheets.', el: 'Μηχανισμοί Somfy για ανοιγόμενες και συρόμενες καγκελόπορτες και μπάρες, από τη Ν.Κ.Σ Βασιλειάδη. Κατάλογοι και τεχνικά φυλλάδια.' },
  kicker: { en: 'Home motion', el: 'Home motion' },
  docsTitle: { en: 'Catalogues & data sheets', el: 'Κατάλογοι & τεχνικά φυλλάδια' },
  productsTitle: { en: 'Motors, remotes & accessories', el: 'Μηχανισμοί, τηλεχειριστήρια & αξεσουάρ' },
  docs: [
    { file: 'somfy-motors-for-barriers-en.pdf', lang: 'EN', title: { en: 'Somfy motors for barriers', el: 'Μηχανισμοί Somfy για μπάρες' } },
    { file: 'somfy-motors-for-barriers-el.pdf', lang: 'ΕΛ', title: { en: 'Somfy motors for barriers', el: 'Γαλλικοί μηχανισμοί Somfy για μπάρες' } },
    { file: 'somfy-motors-for-sliding-gates-el.pdf', lang: 'ΕΛ', title: { en: 'Somfy motors for sliding gates', el: 'Γαλλικοί μηχανισμοί Somfy για συρόμενες καγκελόπορτες' } },
    { file: 'gate-operating-modes-el.pdf', lang: 'ΕΛ', title: { en: 'Gate operating modes', el: 'Τρόποι λειτουργίας καγκελόπορτας' } },
    { file: 'somfy-accessories-catalogue.pdf', lang: 'EN', title: { en: 'Somfy accessories', el: 'Αξεσουάρ Somfy' } },
    { file: 'somfy-ixengo-s-3s-rts-catalogue.pdf', lang: 'EN', title: { en: 'Ixengo S 3S RTS', el: 'Ixengo S 3S RTS' } },
    { file: 'somfy-ixengo-l-230v-data-sheet.pdf', lang: 'EN', title: { en: 'Ixengo L 230V data sheet', el: 'Ixengo L 230V, τεχνικό φυλλάδιο' } },
    { file: 'somfy-ixengo-s-rts-data-sheet.pdf', lang: 'EN', title: { en: 'Ixengo S RTS data sheet', el: 'Ixengo S RTS, τεχνικό φυλλάδιο' } },
    { file: 'somfy-ixengo-ce-declaration.pdf', lang: 'EN', title: { en: 'Ixengo CE declaration', el: 'Ixengo, δήλωση CE' } },
    { file: 'somfy-elixo-optimo-24v-rts-catalogue.pdf', lang: 'EN', title: { en: 'Elixo Optimo 24V RTS', el: 'Elixo Optimo 24V RTS' } },
    { file: 'somfy-elixo-500-24v-rts-data-sheet.pdf', lang: 'EN', title: { en: 'Elixo 500 24V RTS data sheet', el: 'Elixo 500 24V RTS, τεχνικό φυλλάδιο' } },
    { file: 'somfy-elixo-ce-declaration.pdf', lang: 'EN', title: { en: 'Elixo CE declaration', el: 'Elixo, δήλωση CE' } },
    { file: 'somfy-levixo-catalogue.pdf', lang: 'EN', title: { en: 'Levixo', el: 'Levixo' } },
    { file: 'somfy-levixo-ce-declaration.pdf', lang: 'EN', title: { en: 'Levixo CE declaration', el: 'Levixo, δήλωση CE' } },
  ],
};

export const contactPage = {
  title: { en: 'Contact', el: 'Επικοινωνία' },
  description: { en: 'Contact N.K.S. Vassiliades Ltd in Limassol: Isaia 10, Agios Spyridonas. Phone +357 25 575025, info@nksvasiliades.com.', el: 'Επικοινωνήστε με τη Ν.Κ.Σ Βασιλειάδη Λτδ στη Λεμεσό: Ησαΐα 10, Άγιος Σπυρίδωνας. Τηλ. 25 575025, info@nksvasiliades.com.' },
  headline: { en: ['Let’s make', 'something.'], el: ['Ας φτιάξουμε', 'κάτι μαζί.'] },
  lede: { en: 'Tell us about your project: a railing, a staircase, a table, a gate.', el: 'Πείτε μας για το έργο σας: κάγκελα, σκάλα, τραπέζι, καγκελόπορτα.' },
  visit: { en: 'Visit', el: 'Διεύθυνση' },
  call: { en: 'Call', el: 'Τηλέφωνα' },
  write: { en: 'Write', el: 'Email' },
  fax: { en: 'Fax', el: 'Φαξ' },
  form: {
    title: { en: 'Send us a message', el: 'Στείλτε μας μήνυμα' },
    name: { en: 'Name', el: 'Όνομα' },
    email: { en: 'Email', el: 'Email' },
    phone: { en: 'Phone (optional)', el: 'Τηλέφωνο (προαιρετικό)' },
    message: { en: 'What would you like us to make?', el: 'Τι θα θέλατε να κατασκευάσουμε;' },
    send: { en: 'Send message', el: 'Αποστολή' },
    note: { en: 'Sending opens your email app with the message ready to go. We only use your details to reply to you.', el: 'Η αποστολή ανοίγει την εφαρμογή email σας με το μήνυμα έτοιμο. Χρησιμοποιούμε τα στοιχεία σας μόνο για να σας απαντήσουμε.' },
    subject: { en: 'Enquiry from the website', el: 'Μήνυμα από την ιστοσελίδα' },
  },
  map: {
    load: { en: 'Show map', el: 'Εμφάνιση χάρτη' },
    note: { en: 'Loads Google Maps, which may set cookies.', el: 'Φορτώνει τους Χάρτες Google, που μπορεί να ορίσουν cookies.' },
    open: { en: 'Open in Google Maps', el: 'Άνοιγμα στους Χάρτες Google' },
  },
};

export const notFound = {
  title: { en: 'Page not found', el: 'Η σελίδα δεν βρέθηκε' },
  text: { en: 'This page has moved or no longer exists. The site was rebuilt, so old links may point nowhere.', el: 'Η σελίδα μετακινήθηκε ή δεν υπάρχει πια. Η ιστοσελίδα ανανεώθηκε, οπότε παλιοί σύνδεσμοι ίσως δεν οδηγούν πουθενά.' },
  home: { en: 'Back to the homepage', el: 'Πίσω στην αρχική' },
};
