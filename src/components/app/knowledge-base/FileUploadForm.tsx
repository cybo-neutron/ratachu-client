import { useForm } from 'react-hook-form'
import { File } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { FormFooter } from './FormFooter'
import type { FileFormValues } from './types'

interface FileUploadFormProps {
  isPending: boolean
  onSubmit: (file: File) => void
  onBack: () => void
}

export function FileUploadForm({ isPending, onSubmit, onBack }: FileUploadFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FileFormValues>()

  const fileList = watch('file')
  const fileName = fileList?.[0]?.name

  return (
    <form
      onSubmit={handleSubmit((d) => {
        if (d.file?.[0]) onSubmit(d.file[0])
      })}
      className="space-y-4 pt-2"
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
        <File className="size-4" />
        Upload File
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
          Select File{' '}
          <span className="normal-case font-normal text-muted-foreground/60">(PDF, DOCX, TXT)</span>
        </Label>
        <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border/60 bg-background/30 p-8 text-center cursor-pointer hover:border-primary/40 hover:bg-primary/5 transition-all">
          <File className="size-8 text-muted-foreground/50" />
          <span className="text-xs text-muted-foreground/70">
            {fileName ? (
              <span className="text-foreground font-semibold">{fileName}</span>
            ) : (
              <>Click to browse or drag &amp; drop</>
            )}
          </span>
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            className="hidden"
            {...register('file', { required: 'Please select a file' })}
          />
        </label>
        {errors.file && (
          <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
            {errors.file.message}
          </p>
        )}
      </div>

      <FormFooter onBack={onBack} isPending={isPending} submitLabel="Upload File" />
    </form>
  )
}
