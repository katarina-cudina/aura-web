import { formatPrice, type MenuItem } from "@/content/pricelist";

type MenuRowProps = {
  item: MenuItem;
  quantity?: string;
  referenceDate: string;
};

export default function MenuRow({ item, quantity, referenceDate }: MenuRowProps) {
  const { name, note, price, basePrice } = item;
  const hasDetails = Boolean(quantity || note);

  return (
    <li className="flex items-baseline gap-3 border-b border-line-soft py-2.5">
      <div className="flex min-w-0 flex-auto flex-col gap-0.5">
        <span className="text-base leading-[1.35]">{name}</span>
        {hasDetails && (
          <span className="text-[13px] leading-[1.4] text-muted">
            {quantity && <span className="whitespace-nowrap">{quantity}</span>}
            {quantity && note && (
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
            )}
            {note}
          </span>
        )}
      </div>
      <div className="flex flex-none flex-col items-end gap-0.5 text-right">
        <span className="text-base font-medium whitespace-nowrap tabular-nums leading-[normal]">
          {formatPrice(price)}
        </span>
        <span className="pr-0.5 text-xs leading-[1.35] tracking-tight whitespace-nowrap text-muted italic tabular-nums">
          Cijena na {referenceDate}: {formatPrice(basePrice)}
        </span>
      </div>
    </li>
  );
}
