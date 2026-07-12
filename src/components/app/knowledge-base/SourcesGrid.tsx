import { Database } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { SourceCard } from './SourceCard'

interface KnowledgeSourceSchema {
  id: number
  name?: string
  type: string
  url?: string
  content?: string
  createdAt: string
  knowledgeGroupId: number
}

interface SourcesGridProps {
  sources: KnowledgeSourceSchema[]
  isLoading: boolean
  onAddSource: () => void
}

export function SourcesGrid({ sources, isLoading, onAddSource }: SourcesGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <Card key={n} className="animate-pulse border-border/40 bg-card/20">
            <CardHeader className="h-28" />
          </Card>
        ))}
      </div>
    )
  }

  if (sources.length === 0) {
    return (
      <div className="flex min-h-75 flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-card/20 p-8 text-center">
        <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary mb-4">
          <Database className="size-6" />
        </div>
        <h3 className="text-sm font-bold uppercase tracking-wider">No Sources Yet</h3>
        <p className="mt-1 text-xs text-muted-foreground max-w-sm">
          Add websites, files, or blank documents to start building your knowledge base.
        </p>
        <Button
          onClick={onAddSource}
          variant="outline"
          className="mt-4 font-semibold uppercase tracking-wider text-xs"
        >
          Add First Source
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {sources.map((source) => (
        <SourceCard key={source.id} source={source} />
      ))}
    </div>
  )
}
