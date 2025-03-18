'use client'

import React from "react";
import { CheckCircleIcon, PencilIcon } from "@heroicons/react/24/outline";
import { UserAddress } from "@/lib/types";
import clsx from "clsx";
import { updateDefaultAddress } from "@/app/account/actions";
import { useRouter } from "next/navigation";

interface AddressListProps {
  addresses: UserAddress[];
}

const AddressList: React.FC<AddressListProps> = ({ addresses }) => {
  const router = useRouter();

  return (
    <div className="space-y-4">
      {addresses.map((address, index) => (
        <div
          key={index}
          className={`p-4 border rounded-lg shadow-sm ${
            address.isDefault ? "border-blue-500" : "border-gray-300"
          }`}
        >
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-lg">{address.label}</h3>
              <div 
                className={clsx(
                  "flex items-center font-semibold cursor-pointer",
                  address.isDefault ? 'text-blue-500' : 'text-slate-400'
                )}
                onClick={() => updateDefaultAddress(address)}
              >
                <CheckCircleIcon width={18} className="mr-1" /> Default
              </div>
          </div>
          <p className="text-sm text-gray-600">{address.unitNumber}, {address.street}</p>
          <p className="text-sm text-gray-600">{address.adressLine1}, {address.adressLine2}</p>
          <p className="text-sm text-gray-600">{address.city}, {address.region} {address.postalCode}</p>
          <p className="text-sm text-gray-600">{address.countryName}</p>
          <button
            onClick={() => router.push(`/account/address/${address.addressID}`)}
            className="mt-2 flex items-center text-blue-600 hover:underline"
          >
            <PencilIcon width={16} className="mr-1" /> Edit
          </button>
        </div>
      ))}
    </div>
  );
};

export default AddressList;