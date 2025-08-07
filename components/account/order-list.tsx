'use client'

import { Order } from "@/lib/types/ShopOrder";
import NumberFormatter from "../number-formatter";
import Button from "../button";
import StarRating from "../star-rating";
import { useEffect, useState } from "react";
import submitReview, { cancelOrder } from "@/app/account/orders/[status]/actions";
import { toast } from "sonner";
import FormattedDate from "./date-text";
import { useRouter } from "next/navigation";

export interface ReviewFormProps {
  productItemID: null | number;
  rateValue: number | null;
  comment: string;
}


export default function OrderList({orders}:{orders: Order[] | null}) {
  const [formData, setFormData] = useState<ReviewFormProps>({
    productItemID: null,
    rateValue: null,
    comment: ""
  });
  const [loading, setLoading] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [rateIndex, setRateIndex] = useState(-1);
  const router = useRouter();

  const handleChange = (rating: number) => {
    setFormData((prevData) => ({
      ...prevData,
      rateValue: rating,
    }));
  }

  const handleCancel = async (id: number) => {
    setCancelling(true);
    if (cancelling) return;
    try {
      const res = await cancelOrder(id);
      toast[res.success ? 'success' : 'error'](res.message);
    } catch (error) {
      console.error(error);
    } finally {
      setCancelling(false)
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    // console.log(formData);
    if (!formData.productItemID || !formData.rateValue || formData.rateValue < 1 || !formData.comment.trim()) {
      toast.error('Stars and comment is required');
      setLoading(false);
      return;
    }
    try {
      const res = await submitReview(formData);
      toast[res.success ? 'success' : 'error'](res.message);
      if (res.success) {
        setFormData({
          productItemID: null,
          rateValue: null,
          comment: ""
        });
        setRateIndex(-1);
      }
    } catch {} finally {
      setLoading(false);
    }
  }

  if (!orders) return ''; 

  return orders?.map((item, orderIndex) => (
    <div key={item.id} className="p-4 border-b mb-4 bg-slate-50">
      <div className="flex justify-items-center justify-between mb-2 border-b py-1">
        <div className="">Order ID: {item.id}</div>
        <div className="">
          <span className="text-slate-500"> {item.shippingInfo.method} </span> | 
          <span className="text-teal-500"> {item.paymentInfo.method} </span> | 
          <span className="uppercase text-pink-700 font-bold"> {item.shippingInfo.status} </span>
        </div>
      </div>
      <div className="">
        {item.productItems.map((product, index) => (
          <div key={index} className="py-4 mx-4 border-b">
            <div className="flex justify-items-center justify-between">
              <div className="flex gap-2">
                <img className="h-[80px]" src={`${process.env.NEXT_PUBLIC_UPLOAD_URL}${product.image ? JSON.parse(product?.image)[0] : ''}`} />
                <div className="">
                  <div className="font-bold text-sm cursor-pointer" onClick={() => router.push(`/product/${product.productID}`)}>{product.name}</div>
                  <div className="">x{product.quantity}</div>
                  <div className="text-sm text-slate-500">by: {product.createdByFName || 'Avon'}</div>
                </div>
              </div>
              <div className="font-bold text-lg">
                <NumberFormatter value={product.price} prefix="₱ " />
                {item.shippingInfo.statusID == 4 && (
                  <div className="mt-1">
                    <Button 
                      label="Rate" 
                      className="!bg-neutral-900 !rounded-sm !text-sm !py-1 !px-2 max-w-[80px] ml-auto" 
                      onClick={() => {
                        setRateIndex(orderIndex);
                        setFormData((prevData) => ({...prevData, productItemID: product.productItemID || null}))
                      }} 
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 justify-between my-4">
        <div className="text-sm text-neutral-500">Placed at: <FormattedDate dateString={item.placedAt} /></div>
        <div className="flex items-center gap-2 ml-auto">
          <div className="">
            Order Total:
          </div>
          <NumberFormatter className="text-2xl text-violet-700 font-bold" value={item.orderTotal} prefix="₱ " />
        </div>
      </div>
      {(item.shippingInfo.statusID === 1 || item.shippingInfo.statusID === 2) && (
        <Button label="CANCEL" className="!bg-red-500 hover:!bg-red-600 max-w-[100px] !rounded-sm !text-sm ml-auto" onClick={() => handleCancel(item.id)} />
      )}
      {orderIndex == rateIndex && (
        <div className="">
          <div className="">
            <StarRating className="mb-4" onChange={(rating: number) => handleChange(rating)} />
          </div>
          <div className="">
            <textarea
              className="w-full"
              rows={4}
              placeholder="Say something about your order"
              value={formData.comment}
              onChange={(e) => {
                const value = e.currentTarget.value; // safely store value first
                setFormData((prevData) => ({
                  ...prevData,
                  comment: value,
                }));
              }}
            />
          </div>
          <div className="flex flex-end">
            <Button label="Rate" className="!bg-neutral-900 !rounded-sm" loading={loading} onClick={handleSubmit} />
          </div>
        </div>
      )}
    </div>
  ))
}