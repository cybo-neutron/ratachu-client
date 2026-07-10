import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

export interface CustomModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  header?: React.ReactNode
  footer?: React.ReactNode
  children?: React.ReactNode
  className?: string
}

export function CustomModal({
  open,
  onOpenChange,
  title = "",
  header,
  footer,
  children,
  className,
}: CustomModalProps) {
  const hasCustomHeader = !!header

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={!hasCustomHeader} className={className}>
        {hasCustomHeader ? (
          header
        ) : (
          <DialogHeader>
            {title && <DialogTitle>{title}</DialogTitle>}
          </DialogHeader>
        )}

        <div className="py-1">{children}</div>

        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  )
}
