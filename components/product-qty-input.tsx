import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

interface ProductQuantityInputProps {
  remainingStock: number;
  onChange?: (quantity: number) => void;
}

const ProductQuantityInput: React.FC<ProductQuantityInputProps> = ({
  remainingStock,
  onChange,
}) => {
  const [quantity, setQuantity] = useState(1);

  const handleChange = (value: number) => {
    if (value < 1) value = 1;
    if (value > remainingStock) value = remainingStock;
    setQuantity(value);
    onChange?.(value);
  };

  useEffect(() => {
    if (remainingStock) {
      setQuantity(1);
      handleChange(1);
    }
  }, [remainingStock])

  return (
    <div className="mt-8">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-medium text-gray-900">Quantity</h2>
        <div className="text-sm font-medium text-gray-400">In stock: {remainingStock}</div>
      </div>
      <div className="flex items-center space-x-2 mt-2">
        <button
          type="button"
          onClick={() => handleChange(quantity - 1)}
          disabled={quantity <= 1}
          className="p-2 border rounded-lg bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <MinusIcon height={16} width={16} />
        </button>
        <input
          type="number"
          value={quantity}
          onChange={(e) => handleChange(parseInt(e.target.value) || 1)}
          className="w-14 text-center border rounded-lg p-2 outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          min={1}
          max={remainingStock}
        />
        <button
          type="button"
          onClick={() => handleChange(quantity + 1)}
          disabled={quantity >= remainingStock}
          className="p-2 border rounded-lg bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <PlusIcon height={16} width={16} />
        </button>
      </div>
    </div>
  );
};

export default ProductQuantityInput;
