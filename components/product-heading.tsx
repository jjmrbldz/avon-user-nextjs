import { product } from '@/app/data';
import { ProductInterface, ProductItemData } from '@/lib/types/Product';

interface Props {
  name: ProductInterface['name'];
  price: ProductItemData['price'];
  createdByFName: ProductItemData['createdByFName'];
  selectedPrice: number;
}

export function ProductHeading({name, price, selectedPrice, createdByFName}: Props) {
  return (
    <div className="">
      <div className="flex justify-between mb-1">
        <h1 className="text-xl font-medium text-gray-900">{name}</h1>
        <p className="text-xl font-medium text-gray-900 min-w-[100px] text-right">₱ {selectedPrice || price}</p>
      </div>
      <div className="text-base font-medium text-gray-400">by: {createdByFName || 'Admin'}</div>
    </div>
  );
}
