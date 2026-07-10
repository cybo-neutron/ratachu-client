import { useForm } from 'react-hook-form'
import { FileText } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { FormFooter } from './FormFooter'
import type { BlankFormValues } from './types'

interface BlankDocumentFormProps {
  isPending: boolean
  onSubmit: (data: BlankFormValues) => void
  onBack: () => void
}

export function BlankDocumentForm({ isPending, onSubmit, onBack }: BlankDocumentFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BlankFormValues>()

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
        <FileText className="size-4" />
        Blank Document
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
          Title
        </Label>
        <Input
          placeholder="Document title"
          className="h-10 bg-background/40"
          {...register('name', { required: 'Title is required' })}
        />
        {errors.name && (
          <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
          Content
        </Label>
        <Textarea
          placeholder="Write your content here..."
          className="min-h-36 bg-background/40"
          {...register('content', { required: 'Content is required' })}
        />
        {errors.content && (
          <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
            {errors.content.message}
          </p>
        )}
      </div>

      <FormFooter onBack={onBack} isPending={isPending} submitLabel="Create Document" />
    </form>
  )
}
