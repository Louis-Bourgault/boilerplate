<script>
    import { Button } from '$lib/components/ui/button';
</script>

<div class="min-h-screen bg-background">
    <!-- Header -->
    <header class="border-b">
        <div class="container mx-auto px-4 py-4 flex justify-between items-center">
            <!-- Logo -->
            <div class="text-2xl font-bold text-primary">
                Boilerplate
            </div>
            
            <!-- Navigation Links -->
            <nav class="flex gap-4">
                <Button variant="ghost" href="/login">Login</Button>
                <Button href="/dashboard">Dashboard</Button>
            </nav>
        </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-16">
        <div class="text-center max-w-4xl mx-auto">
            <h1 class="text-4xl md:text-6xl font-bold mb-6">
                Welcome to Your
                <span class="text-primary">Boilerplate</span>
            </h1>
            <p class="text-xl text-muted-foreground mb-8">
                A modern, fast, and scalable foundation for your next project.
                Built with the latest technologies and best practices.
            </p>
            <div class="flex gap-4 justify-center">
                <Button size="lg" href="/dashboard">Get Started</Button>
                <Button variant="outline" size="lg" href="/login">Sign In</Button>
            </div>
        </div>
    </main>
</div>