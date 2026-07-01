import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/about')({
    component: About,
})

function About() {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold tracking-tight mb-4">About</h1>
            <p className="text-muted-foreground">This is the about page. More information about Ratachu will be added here!</p>
        </div>
    )
}
