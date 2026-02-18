import { cn } from "@/lib/utils"

export type TrustStripItem = {
  title: string
  subtitle?: string
}

export const TrustStrip = ({
  items,
  className,
}: {
  items: TrustStripItem[]
  className?: string
}) => {
  if (!items?.length) return null

  return (
    <section className={cn("w-full", className)} aria-label="Trust strip">
      <div className="w-full rounded-sm border bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-4 py-4">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col">
              <p className="text-sm font-semibold tracking-tight">
                {item.title}
              </p>
              {item.subtitle ? (
                <p className="text-xs text-gray-600 mt-1">{item.subtitle}</p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
