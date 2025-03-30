import { getUser } from "@/app/account/actions";
import getCartItems from "@/app/cart/actions";
import DefaultAddress from "@/components/checkout/default-address";

export default async function CheckoutPage() {
  const user = await getUser();
  const orders = await getCartItems();

  const total = orders && orders.length > 0 && orders.reduce((acc, { totalPrice }) => {
    acc += totalPrice; // Accumulate the totalPrice
    return acc; // Ensure to return the accumulator
  }, 0);
  const shippingFee = 50;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      {/* Delivery Address Section */}
      <DefaultAddress address={user?.address} />
      
      {/* Product Items Section */}
      <div className="border-b pb-4 mb-4">
        <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
        <div className="space-y-3">
        {orders && orders?.map(item => (
          <div className="flex justify-between">
            <p>{item.name} 1</p>
            <p className="font-semibold">₱ {item.price}</p>
          </div>
        ))}
        </div>
      </div>
      
      {/* Total Section */}
      <div className="border-b pb-4 mb-4">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p className="font-semibold">₱ {total}</p>
        </div>
        <div className="flex justify-between">
          <p>Shipping</p>
          <p className="font-semibold">₱{shippingFee}</p>
        </div>
        <div className="flex justify-between text-lg font-bold mt-2">
          <p>Total</p>
          <p>₱ {(total || 0) + shippingFee}</p>
        </div>
      </div>
      
      {/* Payment Methods Section */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Payment Method</h2>
        <div className="space-y-2">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="payment" className="form-radio" />
            <span>Credit Card</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="payment" className="form-radio" />
            <span>PayPal</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="payment" className="form-radio" />
            <span>Cash on Delivery</span>
          </label>
        </div>
      </div>
      
      {/* Checkout Button */}
      <button className="w-full mt-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
        Place Order
      </button>
    </div>
  );
}
