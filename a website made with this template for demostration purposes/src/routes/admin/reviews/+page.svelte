<script lang="ts">
  import { enhance } from "$app/forms";
  import { invalidateAll } from "$app/navigation";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
  } from "$lib/components/ui/card";
  import { Badge } from "$lib/components/ui/badge";
  import { Check, Trash2, Star, Search } from "lucide-svelte";

  let { data } = $props();
  let searchQuery = $state("");
  let approvalFilter = $state("all");
  let sortBy = $state("created");
  let sortOrder = $state("desc");

  let filteredReviews = $derived.by(() => {
    let results = [...data.reviews];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (review) =>
          review.name.toLowerCase().includes(q) ||
          review.comment.toLowerCase().includes(q),
      );
    }

    // Approval filter
    if (approvalFilter === "approved") {
      results = results.filter((review) => review.isApproved);
    } else if (approvalFilter === "pending") {
      results = results.filter((review) => !review.isApproved);
    }

    // Sort
    results.sort((a, b) => {
      let aVal: any = a.createdAt;
      let bVal: any = b.createdAt;

      if (sortBy === "name") {
        aVal = a.name;
        bVal = b.name;
      } else if (sortBy === "rating") {
        aVal = a.rating;
        bVal = b.rating;
      }

      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return results;
  });

  function handleSearch(e: any) {
    searchQuery = e.target.value;
  }

  function handleApprovalChange(e: any) {
    approvalFilter = e.target.value;
  }

  function handleSortChange(e: any) {
    sortBy = e.target.value;
  }

  function handleSortOrderChange() {
    sortOrder = sortOrder === "asc" ? "desc" : "asc";
  }
</script>

<div class="space-y-6">
  <div>
    <h1 class="text-3xl font-bold tracking-tight">Reviews Moderation</h1>
    <p class="text-muted-foreground">Approve or delete user reviews.</p>
  </div>

  <!-- Search and Filters -->
  <div class="bg-card border rounded-lg p-6 space-y-4">
    <div class="flex items-center gap-2 bg-muted/50 rounded-lg px-3 py-2">
      <Search class="h-4 w-4 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Search by name or comment..."
        value={searchQuery}
        onchange={handleSearch}
        oninput={handleSearch}
        class="border-0 bg-transparent focus-visible:ring-0 pl-0"
      />
    </div>

    <div class="flex flex-wrap gap-4">
      <div>
        <label
          for="status-filter"
          class="text-sm font-medium text-muted-foreground">Status</label
        >
        <select
          id="status-filter"
          value={approvalFilter}
          onchange={handleApprovalChange}
          class="mt-1 block w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="all">All Reviews</option>
          <option value="pending">Pending Approval</option>
          <option value="approved">Approved</option>
        </select>
      </div>

      <div>
        <label
          for="sort-by-filter"
          class="text-sm font-medium text-muted-foreground">Sort By</label
        >
        <select
          id="sort-by-filter"
          value={sortBy}
          onchange={handleSortChange}
          class="mt-1 block w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="created">Date Created</option>
          <option value="name">Name</option>
          <option value="rating">Rating</option>
        </select>
      </div>

      <div>
        <label class="text-sm font-medium text-muted-foreground">Order</label>
        <Button
          variant="outline"
          size="sm"
          onclick={handleSortOrderChange}
          class="mt-1 w-full"
        >
          {sortOrder === "asc" ? "↑ Ascending" : "↓ Descending"}
        </Button>
      </div>
    </div>
  </div>

  <div class="grid gap-4 md:grid-cols-2">
    {#each filteredReviews as review}
      <Card
        class={review.isApproved ? "border-primary/20" : "border-orange-500/50"}
      >
        <CardHeader class="pb-2 flex flex-row justify-between items-start">
          <div>
            <CardTitle class="text-lg">{review.name}</CardTitle>
            <div class="flex text-yellow-500 mt-1">
              {#each Array(5) as _, i}
                <Star
                  class="h-4 w-4 {i < review.rating
                    ? 'fill-current'
                    : 'text-muted-foreground opacity-30'}"
                />
              {/each}
            </div>
          </div>
          {#if review.isApproved}
            <Badge variant="secondary" class="bg-green-500/10 text-green-600"
              >Approved</Badge
            >
          {:else}
            <Badge variant="outline" class="border-orange-500 text-orange-500"
              >Pending</Badge
            >
          {/if}
        </CardHeader>
        <CardContent>
          <p class="text-sm italic mb-4">"{review.comment}"</p>
          <div class="flex items-center gap-2">
            {#if !review.isApproved}
              <form
                method="POST"
                action="?/approve"
                use:enhance={() => {
                  return async ({ result }) => {
                    if (result.type === "success") {
                      await invalidateAll();
                    }
                  };
                }}
                class="flex-1"
              >
                <input type="hidden" name="id" value={review.id} />
                <Button
                  type="submit"
                  size="sm"
                  class="w-full bg-green-500 hover:bg-green-600"
                >
                  <Check class="h-4 w-4 mr-2" /> Approve
                </Button>
              </form>
            {/if}
            <form
              method="POST"
              action="?/delete"
              use:enhance={() => {
                return async ({ result }) => {
                  if (result.type === "success") {
                    await invalidateAll();
                  }
                };
              }}
              class="flex-1"
            >
              <input type="hidden" name="id" value={review.id} />
              <Button
                type="submit"
                size="sm"
                variant="destructive"
                class="w-full"
              >
                <Trash2 class="h-4 w-4 mr-2" /> Delete
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    {/each}

    {#if data.reviews.length === 0}
      <div
        class="col-span-2 text-center p-12 bg-muted/20 rounded-xl border border-dashed"
      >
        <p class="text-muted-foreground">No reviews submitted yet.</p>
      </div>
    {/if}
  </div>
</div>
