'use client'

import clsx from 'clsx';
import { product } from '@/app/data';
import Image from 'next/image';
import { ProductInterface } from '@/lib/types/Product';
import Lightbox from "yet-another-react-lightbox";
import Inline from "yet-another-react-lightbox/plugins/inline";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

interface Props {
  description: ProductInterface['description'];
  image: ProductInterface['image'];
}

export function ImageGallery({image, description}: Props) {
  const productImage = image ? image.map(item => (
    {
      src: `${process.env.NEXT_PUBLIC_UPLOAD_URL}${item}`,
      alt: description
    }
  ))  : [];
  
  return (
    <div className="mt-8 row-span-3 lg:col-span-7 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-0 relative lg:min-h-[70vh]">
      <h2 className="sr-only">Images</h2>
      <Lightbox 
        slides={productImage}
        plugins={[Inline, Thumbnails]}
        inline={{ 
          style: { width: "100%", height: "100%" },
        }}
        thumbnails={{
          // position: 'start'
          imageFit: 'cover',
          border: 0,
          padding: 0,
          gap: 4,
          vignette: false,
          
        }}
        carousel={{ 
          padding: 0,
          imageFit: "cover",
          imageProps: {
            style: {maxWidth: 'unset', maxHeight: 'unset'}
          },
          // finite: true
        }}
      />
    </div>
  );
}

// export function ImageGalleryTwoColumns() {
//   return (
//     <div className="mt-8 lg:col-span-7 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-0">
//       <h2 className="sr-only">Images</h2>

//       <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-3 lg:gap-8">
//         {product.images.map((image) => {
//           if (image.primary) return null;
//           return (
//             <Image
//               key={image.id}
//               src={image.imageSrc}
//               alt={image.imageAlt}
//               className="lg:block rounded-lg"
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export function ImageGalleryReversed() {
//   return (
//     <div className="mt-8 lg:col-span-7 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-0">
//       <h2 className="sr-only">Images</h2>

//       <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-3 lg:gap-8">
//         {product.images
//           .slice()
//           .reverse()
//           .map((image) => (
//             <Image
//               key={image.id}
//               src={image.imageSrc}
//               alt={image.imageAlt}
//               className={clsx(
//                 image.primary
//                   ? 'lg:col-span-2 lg:row-span-2'
//                   : 'hidden lg:block',
//                 'rounded-lg',
//               )}
//             />
//           ))}
//       </div>
//     </div>
//   );
// }
