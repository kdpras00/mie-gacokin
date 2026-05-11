// ===========================
// DATA
// ===========================
const WHATSAPP_NUMBER = '6289675585883'; // Change this!

const menuItems = [
  // ── MIE ──
  { id: 1,  name: 'Mie Jebew Level 1-5',      category: 'mie',     price: 12000, popular: true,  emoji: '🍜', image: 'assets/productmie.jpeg',            desc: 'Mie kenyal kuah gurih, topping ayam suwir, telur rebus & bawang goreng' },
  { id: 2,  name: 'Mie Telor Spesial',       category: 'mie',     price: 15000, popular: true,  emoji: '🍜', image: 'assets/mietelor.jpeg',              desc: 'Mie telor kenyal lezat dengan kuah kaldu ayam, topping komplit' },
  { id: 3,  name: 'Kwetiau Chili Oil',       category: 'mie',     price: 15000, popular: false, emoji: '🌶️', image: 'assets/kwetiauchilioil.jpeg',       desc: 'Kwetiau goreng pedas dengan chili oil khas, aroma wangi menggugah selera' },
  { id: 4,  name: 'Kwetiau Goreng Pangsit',  category: 'mie',     price: 15000, popular: false, emoji: '🍜', image: 'assets/kwetiaugorengpangsit.jpeg',  desc: 'Kwetiau goreng kering dengan topping pangsit goreng crispy' },
  { id: 19, name: 'Indomie Pangsit',         category: 'mie',     price: 15000, popular: false, emoji: '🍜', image: 'assets/indomiepangsit.jpeg',        desc: 'Indomie spesial disajikan bersama pangsit goreng dan kuah gurih' },
  // ── NASI ──
  { id: 15, name: 'Nasi Goreng Kampung',     category: 'nasi',    price: 15000, popular: true,  emoji: '🍚', image: 'assets/nasigorengkampung.jpeg',     desc: 'Nasi goreng kampung khas dengan kecap manis, telur, dan lalapan segar' },
  // ── PANGSIT ──
  { id: 5,  name: 'Pangsit Goreng',          category: 'pangsit', price: 12000, popular: true,  emoji: '🥟', image: 'assets/productpangsit.jpeg',        desc: 'Pangsit isi ayam cincang, digoreng crispy, cocok jadi teman mie' },
  { id: 6,  name: 'Pangsit Rebus',           category: 'pangsit', price: 12000, popular: false, emoji: '🥟', image: 'assets/productpangsit.jpeg',        desc: 'Pangsit rebus kenyal isi udang & ayam, disajikan dengan kuah kaldu' },
  // ── CEMILAN ──
  { id: 12, name: 'Baso Goreng',             category: 'cemilan', price: 12000, popular: true,  emoji: '🥙', image: 'assets/basocemilan.jpeg',           desc: 'Baso kentang goreng crispy, gurih dan kenyal, cocok buat cemilan' },
  { id: 13, name: 'Kentang Goreng',          category: 'cemilan', price: 15000, popular: false, emoji: '🍟', image: 'assets/kentanggorengccemilan.jpeg',  desc: 'Kentang goreng renyah dengan saus sambal dan mayonaise' },
  { id: 14, name: 'Mix Platter',             category: 'cemilan', price: 18000, popular: false, emoji: '🍽️', image: 'assets/mixplattercemilan.jpeg',     desc: 'Kombinasi cemilan pilihan: baso, kentang, dan gorengan dalam satu piring' },
  // ── MINUM ──
  { id: 8,  name: 'Es Teh Manis',            category: 'minum',   price: 5000,  popular: true,  emoji: '🧋', image: 'assets/estehmanis.jpg',             desc: 'Teh manis dingin segar, cocok diminum bareng mie panas' },
  { id: 9,  name: 'Nutrisari Leci',          category: 'minum',   price: 5000,  popular: false, emoji: '🍹', image: 'assets/nutrisarileci.jpeg',          desc: 'Minuman sari buah leci segar, manis dan menyegarkan' },
  { id: 10, name: 'Nutrisari Mangga',        category: 'minum',   price: 5000,  popular: false, emoji: '🥭', image: 'assets/nutrisarimanggagandaria.png', desc: 'Sari buah mangga gandaria khas Indonesia, legit dan segar' },
  { id: 16, name: 'Nutrisari Sirsak',        category: 'minum',   price: 5000,  popular: false, emoji: '🍈', image: 'assets/nutrisarisirsak.png',         desc: 'Sari buah sirsak asam manis yang unik dan menyegarkan' },
  { id: 17, name: 'Nutrisari Strawberry',    category: 'minum',   price: 5000,  popular: false, emoji: '🍓', image: 'assets/nutrisaristrawberry.png',     desc: 'Sari buah strawberry merah segar dengan rasa manis asam' },
  { id: 18, name: 'Nutrisari Sweet Guava',   category: 'minum',   price: 5000,  popular: false, emoji: '🍐', image: 'assets/nutsarisweetguava.jpeg',      desc: 'Sari jambu biji manis, wangi dan bikin seger banget' },
];
