import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface FormFooterProps {
  onBack: () => void
  isPending: boolean
  submitLabel: string
}

export function FormFooter({ onBack, isPending, submitLabel }: FormFooterProps) {
  return (
    <div className="flex justify-between gap-2 pt-2 border-t border-border/40 mt-4">
      <Button
        type="button"
        variant="ghost"
        onClick={onBack}
        className="font-semibold uppercase tracking-wider text-xs h-9 cursor-pointer"
      >
        ← Back
      </Button>
      <Button
        type="submit"
        disabled={isPending}
        className="font-semibold uppercase tracking-wider text-xs h-9 cursor-pointer"
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </div>
  )
}
