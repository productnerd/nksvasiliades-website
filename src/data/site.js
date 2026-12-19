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
  title: { en: 'Stainless steel and metalwork in Limassol', el: 'Ανοξείδωτες και μεταλλικές κατασκευές στη Λεμεσό' },
  description: {
    en: 'We\'re a family metal workshop in Limassol. Railings, staircases, doors, furniture and works of art in stainless steel and metal, for homes and businesses in Cyprus and abroad.',
    el: 'Είμαστε ένα οικογενειακό εργαστήριο μεταλλικών κατασκευών στη Λεμεσό. Κάγκελα, σκάλες, πόρτες, έπιπλα και έργα τέχνης από ανοξείδωτο και μέταλλο, για σπίτια και επιχειρήσεις στην Κύπρο και στο εξωτερικό.',
  },
  eyebrow: { en: 'Metal & stainless steel · Limassol, Cyprus', el: 'Μεταλλικές & ανοξείδωτες κατασκευές · Λεμεσός' },
  headline: { en: ['Stainless steel,', 'shaped by hand.'], el: ['Ανοξείδωτο ατσάλι,', 'με μεράκι.'] },
  lede: {
    en: 'We\'re a family workshop in Limassol. Kyriakos, who runs it, has been working since he was twelve. Tell us what you need and we\'ll make it to measure: a railing, a staircase, a door, a table, even a sculpture.',
    el: 'Είμαστε ένα οικογενειακό εργαστήριο στη Λεμεσό. Ο Κυριάκος, που το τρέχει, δουλεύει από τα δώδεκά του. Πείτε μας τι χρειάζεστε και θα σας το φτιάξουμε στα μέτρα σας: κάγκελο, σκάλα, πόρτα, τραπέζι, ακόμα και γλυπτό.',
  },
  story: {
    title: { en: 'A family affair', el: 'Οικογενειακή υπόθεση' },
    text: {
      en: [
        'Kyriakos was twelve when he left Agia Marina Kelokedaron, his village in Paphos, to find work in Limassol. Odd jobs at first. He kept his eyes open and learned whatever he could, and by eighteen he was one of three partners at S.K.S. Vassiliades Ltd. In 2001 he opened his own place, N.K.S. Vassiliades.',
        'Nobody taught him the trade, and a difficult job still makes his day. After more than forty years in metal, everything that leaves our workshop is made the way he likes it: with meraki, the love of doing a thing properly, and philotimo, the pride of keeping your word.',
      ],
      el: [
        'Ο Κυριάκος ήταν δώδεκα χρονών όταν έφυγε από την Αγία Μαρίνα Κελοκεδάρων, το χωριό του στην Πάφο, για να βρει δουλειά στη Λεμεσό. Στην αρχή δουλειές του ποδαριού. Είχε τα μάτια του ανοιχτά και μάθαινε ό,τι μπορούσε, και στα δεκαοχτώ ήταν ένας από τους τρεις μετόχους της Σ.Κ.Σ Βασιλειάδη Λτδ. Το 2001 άνοιξε το δικό του, τη Ν.Κ.Σ Βασιλειάδη.',
        'Τη δουλειά δεν του τη δίδαξε κανείς, και μια δύσκολη δουλειά ακόμα του φτιάχνει τη μέρα. Μετά από σαράντα και πλέον χρόνια στο μέταλλο, ό,τι βγαίνει από το εργαστήριό μας φτιάχνεται όπως του αρέσει: με μεράκι και φιλότιμο.',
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
    en: 'Bring us any metal job and we\'ll take it on. Stainless steel is our favourite.',
    el: 'Αναλαμβάνουμε κάθε μεταλλική κατασκευή. Το ανοξείδωτο είναι η αδυναμία μας.',
  },
  materials: { en: ['Stainless steel', 'Metal', 'Safety glass', 'Wood', 'Wire mesh', 'Canvas'], el: ['Ανοξείδωτο', 'Μέταλλο', 'Γυαλί ασφαλείας', 'Ξύλο', 'Πλέγμα', 'Καραβόπανο'] },
  sections: {
    make: { en: 'What we make', el: 'Τι κατασκευάζουμε' },
    makeLink: { en: 'All 11 product lines', el: 'Και οι 11 κατηγορίες' },
    projects: { en: 'Some of our jobs', el: 'Μερικές δουλειές μας' },
    art: { en: 'Works of art', el: 'Έργα τέχνης' },
    clients: { en: 'Who we work with', el: 'Με ποιους δουλεύουμε' },
    somfy: { en: 'Somfy gate motors', el: 'Μηχανισμοί Somfy' },
  },
  art: {
    en: 'Some of what we make has no job except to be looked at. Kyriakos loves a challenge, and that is how sculpture ended up in a workshop that mostly makes railings and gates. Each piece was cut, bent and welded by hand in Limassol, and today it stands somewhere public for anyone walking past to enjoy.',
    el: 'Κάποια από όσα φτιάχνουμε δεν έχουν άλλη δουλειά από το να τα κοιτάς. Ο Κυριάκος αγαπά τις προκλήσεις, και έτσι η γλυπτική μπήκε σε ένα εργαστήριο που φτιάχνει κυρίως κάγκελα και καγκελόπορτες. Κάθε έργο κόπηκε, λύγισε και κολλήθηκε με το χέρι στη Λεμεσό, και σήμερα στέκεται σε δημόσιο χώρο, για να το χαίρεται όποιος περνά.',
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
    en: 'We also fit Somfy motors, made in France, on swinging gates, sliding gates and barriers. Remotes, keypads and whatever else you need come with them.',
    el: 'Τοποθετούμε και γαλλικούς μηχανισμούς Somfy σε ανοιγόμενες και συρόμενες καγκελόπορτες και σε μπάρες, μαζί με τηλεχειριστήρια, πληκτρολόγια και ό,τι άλλο χρειαστείτε.',
  },
};

// Product lines. `from` is the old URL slug (for redirects), `cover` uses the old tile image.
export const products = [
  { slug: 'staircases', from: 'staircase', en: 'Staircases', el: 'Σκάλες',
    blurb: { en: 'Staircases for inside and out, in metal or stainless steel.', el: 'Σκάλες για μέσα και έξω, από μέταλλο ή ανοξείδωτο.' } },
  { slug: 'glass-railings', from: 'stainless-steel-rail-with-glass', en: 'Stainless steel & glass railings', el: 'Κάγκελα από ανοξείδωτο και γυαλί',
    blurb: { en: 'Stainless steel and safety glass, for stairs, balconies and terraces.', el: 'Ανοξείδωτο με γυαλί ασφαλείας, για σκάλες, μπαλκόνια και βεράντες.' } },
  { slug: 'metal-railings', from: 'metal-rails', en: 'Metal railings', el: 'Μεταλλικά κάγκελα',
    blurb: { en: 'Railings, fences and gates in steel, drawn to suit the house.', el: 'Κάγκελα, περιφράξεις και καγκελόπορτες από μέταλλο, που ταιριάζουν με το σπίτι.' } },
  { slug: 'wood-railings', from: 'stainless-steel-or-steel-rail-with-surface-from-wood', en: 'Railings with wood', el: 'Κάγκελα με ξύλο',
    blurb: { en: 'Stainless steel or steel, with a warm wooden top.', el: 'Ανοξείδωτο ή μέταλλο, με ζεστή ξύλινη επιφάνεια από πάνω.' } },
  { slug: 'handrails', from: 'handrail', en: 'Handrails', el: 'Χειρολαβές',
    blurb: { en: 'Something solid to hold on to, for stairs, walls and entrances.', el: 'Κάτι γερό να πιαστείς, σε σκάλες, τοίχους και εισόδους.' } },
  { slug: 'doors', from: 'doors', en: 'Doors', el: 'Πόρτες',
    blurb: { en: 'Front doors and inside doors in metal, stainless steel and glass.', el: 'Εξώπορτες και εσωτερικές πόρτες από μέταλλο, ανοξείδωτο και γυαλί.' } },
  { slug: 'protective', from: 'protective', en: 'Protective grilles', el: 'Προστατευτικά',
    blurb: { en: 'Guards for windows and doors that keep you safe without spoiling the look.', el: 'Για παράθυρα και πόρτες. Σας προστατεύουν χωρίς να χαλάνε την εικόνα.' } },
  { slug: 'kitchens', from: 'kitchens', en: 'Kitchens', el: 'Κουζίνες',
    blurb: { en: 'Stainless steel kitchens, counters and outdoor barbecues.', el: 'Κουζίνες, πάγκοι και ψησταριές από ανοξείδωτο.' } },
  { slug: 'furniture', from: 'bases-tables-furniture', en: 'Tables & furniture', el: 'Βάσεις, τραπέζια, έπιπλα',
    blurb: { en: 'Table bases, dining tables, coffee tables and other furniture.', el: 'Βάσεις, τραπέζια φαγητού, τραπεζάκια και άλλα έπιπλα.' } },
  { slug: 'works-of-art', from: 'works-of-art', en: 'Works of art', el: 'Έργα τέχνης',
    blurb: { en: 'Sculptures and installations. You\'ll find them on the Limassol Molos and at Paphos airport.', el: 'Γλυπτά και εγκαταστάσεις. Θα τα βρείτε στον Μώλο της Λεμεσού και στο αεροδρόμιο Πάφου.' } },
  { slug: 'brackets', from: 'eum-iure-reprehenderit', en: 'Brackets & fittings', el: 'Διάφορα πρακέττα',
    blurb: { en: 'Brackets, mounts and the small stainless pieces that hold everything in place.', el: 'Πρακέττα, βάσεις και τα μικρά ανοξείδωτα κομμάτια που κρατούν τα πάντα στη θέση τους.' } },
];

export const productsPage = {
  title: { en: 'Products', el: 'Προϊόντα' },
  description: {
    en: 'Railings, staircases, handrails, doors, kitchens, furniture and works of art in metal and stainless steel, made in our workshop in Limassol.',
    el: 'Κάγκελα, σκάλες, χειρολαβές, πόρτες, κουζίνες, έπιπλα και έργα τέχνης από μέταλλο και ανοξείδωτο, κατασκευασμένα στη Λεμεσό.',
  },
  intro: {
    en: 'If it\'s made of metal, we can most likely make it. Everything is made to measure, in our workshop in Limassol.',
    el: 'Αν είναι από μέταλλο, μάλλον μπορούμε να το φτιάξουμε. Όλα γίνονται στα μέτρα σας, στο εργαστήριό μας στη Λεμεσό.',
  },
};

export const projects = [
  { slug: 'anthoupoli', from: 'modern-house-in-anthoupoli',
    title: { en: 'Modern house', el: 'Μοντέρνα κατοικία' }, place: { en: 'Anthoupoli', el: 'Ανθούπολη' },
    tags: { en: ['Bridge', 'Staircase', 'Canopy'], el: ['Γέφυρα', 'Σκάλα', 'Στέγαστρο'] },
    text: {
      en: 'Inside, a bridge on a stainless steel frame, with tube railings and a wooden handrail, meets the main staircase. The stairs are stainless too, with treads of safety glass. Outside, a canopy of metal tube and canvas.',
      el: 'Μέσα, μια γέφυρα με σκελετό από ανοξείδωτο, κάγκελα από σωλήνα και ξύλινη χειρολαβή, συναντά την κεντρική σκάλα. Η σκάλα είναι κι αυτή από ανοξείδωτο, με σκαλοπάτια από γυαλί ασφαλείας. Έξω, ένα στέγαστρο από μεταλλικό σωλήνα και καραβόπανο.',
    } },
  { slug: 'latsia', from: 'modern-residence-in-latsia',
    title: { en: 'Modern residence', el: 'Μοντέρνα κατοικία' }, place: { en: 'Latsia', el: 'Λατσιά' },
    tags: { en: ['Glass railings', 'Canopy', 'Barbecue'], el: ['Κάγκελα με γυαλί', 'Στέγαστρο', 'Ψησταριά'] },
    text: {
      en: 'Railings in stainless steel and safety glass, a canopy on stainless posts with canvas on top, and a stainless barbecue with its own extractor hood.',
      el: 'Κάγκελα από ανοξείδωτο και γυαλί ασφαλείας, ένα στέγαστρο σε ανοξείδωτους πασσάλους με καραβόπανο από πάνω, και μια ανοξείδωτη ψησταριά με δικό της απορροφητήρα.',
    } },
  { slug: 'piano-gallery-nicosia', from: 'piano-gallery-in-nicosia',
    title: { en: 'Piano gallery', el: 'Γκαλερί πιάνου' }, place: { en: 'Nicosia', el: 'Λευκωσία' },
    tags: { en: ['Staircase railings'], el: ['Κάγκελα σκάλας'] },
    text: { en: 'Clean, modern metal railings for the gallery staircase.', el: 'Λιτά, μοντέρνα μεταλλικά κάγκελα για τη σκάλα της γκαλερί.' } },
  { slug: 'ekali', from: 'modern-residence-in-ekali',
    title: { en: 'Modern residence', el: 'Μοντέρνα κατοικία' }, place: { en: 'Ekali', el: 'Εκάλη' },
    tags: { en: ['Metal railings', 'Wire mesh'], el: ['Μεταλλικά κάγκελα', 'Πλέγμα'] },
    text: { en: 'Modern metal railings, filled in with stainless steel wire mesh.', el: 'Μοντέρνα μεταλλικά κάγκελα, γεμισμένα με πλέγμα από ανοξείδωτο.' } },
  { slug: 'trachoni', from: 'house-in-trachoni',
    title: { en: 'House', el: 'Οικία' }, place: { en: 'Trachoni', el: 'Τραχώνι' },
    tags: { en: ['Railings', 'Gates', 'Somfy'], el: ['Κάγκελα', 'Καγκελόπορτες', 'Somfy'] },
    text: { en: 'Stainless steel railings outside, and Somfy motors on the swinging gates.', el: 'Εξωτερικά κάγκελα από ανοξείδωτο και μηχανισμοί Somfy στις ανοιγόμενες καγκελόπορτες.' } },
];

export const projectsPage = {
  title: { en: 'Projects', el: 'Έργα' },
  description: { en: 'Selected projects by N.K.S. Vassiliades, from private homes to a piano gallery in Nicosia.', el: 'Επιλεγμένα έργα της Ν.Κ.Σ Βασιλειάδη, από ιδιωτικές κατοικίες μέχρι μια γκαλερί πιάνου στη Λευκωσία.' },
  intro: { en: 'A few jobs we\'re proud of. Mostly family homes, and one piano gallery in Nicosia.', el: 'Μερικές δουλειές που μας κάνουν περήφανους. Κυρίως σπίτια, και μια γκαλερί πιάνου στη Λευκωσία.' },
};

export const about = {
  title: { en: 'Our story', el: 'Η ιστορία μας' },
  description: { en: 'The story of N.K.S. Vassiliades Ltd, a family metalwork business in Limassol founded by Kyriakos Vassiliades.', el: 'Η ιστορία της Ν.Κ.Σ Βασιλειάδη Λτδ, οικογενειακής επιχείρησης μεταλλικών κατασκευών στη Λεμεσό, που ίδρυσε ο Κυριάκος Βασιλειάδης.' },
  opening: { en: 'It all started with a twelve-year-old boy.', el: 'Όλα ξεκίνησαν από ένα αγόρι δώδεκα χρόνων.' },
  kicker: { en: 'Our story', el: 'Η ιστορία μας' },
  chapters: [
    { when: '12', unit: { en: 'years old', el: 'χρονών' }, title: { en: 'Leaving the village', el: 'Φεύγοντας από το χωριό' },
      text: { en: 'Kyriakos left his village, Agia Marina Kelokedaron in Paphos, to look for work in Limassol. He started with odd jobs, with his mind and his eyes wide open.',
        el: 'Ο Κυριάκος έφυγε από το χωριό του, την Αγία Μαρίνα Κελοκεδάρων στην Πάφο, για να βρει δουλειά στη Λεμεσό. Ξεκίνησε με δουλειές του ποδαριού, με το μυαλό και τα μάτια ορθάνοιχτα.' } },
    { when: '1967', unit: { en: '', el: '' }, title: { en: 'Limassol, for good', el: 'Λεμεσός, για πάντα' },
      text: { en: 'In 1967 he settled in Limassol for good. It has been home ever since.',
        el: 'Το 1967 εγκαταστάθηκε για τα καλά στη Λεμεσό. Από τότε είναι το σπίτι του.' } },
    { when: '18', unit: { en: 'years old', el: 'χρονών' }, title: { en: 'A partner at eighteen', el: 'Μέτοχος στα δεκαοχτώ' },
      text: { en: 'At eighteen he was already one of three partners running S.K.S. Vassiliades Ltd. Nobody taught him the trade. He learned it by doing it, day after day.',
        el: 'Στα δεκαοχτώ ήταν ήδη ένας από τους τρεις μετόχους που έτρεχαν τη Σ.Κ.Σ Βασιλειάδη Λτδ. Τη δουλειά δεν του τη δίδαξε κανείς. Την έμαθε κάνοντάς τη, μέρα με τη μέρα.' } },
    { when: '2001', unit: { en: '', el: '' }, title: { en: 'His own workshop', el: 'Το δικό του εργαστήριο' },
      text: { en: 'In March 2001 he went out on his own and founded N.K.S. Vassiliades Ltd: a family business that will take on any metal job, with a soft spot for stainless steel.',
        el: 'Τον Μάρτιο του 2001 ανοίχτηκε μόνος του και ίδρυσε τη Ν.Κ.Σ Βασιλειάδη Λτδ: μια οικογενειακή επιχείρηση που αναλαμβάνει κάθε μεταλλική κατασκευή, με αδυναμία στο ανοξείδωτο.' } },
    { when: { en: 'Today', el: 'Σήμερα' }, unit: { en: '', el: '' }, title: { en: 'Railings, and the odd sculpture', el: 'Κάγκελα, και κάπου κάπου γλυπτά' },
      text: { en: 'Railings for homes, inside and out. Shop displays, dividers, doors, staircases, workbenches and tables, and now and then a sculpture, all over Cyprus and abroad. He still loves a hard job and is always looking for a better way to do it.',
        el: 'Κάγκελα για σπίτια, μέσα και έξω. Προθήκες καταστημάτων, διαχωριστικά, πόρτες, σκάλες, πάγκοι εργασίας και τραπέζια, και κάπου κάπου ένα γλυπτό, σε όλη την Κύπρο και στο εξωτερικό. Ακόμα αγαπά τις δύσκολες δουλειές και ψάχνει πάντα έναν καλύτερο τρόπο.' } },
  ],
  quote: {
    en: 'After more than forty years in metal, we stand behind everything we make and the way we look after you. Bring us an idea and we\'ll make it the way you want it.',
    el: 'Μετά από σαράντα και πλέον χρόνια στο μέταλλο, στεκόμαστε πίσω από ό,τι φτιάχνουμε και από τον τρόπο που σας εξυπηρετούμε. Φέρτε μας μια ιδέα και θα τη φτιάξουμε όπως τη θέλετε.',
  },
  route: { from: { en: 'Agia Marina Kelokedaron', el: 'Αγία Μαρίνα Κελοκεδάρων' }, fromNote: { en: 'Paphos district', el: 'επαρχία Πάφου' }, to: { en: 'Limassol', el: 'Λεμεσός' } },
  stamp: { en: 'N.K.S. VASSILIADES · LIMASSOL · SINCE 2001 · ', el: 'Ν.Κ.Σ ΒΑΣΙΛΕΙΑΔΗ · ΛΕΜΕΣΟΣ · ΑΠΟ ΤΟ 2001 · ' },
  examplesTitle: { en: 'Where to see our work', el: 'Πού θα δείτε τη δουλειά μας' },
  directorTitle: { en: 'The director', el: 'Ο διευθυντής' },
  director: {
    en: [
      'Kyriakos Vassiliades runs N.K.S. Vassiliades Ltd. He comes from Agia Marina Kelokedaron in Paphos and has lived in Limassol since 1967. He is married to Thekla Kantari Vassiliadou. They have five daughters and, so far, nine grandchildren.',
      'He has worked since he was twelve and has run his own company since March 2001. He\'s self-taught and he doesn\'t tire. A difficult job makes his day, and he keeps finding new ways to do the work better.',
    ],
    el: [
      'Ο Κυριάκος Βασιλειάδης είναι ο διευθυντής της Ν.Κ.Σ Βασιλειάδη Λτδ. Κατάγεται από την Αγία Μαρίνα Κελοκεδάρων στην Πάφο και ζει στη Λεμεσό από το 1967. Είναι παντρεμένος με τη Θέκλα Κανταρή Βασιλειάδου. Έχουν πέντε κόρες και, προς το παρόν, εννιά εγγόνια.',
      'Δουλεύει από τα δώδεκά του και έχει τη δική του εταιρεία από τον Μάρτιο του 2001. Είναι αυτοδίδακτος και δεν κουράζεται. Μια δύσκολη δουλειά του φτιάχνει τη μέρα, και βρίσκει συνέχεια νέους τρόπους να κάνει τη δουλειά καλύτερα.',
    ],
  },
  workshopTitle: { en: 'The workshop', el: 'Το εργαστήριο' },
  workshop: { en: 'Our offices and workshop in Limassol. Everything is cut, bent, welded and finished right here.', el: 'Τα γραφεία και το εργαστήριό μας στη Λεμεσό. Εδώ κόβονται, λυγίζουν, κολλιούνται και φινιρίζονται όλα.' },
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
  lede: { en: 'Tell us what you have in mind: a railing, a staircase, a table, a gate. We\'ll take it from there.', el: 'Πείτε μας τι έχετε στο μυαλό σας: κάγκελο, σκάλα, τραπέζι, καγκελόπορτα. Τα υπόλοιπα τα αναλαμβάνουμε εμείς.' },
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
  text: { en: 'Sorry, this page isn\'t here any more. We rebuilt the site, so a few old links lead nowhere.', el: 'Συγγνώμη, αυτή η σελίδα δεν υπάρχει πια. Φτιάξαμε την ιστοσελίδα από την αρχή, οπότε κάποιοι παλιοί σύνδεσμοι δεν οδηγούν πουθενά.' },
  home: { en: 'Back to the homepage', el: 'Πίσω στην αρχική' },
};
