'use client'

import { StarIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";
import { useEffect, useState } from "react";


export default function StarRating({
  className,
  onChange,
  rate,
}: {
  className?: string;
  onChange?: (rate: number) => void,
  rate?: number;
}) {
  const [rating, setRating] = useState(0.0);
  const [hover, setHover] = useState(-1);

  const handleClick = (index: number) => {
    if (!onChange) return;
    setRating(index+1)
    onChange(index+1);
  }

  useEffect(() => {
    if (rate) {
      setRating(rate)
    }
  }, [rate])

  return (
    <div className={clsx("flex gap-1", className)} onMouseOut={onChange ? () => setHover(-1) : undefined}>
      {[...Array(5)].map((item, index) => (
        <div 
          key={index} 
          className="" 
          onMouseOver={onChange ? () => setHover(index) : undefined}
          onClick={() => handleClick(index)}
        >
          <StarIcon 
            width={20} 
            className={clsx(
                'text-gray-300',
                onChange ? 'cursor-pointer' : '', 
                hover >= index ? '!text-yellow-500' : '',
                (rating - 1) >= index ? '!text-yellow-500' : ''
              )}
          />
        </div>
      ))}
    </div>
  )
}