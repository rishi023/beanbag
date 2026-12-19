import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { cn } from '../../lib/utils'

interface AccordionProps {
  items: { question: string; answer: React.ReactNode }[]
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const baseId = useId()

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `${baseId}-${index}`
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span
                  className={cn(
                    'text-base font-medium transition-colors sm:text-lg',
                    isOpen ? 'text-white' : 'text-zinc-300 group-hover:text-white',
                  )}
                >
                  {item.question}
                </span>
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-lime/50',
                    isOpen ? 'rotate-45 border-lime/40 bg-lime/10 text-lime' : 'border-line-strong text-zinc-400',
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              className={cn(
                'grid transition-all duration-300 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <div className="max-w-3xl pb-6 pr-12 text-[15px] leading-relaxed text-zinc-400">{item.answer}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
