export const SkeletonProductCard = () => {
  return (
    <div className="relative group border rounded-sm flex flex-col justify-between p-1 w-full h-full bg-gray-100 animate-pulse">
      <div className="w-full aspect-square bg-gray-200 rounded-sm" />
      <div className="p-2 sm:p-3">
        <div className="h-4 bg-gray-200 rounded w-5/6" />
        <div className="mt-1 h-4 bg-gray-200 rounded w-3/4" />
        <div className="mt-3 h-4 bg-gray-200 rounded w-1/2" />
      </div>
    </div>
  )
}
