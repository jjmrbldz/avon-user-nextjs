'use client'

import React from "react";
import { CheckCircleIcon, PencilIcon } from "@heroicons/react/24/outline";
import { UserAddress, UserPaymentMethod } from "@/lib/types";
import clsx from "clsx";
import { updateDefaultAddress } from "@/app/account/actions";
import { useRouter } from "next/navigation";
import { updateDefaultPayment } from "@/app/account/payment-methods/[paymentID]/actions";

interface PaymentMethodListProps {
  paymentMethods: UserPaymentMethod[];
}

const PaymentMethodList: React.FC<PaymentMethodListProps> = ({ paymentMethods }) => {
  const router = useRouter();

  return (
    <div className="space-y-4">
      {paymentMethods.map((item, index) => (
        <div
          key={index}
          className={`p-4 border rounded-lg shadow-sm ${
            item.isDefault ? "border-blue-500" : "border-gray-300"
          }`}
        >
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-lg">{item.value}</h3>
              <div 
                className={clsx(
                  "flex items-center font-semibold cursor-pointer",
                  item.isDefault ? 'text-blue-500' : 'text-slate-400'
                )}
                onClick={() => updateDefaultPayment(item)}
              >
                <CheckCircleIcon width={18} className="mr-1" /> Default
              </div>
          </div>
          <p className="text-sm text-gray-600">{item.accountNumber}</p>
          {item.paymentTypeID !== 1 && (
            <button
              onClick={() => router.push(`/account/payment-methods/${item.paymentMethodID}`)}
              className="mt-2 flex items-center text-blue-600 hover:underline"
            >
              <PencilIcon width={16} className="mr-1" /> Edit
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default PaymentMethodList;