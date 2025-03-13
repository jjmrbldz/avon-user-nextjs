import { product } from '@/app/data';
import { ProductInterface } from '@/lib/types/Product';

interface Props {
  description: ProductInterface['description'];
}

export function ProductDetails({description}: Props) {
  return (
    <div className="mt-10">
      <h2 className="text-sm font-medium text-gray-900">Description</h2>

      <div
        className="prose prose-sm mt-4 text-gray-500"
      >{description}</div>
      {/* <div
        className="prose prose-sm mt-4 text-gray-500"
        dangerouslySetInnerHTML={{ __html: description }}
      /> */}
    </div>
  );
}
