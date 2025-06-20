'use client';

import clsx from 'clsx';
import { Dispatch, SetStateAction, useState } from 'react';
import { RadioGroup } from '@headlessui/react';
import { ProductItemData, ProductItemInterface } from '@/lib/types/Product';

export function VariantPicker({
  data,
  onChange,
}: {
  data: ProductItemData[];
  onChange?: (id: number) => void;
}) {
  const [selectedItem, seSelectedItem] = useState<ProductItemInterface['id'] | undefined>(0);

  const handleChange = (value: number) => {
    seSelectedItem(value);
    onChange?.(value);
  };


  return (
    <div className="mt-8">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-900">Variant</h2>
      </div>

      <RadioGroup
        value={selectedItem}
        onChange={(value) => handleChange(value)}
        className="mt-2"
      >
        <RadioGroup.Label className="sr-only">Choose variant</RadioGroup.Label>
        <div className="grid gap-2 auto-cols-max grid-flow-col">
          {data.map((item) => (
            <RadioGroup.Option
              key={item.productItemID}
              value={item.productItemID}
              className={({ active, checked }) =>
                clsx(
                  item.inStockQty > 0
                    ? 'cursor-pointer focus:outline-none'
                    : 'cursor-not-allowed opacity-25',
                  active ? 'ring-2 ring-slate-500 ring-offset-2' : '',
                  checked
                    ? 'border-slate-700 hover:bg-slate-100 text-slate-700'
                    : 'border-gray-200 bg-white text-gray-900 hover:bg-gray-50',
                  'flex items-center justify-center gap-2 rounded-md border py-3 px-3 text-sm font-medium uppercase text-slate-500 sm:flex-1',
                )
              }
              disabled={item.inStockQty > 0 ? false : true}
            >
              {item.variationOptionHexCode && (<div className={clsx("w-5 h-5 rounded-full")} style={{backgroundColor: item.variationOptionHexCode}}></div>)}
              <RadioGroup.Label as="span">{item.variationOptionValue}</RadioGroup.Label>
            </RadioGroup.Option>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
