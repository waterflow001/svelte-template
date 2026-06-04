<script lang="ts">
  import { page } from "$app/stores";
  import { Button } from "$lib/components/ui/button";
  import {
    LayoutDashboard,
    Utensils,
    Calendar,
    MessageSquare,
    Settings,
    LogOut,
  } from "lucide-svelte";

  let { data, children } = $props();

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/menu", label: "Menu Manager", icon: Utensils },
    { href: "/admin/reservations", label: "Reservations", icon: Calendar },
    { href: "/admin/reviews", label: "Reviews", icon: MessageSquare },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];
</script>

<div class="flex h-screen overflow-hidden bg-muted/40">
  <aside class="w-64 border-r bg-background hidden md:flex flex-col">
    <div class="p-6 border-b">
      <h2 class="text-xl font-bold">MCC Admin</h2>
      <p class="text-sm text-muted-foreground">Logged in as {data.user.name}</p>
    </div>
    <nav class="flex-1 overflow-y-auto py-4">
      <ul class="space-y-1 px-4">
        {#each navItems as item}
          <li>
            <a
              href={item.href}
              class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors {$page
                .url.pathname === item.href
                ? 'bg-primary text-primary-foreground'
                : 'hover:bg-muted text-muted-foreground hover:text-foreground'}"
            >
              <item.icon class="h-4 w-4" />
              {item.label}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
    <div class="p-4 border-t">
      <form action="/logout" method="POST">
        <Button
          type="submit"
          variant="outline"
          class="w-full flex justify-start gap-3"
        >
          <LogOut class="h-4 w-4" />
          Logout
        </Button>
      </form>
    </div>
  </aside>

  <main class="flex-1 overflow-y-auto">
    <div class="p-6 md:p-8">
      {@render children()}
    </div>
  </main>
</div>
