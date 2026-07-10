import { CustomModal } from '@/components/custom/CustomModal'
import { SourceTypePicker } from './SourceTypePicker'
import { WebsiteForm } from './WebsiteForm'
import { FileUploadForm } from './FileUploadForm'
import { BlankDocumentForm } from './BlankDocumentForm'
import type { SourceTypeOption, WebsiteFormValues, BlankFormValues } from './types'

interface AddSourceModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedType: SourceTypeOption | null
  onPickType: (type: SourceTypeOption) => void
  onBack: () => void
  websiteIsPending: boolean
  fileIsPending: boolean
  blankIsPending: boolean
  onWebsiteSubmit: (data: WebsiteFormValues) => void
  onFileSubmit: (file: File) => void
  onBlankSubmit: (data: BlankFormValues) => void
}

export function AddSourceModal({
  open,
  onOpenChange,
  selectedType,
  onPickType,
  onBack,
  websiteIsPending,
  fileIsPending,
  blankIsPending,
  onWebsiteSubmit,
  onFileSubmit,
  onBlankSubmit,
}: AddSourceModalProps) {
  return (
    <CustomModal open={open} onOpenChange={onOpenChange} title="Add Knowledge Source">
      {!selectedType ? (
        <SourceTypePicker onPick={onPickType} />
      ) : selectedType === 'website' ? (
        <WebsiteForm isPending={websiteIsPending} onSubmit={onWebsiteSubmit} onBack={onBack} />
      ) : selectedType === 'file' ? (
        <FileUploadForm isPending={fileIsPending} onSubmit={onFileSubmit} onBack={onBack} />
      ) : (
        <BlankDocumentForm isPending={blankIsPending} onSubmit={onBlankSubmit} onBack={onBack} />
      )}
    </CustomModal>
  )
}
