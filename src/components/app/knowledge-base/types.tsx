import type { KnowledgeSourceType } from '@/services/knowledge_source.service'
import { Globe, FileText, File } from 'lucide-react'

export type SourceTypeOption = 'website' | 'file' | 'blank'

export interface WebsiteFormValues {
  url: string
  name?: string
}

export interface FileFormValues {
  file: FileList
}

export interface BlankFormValues {
  name: string
  content: string
}

export const SOURCE_TYPE_META: Record<
  KnowledgeSourceType,
  { icon: React.ReactNode; label: string; color: string }
> = {
  website: {
    icon: <Globe className="size-4" />,
    label: 'Website',
    color: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  },
  pdf: {
    icon: <File className="size-4" />,
    label: 'PDF',
    color: 'text-red-400 bg-red-400/10 border-red-400/20',
  },
  text: {
    icon: <FileText className="size-4" />,
    label: 'Document',
    color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  },
  video: {
    icon: <File className="size-4" />,
    label: 'Video',
    color: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  },
  other: {
    icon: <File className="size-4" />,
    label: 'File',
    color: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  },
}
