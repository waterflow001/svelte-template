<script lang="ts">
  import { enhance } from "$app/forms";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
  } from "$lib/components/ui/card";
  import { Badge } from "$lib/components/ui/badge";
  import { Trash2, Plus, ArrowUpDown, Search } from "lucide-svelte";

  let { data } = $props();
  let isCreating = $state(false);
  let searchQuery = $state("");
  let roleFilter = $state("all");
  let sortBy = $state("created");
  let sortOrder = $state("desc");
  let filteredUsers = $state([...data.users]);

  function applyFilters() {
    let results = [...data.users];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (user) =>
          user.name.toLowerCase().includes(q) ||
          user.email.toLowerCase().includes(q),
      );
    }

    // Role filter
    if (roleFilter !== "all") {
      results = results.filter((user) => user.role === roleFilter);
    }

    // Sort
    results.sort((a, b) => {
      let aVal: any = a.createdAt;
      let bVal: any = b.createdAt;

      if (sortBy === "name") {
        aVal = a.name;
        bVal = b.name;
      } else if (sortBy === "email") {
        aVal = a.email;
        bVal = b.email;
      }

      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    filteredUsers = results;
  }

  function handleSearch(e: any) {
    searchQuery = e.target.value;
    applyFilters();
  }

  function handleRoleChange(e: any) {
    roleFilter = e.target.value;
    applyFilters();
  }

  function handleSortChange(e: any) {
    sortBy = e.target.value;
    applyFilters();
  }

  function handleSortOrderChange() {
    sortOrder = sortOrder === "asc" ? "desc" : "asc";
    applyFilters();
  }

  function getRoleBadgeClass(role: string) {
    if (role === "admin") return "bg-red-500 hover:bg-red-600 text-white";
    if (role === "staff") return "bg-blue-500 hover:bg-blue-600 text-white";
    return "bg-gray-500 hover:bg-gray-600 text-white";
  }

  function formatDate(date: any) {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }
</script>

<div class="space-y-6">
  <div class="flex justify-between items-center">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">User Management</h1>
      <p class="text-muted-foreground">Manage staff and user accounts.</p>
    </div>
    <Button onclick={() => (isCreating = !isCreating)}>
      <Plus class="h-4 w-4 mr-2" />
      New User
    </Button>
  </div>

  {#if isCreating}
    <Card>
      <CardHeader>
        <CardTitle>Create New User</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          method="POST"
          action="?/createUser"
          use:enhance={() => {
            return async ({ update }) => {
              isCreating = false;
              update();
            };
          }}
          class="grid gap-4"
        >
          <div class="grid gap-2">
            <label for="email" class="text-sm font-medium">Email *</label>
            <Input id="email" name="email" type="email" required />
          </div>
          <div class="grid gap-2">
            <label for="name" class="text-sm font-medium">Full Name *</label>
            <Input id="name" name="name" required />
          </div>
          <div class="grid gap-2">
            <label for="password" class="text-sm font-medium">Password *</label>
            <Input id="password" name="password" type="password" required />
          </div>
          <div class="grid gap-2">
            <label for="role" class="text-sm font-medium">Role *</label>
            <select
              id="role"
              name="role"
              class="px-3 py-2 border border-input rounded-md bg-background"
              required
            >
              <option value="user">User</option>
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div class="flex gap-2">
            <Button type="submit" class="flex-1">Create User</Button>
            <Button
              type="button"
              variant="outline"
              onclick={() => (isCreating = false)}
              class="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  {/if}

  <!-- Search and Filters -->
  <div class="bg-card border rounded-lg p-6 space-y-4">
    <div class="flex items-center gap-2 bg-muted/50 rounded-lg px-3 py-2">
      <Search class="h-4 w-4 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Search by name or email..."
        value={searchQuery}
        onchange={handleSearch}
        oninput={handleSearch}
        class="border-0 bg-transparent focus-visible:ring-0 pl-0"
      />
    </div>

    <div class="flex gap-4">
      <div class="flex-1">
        <label class="text-sm font-medium text-muted-foreground">Role</label>
        <select
          value={roleFilter}
          onchange={handleRoleChange}
          class="mt-1 block w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
          <option value="user">User</option>
        </select>
      </div>
      <div class="flex-1">
        <label class="text-sm font-medium text-muted-foreground">Sort By</label>
        <select
          value={sortBy}
          onchange={handleSortChange}
          class="mt-1 block w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="created">Created Date</option>
          <option value="name">Name</option>
          <option value="email">Email</option>
        </select>
      </div>
      <div class="flex items-end">
        <Button
          variant="outline"
          size="sm"
          onclick={handleSortOrderChange}
          class="w-full"
        >
          <ArrowUpDown class="h-4 w-4" />
          {sortOrder === "asc" ? "ASC" : "DESC"}
        </Button>
      </div>
    </div>
  </div>

  <!-- Users Table -->
  <div class="bg-card border rounded-lg overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b">
            <th class="text-left px-6 py-3 font-semibold">Name</th>
            <th class="text-left px-6 py-3 font-semibold">Email</th>
            <th class="text-left px-6 py-3 font-semibold">Role</th>
            <th class="text-left px-6 py-3 font-semibold">Created</th>
            <th class="text-left px-6 py-3 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {#each filteredUsers as user}
            <tr class="border-b hover:bg-muted/50 transition-colors">
              <td class="px-6 py-3">{user.name}</td>
              <td class="px-6 py-3 text-sm text-muted-foreground">
                {user.email}
              </td>
              <td class="px-6 py-3">
                <Badge class={getRoleBadgeClass(user.role)}>
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </Badge>
              </td>
              <td class="px-6 py-3 text-sm text-muted-foreground">
                {formatDate(user.createdAt)}
              </td>
              <td class="px-6 py-3">
                {#if user.id !== data.currentUser.id}
                  <div class="flex gap-2">
                    {#if user.role !== "admin"}
                      <form
                        method="POST"
                        action="?/promoteToStaff"
                        use:enhance
                        class="inline"
                      >
                        <input type="hidden" name="userId" value={user.id} />
                        <Button type="submit" size="sm" variant="outline">
                          Promote
                        </Button>
                      </form>
                    {/if}
                    {#if user.role !== "user"}
                      <form
                        method="POST"
                        action="?/demoteFromStaff"
                        use:enhance
                        class="inline"
                      >
                        <input type="hidden" name="userId" value={user.id} />
                        <Button type="submit" size="sm" variant="outline">
                          Demote
                        </Button>
                      </form>
                    {/if}
                    <form
                      method="POST"
                      action="?/deleteUser"
                      use:enhance
                      class="inline"
                    >
                      <input type="hidden" name="userId" value={user.id} />
                      <Button
                        type="submit"
                        size="sm"
                        variant="destructive"
                        onclick={(e) => {
                          if (
                            !confirm(
                              `Are you sure you want to delete ${user.name}?`,
                            )
                          ) {
                            e.preventDefault();
                          }
                        }}
                      >
                        <Trash2 class="h-4 w-4" />
                      </Button>
                    </form>
                  </div>
                {:else}
                  <span class="text-sm text-muted-foreground">
                    Current User
                  </span>
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>

  {#if filteredUsers.length === 0}
    <div class="text-center p-12 bg-muted/20 rounded-xl border border-dashed">
      <p class="text-muted-foreground">No users found.</p>
    </div>
  {/if}
</div>
