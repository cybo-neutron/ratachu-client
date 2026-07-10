import { Calendar } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { SOURCE_TYPE_META } from './types'
import type { KnowledgeSourceType } from '@/services/knowledge_source.service'

interface KnowledgeSourceSchema {
  id: number
  name?: string
  type: string
  url?: string
  content?: string
  createdAt: string
}

interface SourceCardProps {
  source: KnowledgeSourceSchema
}

export function SourceCard({ source }: SourceCardProps) {
  const meta =
    SOURCE_TYPE_META[source.type as KnowledgeSourceType] ?? SOURCE_TYPE_META.other

  return (
    <Card className="group flex flex-col justify-between border-border/40 bg-card/20 hover:bg-card/40 backdrop-blur-md transition-all duration-300 shadow-sm hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div
            className={`flex size-7 shrink-0 items-center justify-center rounded-lg border ${meta.color}`}
          >
            {meta.icon}
          </div>
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${meta.color}`}
          >
            {meta.label}
          </span>
        </div>

        <CardTitle className="text-sm font-bold tracking-wide text-foreground group-hover:text-primary transition-colors mt-2">
          {source.name || source.url || 'Untitled'}
        </CardTitle>

        {source.url && (
          <CardDescription className="text-xs text-muted-foreground/80 truncate mt-1">
            {source.url}
          </CardDescription>
        )}

        {source.content && (
          <CardDescription className="text-xs text-muted-foreground/80 line-clamp-2 mt-1">
            {source.content}
          </CardDescription>
        )}
      </CardHeader>

      <CardContent className="border-t border-border/30 pt-3 pb-3 flex items-center justify-between text-[10px] text-muted-foreground/70 font-medium uppercase tracking-wider bg-background/10">
        <div className="flex items-center gap-1.5">
          <Calendar className="size-3" />
          <span>{new Date(source.createdAt).toLocaleDateString()}</span>
        </div>
        <span>ID: {source.id}</span>
      </CardContent>
    </Card>
  )
}
