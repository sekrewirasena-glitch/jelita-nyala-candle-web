import { useState, useEffect } from 'react';
import {
  ShoppingBag,
  ArrowDown,
  Copy,
  Check,
  MessageCircle,
  Instagram,
  Flame,
} from 'lucide-react';
import {
  PRODUCTS,
  SCENTS,
  PURIFICATION_STEPS,
  WHATSAPP_NUMBER,
  CartItem,
  ProductItem,
  formatRupiah,
} from './data/catalog';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';

const HERO_IMAGE = '/src/assets/images/hero_jelita_nyala_1795746937754.jpg';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [preferredScent, setPreferredScent] = useState<string>(SCENTS[0].name);
  const [heroImgError, setHeroImgError] = useState(false);
  const [copiedType, setCopiedType] = useState<'link' | 'bio' | null>(null);
  const [bioLink, setBioLink] = useState('https://jelitanyala.id');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.href) {
      setBioLink(window.location.href.split('#')[0]);
    }
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function handleAddToCart(
    product: ProductItem,
    scents: string[],
    openDrawer: boolean
  ) {
    const cartKey = `${product.id}__${scents.join('__')}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          name: product.name,
          weight: product.weight,
          price: product.price,
          scents,
          quantity: 1,
          image: product.image,
        },
      ];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    }
  }

  function handleUpdateQty(cartKey: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveItem(cartKey: string) {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }

  function handleClearCart() {
    setCart([]);
  }

  async function handleCopy(text: string, type: 'link' | 'bio') {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 1800);
    } catch {
      setCopiedType(null);
    }
  }

  const igBioTemplate = [
    'Jelita Nyala | Lilin Aromaterapi Jelantah Murni',
    'Teman meja belajar, kamar kos & kado hemat (Rp9rb–Rp20rb)',
    'Bebas bau gorengan · Disaring arang aktif',
    `Pesan cepat di sini: ${bioLink}`,
  ].join('\n');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#23211E]">
      {/* Top Bar Contract: 1 row, 3 zones */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E4DDD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="font-serif text-xl font-semibold tracking-tight text-[#23211E] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] rounded"
          >
            Jelita Nyala
          </a>

          {/* Zone 2: Concise Nav Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A453E]"
          >
            <a
              href="#katalog"
              className="hover:text-[#B85D3B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Katalog
            </a>
            <a
              href="#aroma"
              className="hover:text-[#B85D3B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              5 Aroma
            </a>
            <a
              href="#pemurnian"
              className="hover:text-[#B85D3B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Pemurnian
            </a>
            <a
              href="#bio-ig"
              className="hover:text-[#B85D3B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bio Instagram
            </a>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#23211E] hover:bg-[#3A3631] text-[#FAF7F2] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] focus-visible:ring-offset-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Keranjang</span>
              <span className="font-mono tabular-nums text-[#E9B89F]">
                ({totalCartCount})
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Section 1: Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D6B52] mb-4">
                <span>Minyak Jelantah Murni</span>
                <span aria-hidden="true">·</span>
                <span>Ramah Lingkungan</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">Rp9.000–Rp20.000</span>
              </div>

              <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.35rem)] font-semibold leading-[1.12] tracking-tight text-[#23211E] text-balance mb-5">
                Cahaya tenang untuk meja belajar dan kamar kos.
              </h1>

              <p className="text-base text-[#4A453E] leading-relaxed max-w-xl mb-7">
                Jelita Nyala mengolah minyak jelantah rumah tangga melalui
                penyaringan arang aktif menjadi lilin aromaterapi bersih bebas
                bau gorengan. Dirancang hemat untuk menemani fokus belajar,
                suasana kamar kos, hingga kado teman sekolah dan kuliah.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#katalog"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-[#B85D3B] hover:bg-[#9E4C2E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] focus-visible:ring-offset-2"
                >
                  <span>Pilih Lilin &amp; Aroma</span>
                  <ArrowDown className="w-4 h-4" />
                </a>

                <a
                  href="#pemurnian"
                  className="inline-flex items-center h-11 px-2 text-sm font-semibold text-[#23211E] hover:text-[#B85D3B] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  Lihat Cara Pemurnian
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E4DDD0] grid grid-cols-3 gap-4 max-w-md">
                <div>
                  <p className="text-xs text-[#665F56] mb-0.5">Harga Maksimal</p>
                  <p className="text-base font-semibold font-mono tabular-nums text-[#23211E]">
                    Rp20.000
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#665F56] mb-0.5">Pilihan Wangi</p>
                  <p className="text-base font-semibold font-mono tabular-nums text-[#23211E]">
                    5 Varian
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#665F56] mb-0.5">Durasi Bakar</p>
                  <p className="text-base font-semibold font-mono tabular-nums text-[#23211E]">
                    6–18 Jam
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Media */}
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#E4DDD0] bg-[#F3EDE2]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Lilin aromaterapi Jelita Nyala menyala hangat di meja belajar pelajar dan mahasiswa"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#F3EDE2] to-[#E6DEC9] text-center">
                    <Flame className="w-10 h-10 text-[#B85D3B] mb-3" strokeWidth={1.5} />
                    <p className="font-serif text-xl font-semibold text-[#23211E]">
                      Jelita Nyala
                    </p>
                    <p className="text-sm text-[#665F56] mt-1">
                      Lilin Aromaterapi Minyak Jelantah Murni
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Katalog Produk Interaktif */}
        <section
          id="katalog"
          className="border-t border-[#E4DDD0] bg-[#F6F1E8] py-14 lg:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
              <div>
                <p className="text-xs font-medium text-[#5D6B52] mb-1.5">
                  Katalog Hemat Pelajar &amp; Mahasiswa
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#23211E]">
                  Pilih Ukuran &amp; Varian Wangi
                </h2>
              </div>

              {/* Quick Global Scent Selector */}
              <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#E4DDD0]">
                {SCENTS.map((scent) => {
                  const active = preferredScent === scent.name;
                  return (
                    <button
                      key={scent.id}
                      type="button"
                      onClick={() => setPreferredScent(scent.name)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] ${
                        active
                          ? 'bg-[#B85D3B] text-white'
                          : 'text-[#4A453E] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {scent.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  preferredScent={preferredScent}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: 5 Varian Aroma */}
        <section id="aroma" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#5D6B52] mb-1.5">
                Panduan Aroma
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#23211E]">
                5 Varian Wangi Pilihan
              </h2>
            </div>
            <p className="text-sm text-[#665F56] max-w-md">
              Klik salah satu aroma di bawah untuk langsung menerapkannya pada
              pilihan katalog di atas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SCENTS.map((scent, idx) => {
              const isSelected = preferredScent === scent.name;
              return (
                <button
                  key={scent.id}
                  type="button"
                  onClick={() => setPreferredScent(scent.name)}
                  className={`text-left p-5 rounded-xl border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] ${
                    isSelected
                      ? 'bg-white border-[#B85D3B] shadow-sm'
                      : 'bg-white/70 border-[#E4DDD0] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-[#665F56] mb-2">
                    <span className="font-mono tabular-nums">
                      0{idx + 1}
                    </span>
                    {isSelected && (
                      <span className="text-[11px] font-semibold text-[#B85D3B]">
                        Dipilih
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-[#23211E] mb-1.5">
                    {scent.name}
                  </h3>
                  <p className="text-xs text-[#4A453E] leading-relaxed mb-3">
                    {scent.shortNote}
                  </p>
                  <p className="text-xs font-medium text-[#5D6B52] pt-2.5 border-t border-[#EFEAE0]">
                    {scent.bestFor}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 4: Tentang Bahan & Pemurnian */}
        <section
          id="pemurnian"
          className="border-t border-[#E4DDD0] bg-[#EEF1EA] py-14 lg:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium text-[#5D6B52] mb-1.5">
                Tentang Bahan &amp; Pemurnian
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#23211E] mb-3">
                Dari minyak jelantah dapur, dimurnikan dengan arang aktif.
              </h2>
              <p className="text-sm sm:text-base text-[#4A453E] leading-relaxed">
                Setiap liter minyak jelantah yang terbuang bisa mencemari air.
                Kami mengolahnya lewat empat tahap pemurnian sederhana namun
                ketat agar menghasilkan lilin padat, bersih, dan wangi nyaman
                untuk ruangan tertutup.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PURIFICATION_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#FAF7F2] border border-[#D8DFD0] rounded-xl p-5"
                >
                  <span className="inline-block font-mono text-xs font-semibold text-[#5D6B52] mb-2 tabular-nums">
                    Tahap {item.step}
                  </span>
                  <h3 className="text-base font-semibold text-[#23211E] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A453E] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Link Siap Pasang Bio Instagram & Pesan */}
        <section id="bio-ig" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div className="bg-white border border-[#E4DDD0] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-medium text-[#5D6B52]">
                Tautan Bio Instagram &amp; Pemesanan
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#23211E]">
                Siap pasang di bio Instagram atau bagikan ke teman kos.
              </h2>
              <p className="text-sm sm:text-base text-[#4A453E] leading-relaxed max-w-xl">
                Salin tautan toko ini untuk dipasang langsung pada kolom Website
                di profil Instagram{' '}
                <span className="font-semibold text-[#23211E]">
                  @jelitanyala.id
                </span>
                , atau langsung kirim pesan ke WhatsApp admin untuk tanya stok
                dan pengiriman area kampus serta sekolah.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Halo Jelita Nyala, saya ingin tanya varian lilin aromaterapi yang ready hari ini.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#B85D3B] hover:bg-[#9E4C2E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat WhatsApp Admin</span>
                </a>

                <a
                  href="https://instagram.com/jelitanyala.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[#D4CBB9] bg-[#FAF7F2] hover:bg-[#F0E9DC] text-[#23211E] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@jelitanyala.id</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#E4DDD0] rounded-xl p-5 space-y-4">
              <div>
                <label
                  htmlFor="ig-bio-link"
                  className="block text-xs font-semibold text-[#23211E] mb-1.5"
                >
                  Tautan Toko (Link Bio Instagram)
                </label>
                <div className="flex gap-2">
                  <input
                    id="ig-bio-link"
                    type="text"
                    readOnly
                    value={bioLink}
                    className="flex-1 min-w-0 h-10 px-3 text-xs font-mono bg-white border border-[#D8D0C1] rounded-lg text-[#4A453E] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(bioLink, 'link')}
                    className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-[#23211E] hover:bg-[#3A3631] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedType === 'link' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E4DDD0]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#23211E]">
                    Template Teks Bio Instagram
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(igBioTemplate, 'bio')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#B85D3B] hover:text-[#9E4C2E] cursor-pointer"
                  >
                    {copiedType === 'bio' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Bio Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Teks Bio</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-xs text-[#4A453E] whitespace-pre-wrap font-sans leading-relaxed bg-white p-3 rounded-lg border border-[#E4DDD0]">
                  {igBioTemplate}
                </pre>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Floating Cart Summary Bar (Only appears when items > 0 and <= 15% viewport height) */}
      {totalCartCount > 0 && !isCartOpen && (
        <div className="md:hidden fixed bottom-4 inset-x-4 z-30">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full h-12 px-4 rounded-xl bg-[#23211E] text-[#FAF7F2] shadow-lg flex items-center justify-between text-sm font-semibold cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#E9B89F]" />
              <span className="tabular-nums">{totalCartCount} item di keranjang</span>
            </span>
            <span className="font-mono tabular-nums text-[#E9B89F]">
              {formatRupiah(totalCartPrice)}
            </span>
          </button>
        </div>
      )}

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#E4DDD0] bg-[#FAF7F2] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#665F56]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-serif text-sm font-semibold text-[#23211E]">
              Jelita Nyala
            </span>
            <span aria-hidden="true">·</span>
            <span>Lilin Aromaterapi Minyak Jelantah Murni</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Rp9.000–Rp20.000</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#23211E] underline underline-offset-2"
            >
              WhatsApp: 0851-9431-4398
            </a>
            <a
              href="#katalog"
              className="hover:text-[#23211E] underline underline-offset-2"
            >
              Kembali ke Katalog
            </a>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
