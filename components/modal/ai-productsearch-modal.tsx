'use client'

import useAiSearchStore from "@/store/useAiSearchStore";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Modal } from "@mantine/core";
import PoweredByAI from "../poweredby-ai";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AIProductSearchModal() {
  const { isOpen, close } = useAiSearchStore();
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    router.push(`/search?query=${searchQuery?.trim()}`);
    close();
  }

  return (
    <Modal opened={isOpen} onClose={close} title="" radius={'lg'} centered size="xl" withCloseButton={false}>
      <div className="p-4">
        <div className="flex items-center">
          <h3 className="font-bold text-xl text-neutral-700">What are you looking for today?</h3>
          <PoweredByAI />
        </div>
        <div className="relative my-8">
          <input 
            type="text" 
            className="w-full rounded-full py-3 pl-4 pr-10 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
            placeholder="Search anything (e.g. 'lipstick in red shade under 300', 'fresh perfume less than 500', '36A bra')"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSubmit();
              }
            }}
          />
          <MagnifyingGlassIcon 
            className="h-6 w-6 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" 
            aria-hidden="true" 
            onClick={handleSubmit}
          />
        </div>
        <div className="pl-2">
          <p className="text-sm text-blue-500">This AI Search system allows you to type natural, human-like queries into a single search bar. Much better to write at least three words.</p>
          <p className="text-xs italic text-neutral-400">Avon AI Search can make mistakes.</p>
        </div>
      </div>
    </Modal>
  )
}