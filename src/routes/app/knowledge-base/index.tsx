import * as React from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { PlusIcon, Loader2, LibraryBig, Calendar, ChevronRight } from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { CustomModal } from '@/components/custom/CustomModal'
import { useAuthStore } from '@/hooks/useAuthStore'
import { useAccountStore } from '@/hooks/useAccountStore'
import { knowledgeGroupService, KNOWLEDGE_GROUP_QUERY_KEYS } from '@/services/knowledge_group.service'

export const Route = createFileRoute('/app/knowledge-base/')({
  component: RouteComponent,
})

interface KnowledgeGroupFormValues {
  name: string
  description?: string
}

function RouteComponent() {
  const { user } = useAuthStore()
  const currentAccount = useAccountStore((state) => state.currentAccount)
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [isModalOpen, setIsModalOpen] = React.useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<KnowledgeGroupFormValues>({
    defaultValues: { name: '', description: '' },
  })

  // Fetch groups with TanStack Query
  const { data, isLoading } = useQuery({
    queryKey: KNOWLEDGE_GROUP_QUERY_KEYS.all(currentAccount?.id),
    queryFn: () => knowledgeGroupService.getAll(currentAccount?.id),
  })

  const groups: any[] = data?.knowledgeGroups ?? []

  // Create group mutation
  const createMutation = useMutation({
    mutationFn: knowledgeGroupService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KNOWLEDGE_GROUP_QUERY_KEYS.all(currentAccount?.id) })
      toast.success('Knowledge group created!')
      setIsModalOpen(false)
      reset()
    },
    onError: (err: Error) => {
      toast.error(err?.message ?? 'Failed to create group')
    },
  })

  const onSubmit = (data: KnowledgeGroupFormValues) => {
    if (!user) return toast.error('You must be logged in')
    if (!currentAccount) return toast.error('No active account selected')
    createMutation.mutate({
      name: data.name,
      description: data.description,
      createdBy: user.id,
      accountId: currentAccount.id,
    })
  }

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col justify-between gap-4 border-b border-border/60 pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold uppercase tracking-wider text-foreground">
            Knowledge Groups
          </h1>
          <p className="text-xs text-muted-foreground">
            Group your different content resources to form a knowledge base.
          </p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="w-fit cursor-pointer gap-2 font-semibold uppercase tracking-wider text-xs"
        >
          <PlusIcon className="size-4" />
          Add Knowledge Group
        </Button>
      </div>

      {/* Grid of groups */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <Card key={n} className="animate-pulse border-border/40 bg-card/20">
              <CardHeader className="h-32" />
            </Card>
          ))}
        </div>
      ) : groups.length === 0 ? (
        <div className="flex min-h-75 flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-card/20 p-8 text-center">
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary mb-4">
            <LibraryBig className="size-6" />
          </div>
          <h3 className="text-sm font-bold uppercase tracking-wider">No Knowledge Groups</h3>
          <p className="mt-1 text-xs text-muted-foreground max-w-sm">
            Create a knowledge group to organize your content sources like PDFs, websites, and text documents.
          </p>
          <Button
            onClick={() => setIsModalOpen(true)}
            variant="outline"
            className="mt-4 font-semibold uppercase tracking-wider text-xs"
          >
            Create First Group
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group: any) => (
            <Card
              key={group.id}
              className="group flex flex-col justify-between border-border/40 hover:border-primary/30 bg-card/20 hover:bg-card/45 backdrop-blur-md transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              onClick={() => navigate({ to: '/app/knowledge-base/$id', params: { id: String(group.id) } })}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-sm font-bold tracking-wide text-foreground group-hover:text-primary transition-colors">
                    {group.name}
                  </CardTitle>
                  <div className="flex items-center gap-1">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/5 border border-primary/10 text-primary/80">
                      <LibraryBig className="size-3.5" />
                    </div>
                    <ChevronRight className="size-4 text-muted-foreground/40 group-hover:text-primary/60 transition-colors" />
                  </div>
                </div>
                {group.description && (
                  <CardDescription className="text-xs text-muted-foreground/80 line-clamp-3 mt-1.5 leading-relaxed">
                    {group.description}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="border-t border-border/30 pt-3 pb-3 flex items-center justify-between text-[10px] text-muted-foreground/70 font-medium uppercase tracking-wider bg-background/10">
                <div className="flex items-center gap-1.5">
                  <Calendar className="size-3" />
                  <span>{new Date(group.createdAt).toLocaleDateString()}</span>
                </div>
                <span>ID: {group.id}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Modal */}
      <CustomModal
        open={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open)
          if (!open) reset()
        }}
        title="Add Knowledge Group"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
              Group Name
            </Label>
            <Input
              id="name"
              placeholder="e.g. Product Documentation"
              className="h-10 bg-background/40 focus-visible:bg-background/80"
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && (
              <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Provide a description of the knowledge group..."
              className="bg-background/40 focus-visible:bg-background/80"
              {...register('description')}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border/40 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => { setIsModalOpen(false); reset() }}
              className="font-semibold uppercase tracking-wider text-xs h-9 cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createMutation.isPending}
              className="font-semibold uppercase tracking-wider text-xs h-9 cursor-pointer"
            >
              {createMutation.isPending ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Creating...</>
              ) : 'Create Group'}
            </Button>
          </div>
        </form>
      </CustomModal>
    </div>
  )
}
