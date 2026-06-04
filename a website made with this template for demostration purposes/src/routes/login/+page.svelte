<script lang="ts">
    import { enhance } from '$app/forms';
    import { Button } from '$lib/components/ui/button';
    import { Input } from '$lib/components/ui/input';
    import { Label } from '$lib/components/ui/label';
    import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '$lib/components/ui/card';
    import { AlertTriangle } from 'lucide-svelte';

    let { form } = $props();
    let loading = $state(false);
</script>

<div class="container flex h-screen w-screen flex-col items-center justify-center">
    <a href="/" class="absolute left-4 top-4 md:left-8 md:top-8 text-sm font-medium hover:underline">
        &larr; Back to Home
    </a>
    
    <Card class="w-full sm:w-[400px]">
        <CardHeader class="space-y-1">
            <CardTitle class="text-2xl text-center">Staff Login</CardTitle>
            <CardDescription class="text-center">
                Enter your email and password to access the admin panel.
            </CardDescription>
        </CardHeader>
        <CardContent>
            {#if form?.message}
                <div class="bg-destructive/10 text-destructive text-sm p-3 rounded-md flex items-center gap-2 mb-4">
                    <AlertTriangle class="h-4 w-4" />
                    {form.message}
                </div>
            {/if}
            <form method="POST" action="?/login" use:enhance={() => { loading = true; return async ({ update }) => { loading = false; update(); }; }}>
                <div class="grid gap-4">
                    <div class="grid gap-2">
                        <Label for="email">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="m@example.com" required />
                    </div>
                    <div class="grid gap-2">
                        <Label for="password">Password</Label>
                        <Input id="password" name="password" type="password" required />
                    </div>
                    <Button type="submit" class="w-full" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </Button>
                </div>
            </form>
        </CardContent>
        <CardFooter class="flex flex-col space-y-4">
            <div class="text-sm text-muted-foreground text-center">
                Need access? Contact the administrator.
            </div>
        </CardFooter>
    </Card>
</div>
