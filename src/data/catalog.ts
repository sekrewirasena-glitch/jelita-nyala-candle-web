export interface ScentOption {
  id: string;
  name: string;
  shortNote: string;
  bestFor: string;
}

export interface ProductItem {
  id: string;
  name: string;
  weight: string;
  price: number;
  vessel: string;
  burnTime: string;
  highlightTag?: string;
  isDuo?: boolean;
  image: string;
  description: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  weight: string;
  price: number;
  scents: string[];
  quantity: number;
  image: string;
}

export const WHATSAPP_NUMBER = '6285194314398';

export const SCENTS: ScentOption[] = [
  {
    id: 'roasted-coffee',
    name: 'Roasted Coffee',
    shortNote: 'Biji kopi sangrai hangat & pahit lembut',
    bestFor: 'Fokus nugas & begadang',
  },
  {
    id: 'warm-vanilla',
    name: 'Warm Vanilla',
    shortNote: 'Vanila krim manis yang tidak menyengat',
    bestFor: 'Suasana kamar kos nyaman',
  },
  {
    id: 'calming-lavender',
    name: 'Calming Lavender',
    shortNote: 'Bunga lavender lembut yang menenangkan',
    bestFor: 'Relaksasi sebelum tidur',
  },
  {
    id: 'lemongrass-citrus',
    name: 'Lemongrass Citrus',
    shortNote: 'Sereh segar berpadu kulit jeruk cerah',
    bestFor: 'Usir pengap ruang belajar',
  },
  {
    id: 'spiced-tea-sandalwood',
    name: 'Spiced Tea / Sandalwood',
    shortNote: 'Teh rempah hangat dengan sentuhan cendana',
    bestFor: 'Baca buku & waktu santai',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'mini-pocket',
    name: 'Mini / Pocket',
    weight: '30 gr',
    price: 9000,
    vessel: 'Jar kaca mini / tin can',
    burnTime: '6–8 jam',
    image: '/src/assets/images/product_mini_pocket_1795746937351.jpg',
    description: 'Ukuran ringkas pas untuk sudut meja belajar atau coba varian aroma baru.',
  },
  {
    id: 'reguler',
    name: 'Reguler',
    weight: '50 gr',
    price: 15000,
    vessel: 'Jar kaca tutup aluminium',
    burnTime: '10–12 jam',
    highlightTag: 'Best Seller',
    image: '/src/assets/images/product_reguler_1795746937980.jpg',
    description: 'Favorit penghuni kos dengan tutup aluminium rapi agar aroma terjaga saat tidak dipakai.',
  },
  {
    id: 'maxi-kado',
    name: 'Maxi / Kado',
    weight: '70 gr',
    price: 20000,
    vessel: 'Jar kaca + box kado',
    burnTime: '15–18 jam',
    image: '/src/assets/images/product_maxi_kado_1795746939238.jpg',
    description: 'Sudah termasuk box kado dan tali rami, siap diberikan untuk ulang tahun atau wisuda teman.',
  },
  {
    id: 'paket-duo',
    name: 'Paket Duo Aroma',
    weight: '2 x 30 gr',
    price: 17000,
    vessel: '2 varian wangi + box kraft',
    burnTime: '12–16 jam',
    isDuo: true,
    image: '/src/assets/images/product_duo_aroma_1795746939373.jpg',
    description: 'Pilih dua aroma berbeda dalam satu kemasan kraft hemat untuk pagi fokus dan malam rileks.',
  },
];

export interface PurificationStep {
  step: string;
  title: string;
  detail: string;
}

export const PURIFICATION_STEPS: PurificationStep[] = [
  {
    step: '01',
    title: 'Penyaringan Berlapis',
    detail: 'Minyak jelantah dikumpulkan lalu disaring bertahap menggunakan saringan halus untuk memisahkan seluruh sisa partikel gorengan.',
  },
  {
    step: '02',
    title: 'Penjernihan Arang Aktif',
    detail: 'Minyak direndam dan disaring bersama arang aktif (activated charcoal) guna menyerap warna keruh serta menghilangkan bau gorengan.',
  },
  {
    step: '03',
    title: 'Pencampuran Wax Pengeras',
    detail: 'Minyak murni dipadukan dengan wax pengeras alami agar lilin memadat stabil di suhu kamar kos, terbakar merata, dan minim jelaga.',
  },
  {
    step: '04',
    title: 'Infusi Fragrance Oil',
    detail: 'Diberi fragrance oil takaran seimbang pada suhu terkontrol sehingga aroma lembut menyebar di meja belajar tanpa membuat pusing.',
  },
];

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}
