import { Button } from '@/components/ui/button'
import { createFileRoute } from '@tanstack/react-router'
import { PlusIcon } from 'lucide-react'

export const Route = createFileRoute('/app/knowledge-base/')({
    component: RouteComponent,
})

function RouteComponent() {
    return <div>
        <div className="flex justify-end">
            <Button>
                <PlusIcon />
                Add Knowledge Base
            </Button>
        </div>
    </div>
}
