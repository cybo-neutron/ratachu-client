import { Globe, FileText, File } from 'lucide-react'
import type { SourceTypeOption } from './types'

interface SourceTypePickerProps {
  onPick: (type: SourceTypeOption) => void
}

const options: {
  type: SourceTypeOption
  icon: React.ReactNode
  label: string
  desc: string
}[] = [
  {
    type: 'website',
    icon: <Globe className="size-6" />,
    label: 'Website',
    desc: 'Add content from a URL',
  },
  {
    type: 'file',
    icon: <File className="size-6" />,
    label: 'File',
    desc: 'Upload a PDF, DOCX, or TXT file',
  },
  {
    type: 'blank',
    icon: <FileText className="size-6" />,
    label: 'Blank Document',
    desc: 'Write content from scratch',
  },
]

export function SourceTypePicker({ onPick }: SourceTypePickerProps) {
  return (
    <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
      {options.map((opt) => (
        <button
          key={opt.type}
          type="button"
          onClick={() => onPick(opt.type)}
          className="group flex flex-col items-center gap-3 rounded-xl border border-border/50 bg-card/30 p-5 text-center transition-all hover:border-primary/40 hover:bg-primary/5 cursor-pointer"
        >
          <div className="flex size-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/5 text-primary group-hover:bg-primary/15 transition-colors">
            {opt.icon}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-primary transition-colors">
              {opt.label}
            </p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{opt.desc}</p>
          </div>
        </button>
      ))}
    </div>
  )
}
