import { product } from '@/app/data';
import { ProductInterface, ProductItemData } from '@/lib/types/Product';

interface Props {
  name: ProductInterface['name'];
  price: ProductItemData['price'];
  selectedPrice: number;
}

export function ProductHeading({name, price, selectedPrice}: Props) {
  return (
    <div className="flex justify-between">
      <h1 className="text-xl font-medium text-gray-900">{name}</h1>
      <p className="text-xl font-medium text-gray-900 min-w-[100px] text-right">₱ {selectedPrice || price}</p>
    </div>
  );
}
