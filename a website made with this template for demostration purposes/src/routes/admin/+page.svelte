<script lang="ts">
    import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
    import { Utensils, Calendar, MessageSquare } from 'lucide-svelte';
    
    let { data } = $props();
</script>

<div class="space-y-6">
    <div>
        <h1 class="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p class="text-muted-foreground">Overview of your restaurant's activity.</p>
    </div>

    <div class="grid gap-4 md:grid-cols-3">
        <Card>
            <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle class="text-sm font-medium">Total Menu Items</CardTitle>
                <Utensils class="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div class="text-2xl font-bold">{data.stats.menuItems}</div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle class="text-sm font-medium">Pending Reservations</CardTitle>
                <Calendar class="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div class="text-2xl font-bold text-orange-500">{data.stats.pendingReservations}</div>
                <p class="text-xs text-muted-foreground mt-1">Require confirmation</p>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle class="text-sm font-medium">Pending Reviews</CardTitle>
                <MessageSquare class="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div class="text-2xl font-bold text-blue-500">{data.stats.pendingReviews}</div>
                <p class="text-xs text-muted-foreground mt-1">Require approval</p>
            </CardContent>
        </Card>
    </div>
</div>
