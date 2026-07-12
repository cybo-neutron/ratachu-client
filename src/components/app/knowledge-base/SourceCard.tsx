import React, { useState } from 'react'
import { Calendar, Trash2, ExternalLink } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { CustomModal } from '@/components/custom/CustomModal'
import { SOURCE_TYPE_META } from './types'
import { knowledgeSourceService, QUERY_KEYS } from '@/services/knowledge_source.service'
import type { KnowledgeSourceType } from '@/services/knowledge_source.service'

interface KnowledgeSourceSchema {
  id: number
  name?: string
  type: string
  url?: string
  content?: string
  createdAt: string
  knowledgeGroupId: number
}

interface SourceCardProps {
  source: KnowledgeSourceSchema
}

export function SourceCard({ source }: SourceCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const queryClient = useQueryClient()

  const deleteMutation = useMutation({
    mutationFn: () => knowledgeSourceService.delete(source.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.knowledgeSources(source.knowledgeGroupId) })
      toast.success('Source deleted successfully')
      setIsOpen(false)
    },
    onError: (e: Error) => toast.error(e.message),
  })

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this knowledge source?')) {
      deleteMutation.mutate()
    }
  }

  const meta =
    SOURCE_TYPE_META[source.type as KnowledgeSourceType] ?? SOURCE_TYPE_META.other

  return (
    <>
      <Card
        onClick={() => setIsOpen(true)}
        className="group flex flex-col justify-between border-border/40 bg-card/20 hover:bg-card/40 backdrop-blur-md transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
      >
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <div
              className={`flex size-7 shrink-0 items-center justify-center rounded-lg border ${meta.color}`}
            >
              {meta.icon}
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${meta.color}`}
              >
                {meta.label}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDelete}
                className="size-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg cursor-pointer transition-colors"
                title="Delete source"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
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

      <CustomModal
        open={isOpen}
        onOpenChange={setIsOpen}
        className="max-w-2xl max-h-[85vh] flex flex-col p-6 overflow-hidden"
        header={
          <DialogHeader className="pb-4 border-b border-border/40">
            <div className="flex items-center gap-3">
              <div className={`flex size-8 items-center justify-center rounded-lg border ${meta.color}`}>
                {meta.icon}
              </div>
              <div>
                <DialogTitle className="text-base font-bold text-foreground">
                  {source.name || 'Untitled Source'}
                </DialogTitle>
                <DialogDescription className="text-[10px] uppercase font-semibold tracking-wider text-muted-foreground mt-0.5">
                  Type: {meta.label} &bull; Created: {new Date(source.createdAt).toLocaleString()}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        }
        footer={
          <div className="flex sm:justify-between items-center gap-2 w-full">
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="font-semibold uppercase tracking-wider text-xs gap-1.5"
            >
              <Trash2 className="size-3.5" />
              Delete Source
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="font-semibold uppercase tracking-wider text-xs"
            >
              Close
            </Button>
          </div>
        }
      >
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 select-text">
          {source.url && (
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Source URL</h4>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-primary hover:underline flex items-center gap-1 w-fit"
              >
                {source.url}
                <ExternalLink className="size-3" />
              </a>
            </div>
          )}

          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Content</h4>
            {source.content ? (
              <div className="text-xs text-foreground/90 whitespace-pre-wrap leading-relaxed bg-muted/30 p-4 rounded-xl border border-border/30 max-h-[45vh] overflow-y-auto">
                {source.content}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic">No content available for this source.</p>
            )}
          </div>
        </div>
      </CustomModal>
    </>
  )
}
