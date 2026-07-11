import * as React from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { PlusIcon, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/hooks/useAuthStore'
import { useAccountStore } from '@/hooks/useAccountStore'
import { knowledgeGroupService, KNOWLEDGE_GROUP_QUERY_KEYS } from '@/services/knowledge_group.service'
import { knowledgeSourceService, QUERY_KEYS } from '@/services/knowledge_source.service'
import { AddSourceModal } from '@/components/app/knowledge-base/AddSourceModal'
import { SourcesGrid } from '@/components/app/knowledge-base/SourcesGrid'
import type { SourceTypeOption, WebsiteFormValues, BlankFormValues } from '@/components/app/knowledge-base/types'

export const Route = createFileRoute('/app/knowledge-base/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const groupId = Number(id)
  const { user } = useAuthStore()
  const currentAccount = useAccountStore((state) => state.currentAccount)
  const queryClient = useQueryClient()

  const [modalOpen, setModalOpen] = React.useState(false)
  const [selectedType, setSelectedType] = React.useState<SourceTypeOption | null>(null)

  // ── Queries ───────────────────────────────────────────────────────────────
  const { data: group } = useQuery({
    queryKey: KNOWLEDGE_GROUP_QUERY_KEYS.byId(groupId),
    queryFn: () => knowledgeGroupService.getById(groupId),
    enabled: !!groupId,
  })

  const { data: sources = [], isLoading: sourcesLoading } = useQuery({
    queryKey: QUERY_KEYS.knowledgeSources(groupId),
    queryFn: () => knowledgeSourceService.getByGroupId(groupId),
    enabled: !!groupId,
  })

  const invalidateSources = () =>
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.knowledgeSources(groupId) })

  const closeModal = () => {
    setModalOpen(false)
    setSelectedType(null)
  }

  // ── Mutations ─────────────────────────────────────────────────────────────
  const websiteMutation = useMutation({
    mutationFn: (data: WebsiteFormValues) => {
      if (!currentAccount) throw new Error('No active account selected')
      return knowledgeSourceService.create({
        type: 'website',
        url: data.url,
        name: data.name || data.url,
        createdBy: user!.id,
        knowledgeGroupId: groupId,
        accountId: currentAccount.id,
      })
    },
    onSuccess: () => { invalidateSources(); toast.success('Website source added'); closeModal() },
    onError: (e: Error) => toast.error(e.message),
  })

  const fileMutation = useMutation({
    mutationFn: (file: File) => {
      if (!currentAccount) throw new Error('No active account selected')
      return knowledgeSourceService.uploadFile(file, groupId, user!.id, currentAccount.id)
    },
    onSuccess: () => { invalidateSources(); toast.success('File uploaded'); closeModal() },
    onError: (e: Error) => toast.error(e.message),
  })

  const blankMutation = useMutation({
    mutationFn: (data: BlankFormValues) => {
      if (!currentAccount) throw new Error('No active account selected')
      return knowledgeSourceService.create({
        type: 'text',
        name: data.name,
        content: data.content,
        createdBy: user!.id,
        knowledgeGroupId: groupId,
        accountId: currentAccount.id,
      })
    },
    onSuccess: () => { invalidateSources(); toast.success('Document created'); closeModal() },
    onError: (e: Error) => toast.error(e.message),
  })

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* Breadcrumb + header */}
      <div className="flex flex-col gap-4 border-b border-border/60 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Link
            to="/app/knowledge-base"
            className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70 hover:text-primary transition-colors"
          >
            <ChevronLeft className="size-3" />
            Knowledge Groups
          </Link>
          <h1 className="text-xl font-bold uppercase tracking-wider text-foreground">
            {group?.name ?? 'Loading…'}
          </h1>
          {group?.description && (
            <p className="text-xs text-muted-foreground">{group.description}</p>
          )}
        </div>
        <Button
          onClick={() => setModalOpen(true)}
          className="w-fit cursor-pointer gap-2 font-semibold uppercase tracking-wider text-xs"
        >
          <PlusIcon className="size-4" />
          Add Source
        </Button>
      </div>

      {/* Sources listing */}
      <SourcesGrid
        sources={sources}
        isLoading={sourcesLoading}
        onAddSource={() => setModalOpen(true)}
      />

      {/* Add source modal */}
      <AddSourceModal
        open={modalOpen}
        onOpenChange={(open) => { if (!open) closeModal(); else setModalOpen(true) }}
        selectedType={selectedType}
        onPickType={setSelectedType}
        onBack={() => setSelectedType(null)}
        websiteIsPending={websiteMutation.isPending}
        fileIsPending={fileMutation.isPending}
        blankIsPending={blankMutation.isPending}
        onWebsiteSubmit={(d) => websiteMutation.mutate(d)}
        onFileSubmit={(file) => fileMutation.mutate(file)}
        onBlankSubmit={(d) => blankMutation.mutate(d)}
      />
    </div>
  )
}
