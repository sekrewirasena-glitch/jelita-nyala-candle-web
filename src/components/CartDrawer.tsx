import { useState, useRef } from 'react';
import { Minus, Plus, Trash2, X, MessageCircle, ShoppingBag } from 'lucide-react';
import { CartItem, WHATSAPP_NUMBER, formatRupiah } from '../data/catalog';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [buyerName, setBuyerName] = useState('');
  const [buyerNote, setBuyerNote] = useState('');
  const [nameError, setNameError] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  function buildWhatsAppMessage(): string {
    const cleanName = buyerName.trim() || 'Pelanggan Jelita Nyala';
    const cleanNote = buyerNote.trim() || '-';

    const lines = [
      'Halo Jelita Nyala, saya ingin pesan lilin aromaterapi:',
      '',
      `Nama Pembeli: ${cleanName}`,
      `Catatan: ${cleanNote}`,
      '',
      'Rincian Pesanan:',
      ...items.map((item, idx) => {
        const scentLabel =
          item.scents.length > 1
            ? `${item.scents[0]} + ${item.scents[1]}`
            : item.scents[0];
        const subtotal = formatRupiah(item.price * item.quantity);
        return `${idx + 1}. ${item.name} (${item.weight}) — Aroma: ${scentLabel} x${item.quantity} = ${subtotal}`;
      }),
      '',
      `Total Pembayaran: ${formatRupiah(totalAmount)}`,
      '',
      'Terima kasih!',
    ];

    return lines.join('\n');
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildWhatsAppMessage()
  )}`;

  function handleWhatsAppClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (items.length === 0) {
      e.preventDefault();
      return;
    }
    if (!buyerName.trim()) {
      e.preventDefault();
      setNameError(true);
      nameInputRef.current?.focus();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#23211E]/45 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full flex flex-col shadow-2xl border-l border-[#E4DDD0]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#E4DDD0]">
          <div>
            <h2 id="cart-drawer-title" className="text-lg font-semibold text-[#23211E] font-serif">
              Keranjang Belanja
            </h2>
            <p className="text-xs text-[#665F56] tabular-nums">
              {totalItems} item dipilih
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#4A453E] hover:bg-[#F3EDE2] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-12 h-12 rounded-full bg-[#F3EDE2] flex items-center justify-center text-[#B85D3B] mb-3">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <p className="text-base font-semibold text-[#23211E] mb-1">
                Keranjang masih kosong
              </p>
              <p className="text-sm text-[#665F56] max-w-xs mb-5">
                Pilih ukuran lilin dan varian wangi favoritmu di katalog untuk mulai memesan.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#B85D3B] text-white hover:bg-[#9E4C2E] transition-colors cursor-pointer"
              >
                Lihat Katalog
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#665F56]">
                  Daftar Lilin
                </span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-medium text-[#665F56] hover:text-[#B85D3B] underline underline-offset-2 cursor-pointer"
                >
                  Kosongkan
                </button>
              </div>

              <ul className="space-y-3">
                {items.map((item) => {
                  const scentDisplay =
                    item.scents.length > 1
                      ? `${item.scents[0]} + ${item.scents[1]}`
                      : item.scents[0];
                  return (
                    <li
                      key={item.cartKey}
                      className="flex gap-3.5 p-3.5 bg-white border border-[#E4DDD0] rounded-xl"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-lg object-cover bg-[#F3EDE2] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-[#23211E] leading-tight">
                              {item.name}
                            </h3>
                            <p className="text-xs text-[#665F56] mt-0.5">
                              {item.weight} · {scentDisplay}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`Hapus ${item.name}`}
                            className="p-1.5 text-[#665F56] hover:text-[#B85D3B] rounded-md hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#D8D0C1] rounded-lg bg-[#FAF7F2]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartKey, -1)}
                              aria-label="Kurangi jumlah"
                              className="w-8 h-8 inline-flex items-center justify-center text-[#23211E] hover:bg-[#EFE8DA] rounded-l-lg transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold font-mono tabular-nums text-[#23211E]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartKey, 1)}
                              aria-label="Tambah jumlah"
                              className="w-8 h-8 inline-flex items-center justify-center text-[#23211E] hover:bg-[#EFE8DA] rounded-r-lg transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold font-mono tabular-nums text-[#23211E]">
                            {formatRupiah(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>

        {/* Checkout Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E4DDD0] space-y-4">
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="buyer-name"
                  className="block text-xs font-semibold text-[#23211E] mb-1"
                >
                  Nama Pembeli <span className="text-[#B85D3B]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="buyer-name"
                  type="text"
                  value={buyerName}
                  onChange={(e) => {
                    setBuyerName(e.target.value);
                    if (e.target.value.trim()) setNameError(false);
                  }}
                  placeholder="Contoh: Nadia (Anak Kos Melati)"
                  className={`w-full h-10 px-3 text-sm bg-[#FAF7F2] border rounded-lg text-[#23211E] placeholder:text-[#8E867B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] ${
                    nameError ? 'border-[#B85D3B]' : 'border-[#D8D0C1]'
                  }`}
                />
                {nameError && (
                  <p className="mt-1 text-xs text-[#B85D3B] font-medium">
                    Mohon isi nama pembeli sebelum kirim pesanan ke WhatsApp.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="buyer-note"
                  className="block text-xs font-semibold text-[#23211E] mb-1"
                >
                  Catatan (Opsional)
                </label>
                <input
                  id="buyer-note"
                  type="text"
                  value={buyerNote}
                  onChange={(e) => setBuyerNote(e.target.value)}
                  placeholder="Misal: kirim ke kos, ambil di sekolah, atau kartu ucapan"
                  className="w-full h-10 px-3 text-sm bg-[#FAF7F2] border border-[#D8D0C1] rounded-lg text-[#23211E] placeholder:text-[#8E867B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#EFEAE0]">
              <span className="text-sm font-medium text-[#665F56]">
                Total Belanja
              </span>
              <span className="text-xl font-bold font-mono tabular-nums text-[#23211E]">
                {formatRupiah(totalAmount)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg bg-[#B85D3B] hover:bg-[#9E4C2E] text-white text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Pesan via WhatsApp</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
