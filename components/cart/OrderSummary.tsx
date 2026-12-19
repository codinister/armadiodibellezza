'use client';

import LoadingButton from '@/components/ui/LoadingButton';
import DeliveryDetailsForm from '@/components/cart/forms/DeliveryDetailsForm';
import SummaryLine from './SummaryLine';
import { DeliveryDetails } from '@/clientTypes/itemTypes';

type Props = {
  itemCount: number;
  subtotal: number;
  onCheckout: (details: DeliveryDetails) => void;
};

const money = (value: number) => `$${value.toFixed(2)}`;

export default function OrderSummary({
  itemCount,
  subtotal,
  onCheckout,
}: Props) {
  return (
    <aside className="h-fit border border-[#e8e8e8] bg-white">

      <div className="border-t border-[#e8e8e8] p-5 sm:p-6">
        <SummaryLine
          label="Total (tax excl.)"
          value={money(subtotal)}
          strong
        />
        <div className="mt-4 flex justify-between text-xs text-[#777]">
          <span>Taxes</span>
          <span>$0.00</span>
        </div>
      </div>
      <div className="border-t border-[#e8e8e8] p-5 sm:p-6">
        <DeliveryDetailsForm onSubmit={onCheckout}>
          <LoadingButton type="submit" loading={false} className="w-full">
            Proceed to checkout
          </LoadingButton>
        </DeliveryDetailsForm>
      </div>
    </aside>
  );
}
