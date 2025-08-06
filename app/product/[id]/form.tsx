'use client'

import ProductQuantityInput from "@/components/product-qty-input";
import { VariantPicker } from "@/components/size-picker";
import { CartPayload } from "@/lib/types/Cart";
import { ProductInterface, ProductItemData, ProductItemInterface } from "@/lib/types/Product";
import { VariantInterface } from "@/lib/types/Variants";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { AddToCart } from "./actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface Props {
  data: ProductInterface;
  setSelectedPrice: Dispatch<SetStateAction<number>>;
}

interface GroupedProductVariant {
  [x: VariantInterface['name']]: ProductItemData[];
}

export default function AddToCardForm({data, setSelectedPrice}: Props) {
  const router = useRouter()
  const [formData, setFormdata] = useState<CartPayload>({
    productItemID: 0,
    quantity: 0
  });
  const [inStockQty, setInStockQty] = useState<number>(data.productItems.reduce((acc, {inStockQty}) => {
    acc += inStockQty;
    return acc;
  }, 0))

  const handleChange = (value: number, name: keyof CartPayload) => {
    setFormdata((prev) => ({
      ...prev,
      [name]: value,
      // quantity: 0
    }))
    // console.log(value)
    if (name == 'productItemID') {
      setInStockQty(data.productItems.find(item => item.productItemID == value)?.inStockQty || 0)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await AddToCart(formData);
      toast[res.success ? 'success': 'error'](res.message);
      if (res.success) {
        setFormdata({
          productItemID: 0,
          quantity: 0
        });
        router.push('/')
      }
      // console.log(res)
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    if (formData.productItemID) {
      const item = data.productItems.find(item => item.productItemID === formData.productItemID)
      if (item) setSelectedPrice(item.price);
    }
    
  }, [formData])

  return (
    <form onSubmit={handleSubmit}>
      <VariantPicker data={data.productItems} onChange={(value) => handleChange(value, "productItemID")} />
      <ProductQuantityInput
        remainingStock={inStockQty}
        onChange={(value) => handleChange(value, "quantity")}
      />
      <button
        type="submit"
        className="mt-8 flex w-full items-center justify-center rounded-md border border-transparent bg-slate-600 px-8 py-3 text-base font-medium text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
        disabled={inStockQty < 1}
      >
        Add to cart
      </button>
    </form>
  )
}