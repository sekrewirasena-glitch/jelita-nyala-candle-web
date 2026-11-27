import { useState, useEffect } from 'react';
import { Check, Flame, ShoppingBag } from 'lucide-react';
import { ProductItem, SCENTS, formatRupiah } from '../data/catalog';

interface ProductCardProps {
  product: ProductItem;
  preferredScent: string;
  onAddToCart: (product: ProductItem, scents: string[], openDrawer: boolean) => void;
}

export function ProductCard({ product, preferredScent, onAddToCart }: ProductCardProps) {
  const [scentOne, setScentOne] = useState<string>(preferredScent);
  const [scentTwo, setScentTwo] = useState<string>(
    preferredScent === SCENTS[0].name ? SCENTS[2].name : SCENTS[0].name
  );
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setScentOne(preferredScent);
    if (product.isDuo && preferredScent === scentTwo) {
      const alternate = SCENTS.find((s) => s.name !== preferredScent)?.name ?? SCENTS[1].name;
      setScentTwo(alternate);
    }
  }, [preferredScent, product.isDuo]);

  const selectedScents = product.isDuo ? [scentOne, scentTwo] : [scentOne];
  const activeScentNote = SCENTS.find((s) => s.name === scentOne)?.bestFor ?? '';

  function handleAdd(openDrawer: boolean) {
    onAddToCart(product, selectedScents, openDrawer);
    if (!openDrawer) {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1400);
    }
  }

  return (
    <article className="group flex flex-col bg-white border border-[#E4DDD0] rounded-xl overflow-hidden transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Product Photography (4:3) */}
      <div className="relative aspect-[4/3] w-full bg-[#F3EDE2] overflow-hidden">
        {!imgError ? (
          <img
            src={product.image}
            alt={`${product.name} ${product.weight} — ${product.vessel}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#F3EDE2] to-[#E6DEC9] text-[#665F56]">
            <Flame className="w-8 h-8 mb-2 text-[#B85D3B]" strokeWidth={1.5} />
            <span className="text-sm font-medium text-[#23211E]">{product.name}</span>
            <span className="text-xs text-[#665F56]">{product.weight}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Quiet Metadata Kicker (Zero-Pill) */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#665F56] mb-1.5">
          <div className="flex items-center gap-1.5 truncate">
            <span className="font-mono">{product.weight}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.burnTime}</span>
          </div>
          {product.highlightTag && (
            <span className="text-[11px] font-semibold tracking-wide text-[#B85D3B] whitespace-nowrap shrink-0">
              {product.highlightTag}
            </span>
          )}
        </div>

        {/* Title & Price */}
        <div className="flex items-baseline justify-between gap-3 mb-1.5">
          <h3 className="text-lg font-semibold text-[#23211E] leading-snug">
            {product.name}
          </h3>
          <span className="text-base font-semibold text-[#23211E] font-mono tabular-nums whitespace-nowrap shrink-0">
            {formatRupiah(product.price)}
          </span>
        </div>

        <p className="text-xs font-medium text-[#5D6B52] mb-2">
          {product.vessel}
        </p>

        <p className="text-sm text-[#665F56] leading-relaxed mb-4">
          {product.description}
        </p>

        {/* Scent Selector(s) */}
        <div className="mt-auto space-y-2.5 pt-3 border-t border-[#EFEAE0]">
          <div>
            <label
              htmlFor={`scent-1-${product.id}`}
              className="block text-xs font-medium text-[#4A453E] mb-1"
            >
              {product.isDuo ? 'Pilih Aroma 1' : 'Pilih Varian Wangi'}
            </label>
            <select
              id={`scent-1-${product.id}`}
              value={scentOne}
              onChange={(e) => setScentOne(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-[#FAF7F2] border border-[#D8D0C1] rounded-lg text-[#23211E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] cursor-pointer"
            >
              {SCENTS.map((scent) => (
                <option key={scent.id} value={scent.name}>
                  {scent.name}
                </option>
              ))}
            </select>
            {!product.isDuo && (
              <p className="mt-1 text-[11px] text-[#665F56] truncate">
                Cocok untuk: {activeScentNote}
              </p>
            )}
          </div>

          {product.isDuo && (
            <div>
              <label
                htmlFor={`scent-2-${product.id}`}
                className="block text-xs font-medium text-[#4A453E] mb-1"
              >
                Pilih Aroma 2
              </label>
              <select
                id={`scent-2-${product.id}`}
                value={scentTwo}
                onChange={(e) => setScentTwo(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#FAF7F2] border border-[#D8D0C1] rounded-lg text-[#23211E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] cursor-pointer"
              >
                {SCENTS.map((scent) => (
                  <option key={scent.id} value={scent.name}>
                    {scent.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => handleAdd(false)}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 text-xs font-semibold rounded-lg border border-[#D4CBB9] bg-[#FAF7F2] text-[#23211E] hover:bg-[#F0E9DC] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B]"
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#5D6B52]" />
                  <span>Ditambahkan</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Keranjang</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleAdd(true)}
              className="inline-flex items-center justify-center h-10 px-3 text-xs font-semibold rounded-lg bg-[#B85D3B] text-white hover:bg-[#9E4C2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85D3B] focus-visible:ring-offset-2"
            >
              Beli Langsung
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
