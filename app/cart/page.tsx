import Image from "next/image";
// import * as Checkout from "@/lib/checkout";
// import { formatMoney, getHrefForVariant } from "@/lib/utils";
import DeleteLineButton  from "@/components/cart/delete-line";
import { CheckoutLink } from "@/components/cart/checkout-link";
import { LinkWithChannel } from "@/components/cart/product-link";
import getCartItems, { deleteCartItem } from "./actions";
import Link from "next/link";

export const metadata = {
	title: "Shopping Cart · Avon",
};

export default async function Page() {
  const checkout = await getCartItems()
  // console.log(checkout)
	// const checkoutId = Checkout.getIdFromCookies(params.channel);

	// const checkout = await Checkout.find(checkoutId);

	if (!checkout || checkout.length < 1) {
		return (
			<section className="mx-auto max-w-7xl p-8">
				<h1 className="mt-8 text-3xl font-bold text-neutral-900">Your Shopping Cart is empty</h1>
				<p className="my-12 text-sm text-neutral-500">
					Looks like you haven’t added any items to the cart yet.
				</p>
				<Link
					href="/"
					className="inline-block max-w-full rounded border border-transparent bg-neutral-900 px-6 py-3 text-center font-medium text-neutral-50 hover:bg-neutral-800 aria-disabled:cursor-not-allowed aria-disabled:bg-neutral-500 sm:px-16"
				>
					Explore products
				</Link>
			</section>
		);
	}

	return (
		<section className="mx-auto max-w-7xl p-8">
			<h1 className="mt-8 text-3xl font-bold text-neutral-900">Your Shopping Cart</h1>
			<form className="mt-12">
				<ul
					data-testid="CartProductList"
					role="list"
					className="divide-y divide-neutral-200 border-b border-t border-neutral-200"
				>
					{checkout.map((item) => (
						<li key={item.cartItemID} className="flex py-4">
							<div className="aspect-square h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border bg-neutral-50 sm:h-32 sm:w-32">
								{item.image && item.image.length > 0 && (
									<Image
                    src={`${process.env.NEXT_PUBLIC_UPLOAD_URL}${item.image[0]}`}
										alt={item.description}
										width={200}
										height={200}
										className="h-full w-full object-contain object-center"
									/>
								)}
							</div>
							<div className="relative flex flex-1 flex-col justify-between p-4 py-2">
								<div className="flex justify-between justify-items-start gap-4">
									<div>
										<Link
											href={`/product/${item.productID}`}
										>
											<h2 className="font-medium text-neutral-700">{item.name}</h2>
										</Link>
										<p className="mt-1 text-sm text-neutral-500">{item.categoryName}</p>
                    <p className="mt-1 text-sm text-neutral-500">Variant: {item.variationOptionValue}</p>
									</div>
                  <div className="">
                    <p className="text-right font-semibold text-neutral-900">
                      ₱ {item.totalPrice}
                    </p>
                  </div>
								</div>
								<div className="flex justify-between ">
                  <div className="flex items-center gap-1">
									  <p className="text-sm font-bold">Qty: {item.quantity}</p>
                    <p className="text-xs text-neutral-500 m-0">x ₱ {item.price}</p>
                  </div>
									<DeleteLineButton 
                    cartItem={item.cartItemID as number}
                    deleteCartItem={deleteCartItem}
                  />
								</div>
							</div>
						</li>
					))}
				</ul>

				<div className="mt-12">
					<div className="rounded border bg-neutral-50 px-4 py-2">
						<div className="flex items-center justify-between gap-2 py-2">
							<div>
								<p className="font-semibold text-neutral-900">Your Total</p>
								<p className="mt-1 text-sm text-neutral-500">Shipping will be calculated in the next step</p>
							</div>
							<div className="font-medium text-neutral-900">
              ₱ {checkout && checkout.length > 0 && checkout.reduce((acc, { totalPrice }) => {
                acc += totalPrice; // Accumulate the totalPrice
                return acc; // Ensure to return the accumulator
              }, 0).toFixed(2)}
							</div>
						</div>
					</div>
					<div className="mt-10 text-center">
						<CheckoutLink
							// checkoutId={checkoutId}
							// disabled={!checkout.lines.length}
							className="w-full sm:w-1/3"
						/>
					</div>
				</div>
			</form>
		</section>
	);
}