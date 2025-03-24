export default function ProductSkeleton() {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 max-w-4xl mx-auto">
      {/* Image Carousel Skeleton */}
      <div className="w-full md:w-1/2 h-64 bg-gray-200 animate-pulse rounded-lg"></div>
      
      {/* Product Details Skeleton */}
      <div className="w-full md:w-1/2 flex flex-col gap-4">
        {/* Title */}
        <div className="h-6 bg-gray-200 animate-pulse rounded w-3/4"></div>
        
        {/* Variants */}
        <div className="h-4 bg-gray-200 animate-pulse rounded w-1/2"></div>
        
        {/* Quantity Selector */}
        <div className="h-10 bg-gray-200 animate-pulse rounded w-24"></div>
        
        {/* Description */}
        <div className="h-4 bg-gray-200 animate-pulse rounded w-full"></div>
        <div className="h-4 bg-gray-200 animate-pulse rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4"></div>
        
        {/* Add to Cart Button */}
        <div className="h-12 bg-gray-300 animate-pulse rounded w-full"></div>
      </div>
    </div>
  );
}
