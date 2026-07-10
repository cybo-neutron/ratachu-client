import { useForm } from 'react-hook-form'
import { Globe } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FormFooter } from './FormFooter'
import type { WebsiteFormValues } from './types'

interface WebsiteFormProps {
  isPending: boolean
  onSubmit: (data: WebsiteFormValues) => void
  onBack: () => void
}

export function WebsiteForm({ isPending, onSubmit, onBack }: WebsiteFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WebsiteFormValues>()

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
        <Globe className="size-4" />
        Website URL
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
          URL
        </Label>
        <Input
          placeholder="https://example.com/docs"
          className="h-10 bg-background/40"
          {...register('url', { required: 'URL is required' })}
        />
        {errors.url && (
          <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
            {errors.url.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
          Label (optional)
        </Label>
        <Input
          placeholder="My Documentation"
          className="h-10 bg-background/40"
          {...register('name')}
        />
      </div>

      <FormFooter onBack={onBack} isPending={isPending} submitLabel="Add Website" />
    </form>
  )
}
