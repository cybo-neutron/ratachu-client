import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/blogs')({
    component: Blogs,
})

function Blogs() {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold tracking-tight mb-4">Blogs</h1>
            <p className="text-muted-foreground">Welcome to our blog page. New articles coming soon!</p>
        </div>
    )
}
