import type { Metadata } from "next";

import "./globals.css";
import '@mantine/core/styles.css';
import { createTheme, MantineProvider } from '@mantine/core';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "sonner";
import getCartItems from "./cart/actions";
import { cookies } from "next/headers";
import { getCategories } from "./actions";
import AIProductSearchModal from "@/components/modal/ai-productsearch-modal";

export const metadata: Metadata = {
  title: "Avon Pateros Shop",
  description: "Shop the latest Avon beauty, skincare, and wellness products online at Avon Pateros. Enjoy exclusive deals, fast delivery, and hassle-free shopping. Glow with confidence today!"
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const categories = await getCategories();
  let cartLength: number = 0;
  if (cookieStore.get('userToken')?.value) {
      const cartItems = await getCartItems();
     cartLength = cartItems ? cartItems?.length : 0;
  }
  return (
    <html lang="en">
      <body className="">
        <MantineProvider>
          <Header cartLength={cartLength} categories={categories} />
          <main className="mx-auto mt-8 max-w-2xl px-4 pb-16 sm:px-6 sm:pb-24 lg:max-w-7xl lg:px-8">
            {children}
          </main>
          <Footer />
          <Toaster position="top-right" richColors closeButton />
          <AIProductSearchModal />
        </MantineProvider>
      </body>
    </html>
  );
}
