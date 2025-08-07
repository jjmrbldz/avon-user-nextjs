'use client';

import Button from "@/components/button";
import Input from "@/components/input";
import { normalizePHNumber } from "@/lib/utils";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  username: string;
  password: string;
  confirmPassword: string;
}

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [pwMatch, setPWMatch] = useState<boolean>(true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "phoneNumber"? normalizePHNumber(value) : value,
    }));    
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // console.log(formData);

    if (!pwMatch) return;

    try {
      const res = await fetch(`/api/register`, {
        method: 'POST',
        body: JSON.stringify(formData)
      });

      const data = await res.json()

      // console.log(res)
      if (res.status === 200) {
        router.push('/login');
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    if (formData.password !== formData.confirmPassword) {
      setPWMatch(false);
    } else {
      setPWMatch(true);
    }
  }, [formData])

  return (
    <div className="mx-auto max-w-[500px] shadow-lg p-4">
      <div className="text-lg font-bold mb-4">Register</div>
      <form onSubmit={submit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 mb-4 gap-4">
          <div className="">
            <div className="text-sm/6 font-medium">First name</div>
            <Input name="firstName" type="text" onChange={handleChange} required />
          </div>
          <div className="">
            <div className="text-sm/6 font-medium">Last name</div>
            <Input name="lastName" type="text" onChange={handleChange} required />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 mb-4 gap-4">
          <div className="">
            <div className="text-sm/6 font-medium">E-mail Address</div>
            <Input name="email" type="email" onChange={handleChange} required />
          </div>
          <div className="">
            <div className="text-sm/6 font-medium">Phone number</div>
            <Input name="phoneNumber" placeholder="e.g. 9126547893" type="tel" minLength={10} maxLength={10} inputMode="numeric" value={formData.phoneNumber} onChange={handleChange} required />
          </div>
        </div>
        <div className="mb-4">
          <div className="text-sm/6 font-medium">Username</div>
          <Input name="username" type="text" minLength={6} onChange={handleChange} required />
        </div>
        <div className="mb-4">
          <div className="text-sm/6 font-medium">Password</div>
          <Input className={!pwMatch ? 'border-red-500' : undefined} name="password" type="password" minLength={8} onChange={handleChange} required />
        </div>
        <div className="mb-4">
          <div className="text-sm/6 font-medium">Confirm Password</div>
          <Input className={!pwMatch ? 'border-red-500' : undefined} name="confirmPassword" type="password" minLength={8} onChange={handleChange} required />
        </div>
        <Button type="submit" label="Sign up" />
      </form>
      <p className="text-center text-sm p-4">Already a member? <a href="/login" className="text-blue-500">Sign in</a>.</p>
    </div>
  )
}