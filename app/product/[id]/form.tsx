import { ColorPicker } from "@/components/color-picker";
import { SizePicker } from "@/components/size-picker";
import { ProductItemData } from "@/lib/types/Product";
import { VariantInterface } from "@/lib/types/Variants";

interface Props {
  data: ProductItemData[];
}

interface GroupedProductVariant {
  [x: VariantInterface['name']]: ProductItemData[];
}

export default async function AddToCardForm({data}: Props) {
  const groupedVariants = data.reduce((acc: GroupedProductVariant, item) => {
    if (!acc[item.variantName]) {
        acc[item.variantName] = [];
    }
    acc[item.variantName].push(item);
    return acc;
  }, {});

  const variantKeys = Object.keys(groupedVariants);
  const sizeKey = variantKeys.find(key => key.toLowerCase().includes('size'));
  const colorKey = variantKeys.find(key => key.toLowerCase().includes('color'));

  return (
    <form>
      {colorKey && <ColorPicker />}
      {sizeKey && <SizePicker data={groupedVariants[sizeKey]} />}

      <button
        type="submit"
        className="mt-8 flex w-full items-center justify-center rounded-md border border-transparent bg-slate-600 px-8 py-3 text-base font-medium text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
      >
        Add to cart
      </button>
    </form>
  )
}