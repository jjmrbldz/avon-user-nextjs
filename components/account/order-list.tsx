import { Order } from "@/lib/types/ShopOrder";
import NumberFormatter from "../number-formatter";


export default function OrderList({orders}:{orders: Order[] | null}) {
  if (!orders) return '';

  return orders.map((item) => (
    <div key={item.id} className="p-4 border-b mb-4 bg-slate-50">
      <div className="flex justify-items-center justify-between mb-2 border-b py-1">
        <div className="">{item.createdByFName || 'Avon'}</div>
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
                  <div className="font-bold text-sm">{product.name}</div>
                  <div className="">x{product.quantity}</div>
                </div>
              </div>
              <div className="font-bold text-lg"><NumberFormatter value={product.price} prefix="₱ " /></div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 justify-end my-4">
        <div className="">
          Order Total:
        </div>
        <NumberFormatter className="text-2xl text-violet-700 font-bold" value={item.orderTotal} prefix="₱ " />
      </div>
    </div>
  ))
}