"use client";

import { deleteCartItem } from "@/app/cart/actions";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
	cartItem: number;
	deleteCartItem: (cartItem: number) => Promise<{
    message: string;
    success: boolean;
	}>
};

export default function DeleteLineButton({ cartItem }: Props) {
	const [loading, setLoading] = useState(false)

	const handleDelete = async () => {
		setLoading(true);
		if (loading) return;
		try {
			const res = await deleteCartItem(cartItem)
			toast[res.success? 'success' : 'error'](res.message)
		} catch (error) {
			console.error(error);
		}
	}

	return (
		<button
			type="button"
			className="text-sm text-neutral-500 hover:text-neutral-900"
			onClick={handleDelete}
			// aria-disabled={isPending}
		>
			{loading ? "Removing" : "Remove"}
			<span className="sr-only">line from cart</span>
		</button>
	);
};