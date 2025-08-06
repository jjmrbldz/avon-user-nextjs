'use client';

import Button from "@/components/button";
import Input from "@/components/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface FormData {
  username: string;
  password: string;
}

export default function LoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));    
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // console.log(formData);
    if (loading) return;

    setLoading(true);
      try {


      const res = await fetch(`/api/login`, {
        method: 'POST',
        body: JSON.stringify(formData)
      });

      // console.log(res);

      const data = await res.json()

      if (res.status === 200) {
        // router.push('/');
        window.location.href = '/'
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-[500px] shadow-lg p-4">
      <div className="text-lg font-bold mb-4">Login</div>
      <form onSubmit={submit}>
        <div className="mb-4">
          <div className="text-sm/6 font-medium">Username</div>
          <Input name="username" type="text" minLength={6} onChange={handleChange} required />
        </div>
        <div className="mb-4">
          <div className="text-sm/6 font-medium">Password</div>
          <Input name="password" type="password" minLength={6} onChange={handleChange} required />
        </div>
        <Button type="submit" label="Sign in" loading={loading} />
      </form>
      <div className="flex justify-between items-center">
        <p className="text-left text-sm py-4">Not a member? <Link href="/register" className="text-blue-500">Join us</Link>.</p>
        <Link href="/forgot-password" className="text-blue-500 text-right text-sm py-4">Forgot Password?</Link>
      </div>
    </div>
  )
}