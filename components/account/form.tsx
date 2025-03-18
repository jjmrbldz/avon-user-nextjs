'use client'

import { InformationFormData, Users } from "@/lib/types";
import { useState } from "react";
import Input from "../input";
import Button from "../button";
import { updateUser } from "@/app/account/actions";
import { toast } from "sonner";
// import { updateUser } from "@/app/account/actions";

export default function InformationForm({
  data, 
}: {
  data: Users | null, 
}) {
  const [formData, setFormData] = useState<InformationFormData>({
    id: data?.id ?? 0,
    username: data?.username ?? "",
    firstName: data?.firstName ?? "",
    lastName: data?.lastName ?? "",
    emailAddress: data?.emailAddress ?? "",
    phoneNumber: data?.phoneNumber ?? "",
    password: null,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));    
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true)
    if (data) {
      const res = await updateUser(formData);
      toast[res.success ? 'success' : 'error'](res.message);
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <div className="text-sm/6 font-medium">Username</div>
        <Input name="username" type="text" minLength={8} value={formData.username} onChange={handleChange} />
      </div>
      <div className="mb-4">
        <div className="text-sm/6 font-medium">Password</div>
        <Input name="password" type="password" minLength={8} onChange={handleChange} />
      </div>
      <div className="mb-4">
        <div className="text-sm/6 font-medium">First name</div>
        <Input name="firstName" type="text" value={formData.firstName} onChange={handleChange} required />
      </div>
      <div className="mb-4">
        <div className="text-sm/6 font-medium">Last name</div>
        <Input name="lastName" type="text" value={formData.lastName} onChange={handleChange} required />
      </div>
      <div className="mb-4">
        <div className="text-sm/6 font-medium">Email Address</div>
        <Input name="emailAddress" type="email" value={formData.emailAddress} onChange={handleChange} required />
      </div>
      <div className="mb-4">
        <div className="text-sm/6 font-medium">Phone number</div>
        <Input name="phoneNumber" placeholder="e.g. 09129876543" type="tel" maxLength={11} pattern="[0-9]*" inputMode="numeric" value={formData.phoneNumber} onChange={handleChange} required />
      </div>
      <Button type="submit" label="Save" loading={loading} />
    </form>
  )
}