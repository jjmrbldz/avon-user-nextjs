'use client'

import { AddressFormData, UserAddress, Users } from "@/lib/types";
import { useState } from "react";
import Input from "../input";
import Button from "../button";
import { updateUser, updateUserAddress } from "@/app/account/actions";
import { toast } from "sonner";
import Checkbox from "../checkbox";
import Select, { SelectProps } from "../select";
import { useRouter } from "next/navigation";
import { philippineRegions } from "@/lib/constants";

export default function AddressForm({
  data, 
  countryOptions
}: {
  data: UserAddress | null, 
  countryOptions: SelectProps['options'];
}) {
  console.log('address', data)
  const router = useRouter();
  const [formData, setFormData] = useState<AddressFormData>(
    data ?? {
      // isDefault: false,
      label: "",
      unitNumber: "",
      street: "",
      adressLine1: "",
      adressLine2: "",
      city: "",
      region: "",
      postalCode: "",
      countryID: 0,
    }
  );

  const [loading, setLoading] = useState(false);

  const handleCheckBoxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // console.log(e.target.checked);
    setFormData((prev) => ({
      ...prev,
      isDefault: e.target.checked
    }))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // console.log(e)
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));     
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true)
    console.log('PAYLOAD', {...formData, addressID: data?.addressID})
    try {
      if (!formData.region) {
        toast.error("Region is required.");
        return;
      } 
      if (!philippineRegions.some(opt => opt.value === formData.region)) {
        toast.error("Please update your region.");
        return;
      }
      const res = await updateUserAddress({...formData, addressID: data?.addressID});
      toast[res.success ? 'success' : 'error'](res.message);
      if (res.success) router.push('/account/address');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid auto-rows-auto grid-cols-1 lg:grid-cols-3 gap-4 mb-4" >
          <div className="">
            <div className="text-sm/6 font-medium flex gap-2 items-center">
              <div className="">Label</div>
              {/* <Checkbox label="is default?" name="isDefault" checked={formData.isDefault} onChange={handleCheckBoxChange}  /> */}
            </div>
            <Input name="label" type="text" value={formData.label} onChange={(e) => handleChange(e)} required />
          </div>
        <div className="">
          <div className="text-sm/6 font-medium">Unit number</div>
          <Input name="unitNumber" type="text" value={formData.unitNumber} onChange={(e) => handleChange(e)} required />
        </div>
        <div className="">
          <div className="text-sm/6 font-medium">Street</div>
          <Input name="street" type="text" value={formData.street} onChange={(e) => handleChange(e)} required />
        </div>
        <div className="">
          <div className="text-sm/6 font-medium">Address Line 1</div>
          <Input name="adressLine1" type="text" placeholder="(optional)" value={formData.adressLine1} onChange={(e) => handleChange(e)} />
        </div>
        <div className="">
          <div className="text-sm/6 font-medium">Address Line 2</div>
          <Input name="adressLine2" type="text" placeholder="(optional)" value={formData.adressLine2} onChange={(e) => handleChange(e)} />
        </div>
        <div className="">
          <div className="text-sm/6 font-medium">City</div>
          <Input name="city" type="text" value={formData.city} onChange={(e) => handleChange(e)} required />
        </div>
        {/* <div className="">
          <div className="text-sm/6 font-medium">Region</div>
          <Input name="region" type="text" value={formData.region} onChange={(e) => handleChange(e)} required />
        </div> */}
         <div className="">
          <div className="text-sm/6 font-medium mb-3">Region</div>
          <Select name="region" placeholder="Select Region" options={philippineRegions} value={formData.region} onChange={(e) => handleChange(e)} required />
        </div>
        <div className="">
          <div className="text-sm/6 font-medium">Postal Code</div>
          <Input name="postalCode" type="text" value={formData.postalCode} onChange={(e) => handleChange(e)} />
        </div>
       
        <div className="">
          <div className="text-sm/6 font-medium mb-3">Country</div>
          <Select name="countryID" placeholder="Select Country" options={countryOptions} value={formData.countryID} onChange={(e) => handleChange(e)} />
          {/* <Input name="countryID" type="text" value={item.countryID} onChange={(e) => handleChange(e, index)} required /> */}
        </div>
      </div>
      <Button type="submit" label="Save" loading={loading} />
    </form>
  )
}