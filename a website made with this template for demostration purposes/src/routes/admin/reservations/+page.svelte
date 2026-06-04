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
  import { Check, X, Clock, Search, Edit2, Trash2 } from "lucide-svelte";

  let { data } = $props();
  let searchQuery = $state("");
  let statusFilter = $state("all");
  let sortBy = $state("date");
  let sortOrder = $state("desc");
  let isEditing = $state(false);
  let editingRes = $state(null as any);
  let filteredReservations = $state([...data.reservations]);

  function applyFilters() {
    let results = [...data.reservations];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (res) =>
          res.name.toLowerCase().includes(q) ||
          res.email.toLowerCase().includes(q) ||
          res.phone.includes(q),
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      results = results.filter((res) => res.status === statusFilter);
    }

    // Sort
    results.sort((a, b) => {
      let aVal: any = a.date;
      let bVal: any = b.date;

      if (sortBy === "name") {
        aVal = a.name;
        bVal = b.name;
      } else if (sortBy === "guests") {
        aVal = a.guests;
        bVal = b.guests;
      } else if (sortBy === "created") {
        aVal = a.createdAt;
        bVal = b.createdAt;
      }

      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    filteredReservations = results;
  }

  function handleSearch(e: any) {
    searchQuery = e.target.value;
    applyFilters();
  }

  function handleStatusChange(e: any) {
    statusFilter = e.target.value;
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

  function startEdit(res: any) {
    editingRes = { ...res };
    isEditing = true;
  }

  function cancelEdit() {
    isEditing = false;
    editingRes = null;
  }

  function getStatusBadgeClass(status: string) {
    if (status === "confirmed")
      return "bg-green-500 hover:bg-green-600 text-white";
    if (status === "cancelled") return "bg-red-500 hover:bg-red-600 text-white";
    return "bg-orange-500 hover:bg-orange-600 text-white";
  }
</script>

<div class="space-y-6">
  <div>
    <h1 class="text-3xl font-bold tracking-tight">Reservations Manager</h1>
    <p class="text-muted-foreground">Manage incoming table reservations.</p>
  </div>

  <!-- Search and Filters -->
  <div class="bg-card border rounded-lg p-6 space-y-4">
    <div class="flex items-center gap-2 bg-muted/50 rounded-lg px-3 py-2">
      <Search class="h-4 w-4 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Search by name, email, or phone..."
        value={searchQuery}
        onchange={handleSearch}
        oninput={handleSearch}
        class="border-0 bg-transparent focus-visible:ring-0 pl-0"
      />
    </div>

    <div class="flex flex-wrap gap-4">
      <div>
        <label class="text-sm font-medium text-muted-foreground">Status</label>
        <select
          value={statusFilter}
          onchange={handleStatusChange}
          class="mt-1 block w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div>
        <label class="text-sm font-medium text-muted-foreground">Sort By</label>
        <select
          value={sortBy}
          onchange={handleSortChange}
          class="mt-1 block w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="date">Date</option>
          <option value="name">Name</option>
          <option value="guests">Guests</option>
          <option value="created">Created</option>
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

  {#if isEditing && editingRes}
    <Card>
      <CardHeader>
        <CardTitle>Edit Reservation</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          method="POST"
          action="?/updateReservation"
          use:enhance={() => {
            return async ({ update }) => {
              isEditing = false;
              editingRes = null;
              update();
            };
          }}
          class="grid gap-4"
        >
          <input type="hidden" name="id" value={editingRes.id} />
          <div class="grid gap-2">
            <label for="edit-name" class="text-sm font-medium">Name *</label>
            <Input
              id="edit-name"
              name="name"
              bind:value={editingRes.name}
              required
            />
          </div>
          <div class="grid gap-2">
            <label for="edit-email" class="text-sm font-medium">Email *</label>
            <Input
              id="edit-email"
              name="email"
              type="email"
              bind:value={editingRes.email}
              required
            />
          </div>
          <div class="grid gap-2">
            <label for="edit-phone" class="text-sm font-medium">Phone *</label>
            <Input
              id="edit-phone"
              name="phone"
              bind:value={editingRes.phone}
              required
            />
          </div>
          <div class="grid grid-cols-3 gap-4">
            <div class="grid gap-2">
              <label for="edit-date" class="text-sm font-medium">Date *</label>
              <Input
                id="edit-date"
                name="date"
                bind:value={editingRes.date}
                required
              />
            </div>
            <div class="grid gap-2">
              <label for="edit-time" class="text-sm font-medium">Time *</label>
              <Input
                id="edit-time"
                name="time"
                bind:value={editingRes.time}
                required
              />
            </div>
            <div class="grid gap-2">
              <label for="edit-guests" class="text-sm font-medium"
                >Guests *</label
              >
              <Input
                id="edit-guests"
                name="guests"
                type="number"
                bind:value={editingRes.guests}
                required
              />
            </div>
          </div>
          <div class="grid gap-2">
            <label for="edit-notes" class="text-sm font-medium">Notes</label>
            <textarea
              id="edit-notes"
              name="notes"
              bind:value={editingRes.notes}
              rows="3"
              class="px-3 py-2 border border-input rounded-md bg-background"
            ></textarea>
          </div>
          <div class="flex gap-2">
            <Button type="submit" class="flex-1">Save Changes</Button>
            <Button
              type="button"
              variant="outline"
              class="flex-1"
              onclick={cancelEdit}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  {/if}

  <div class="grid gap-4">
    {#each filteredReservations as res}
      <Card>
        <CardContent
          class="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div class="space-y-1 flex-1">
            <div class="flex items-center gap-3 mb-2">
              <h3 class="text-lg font-bold">{res.name}</h3>
              <Badge class={getStatusBadgeClass(res.status)}
                >{res.status.toUpperCase()}</Badge
              >
            </div>
            <div
              class="grid grid-cols-2 md:flex md:gap-8 text-sm text-muted-foreground"
            >
              <div class="flex items-center gap-2">
                <Clock class="h-4 w-4" />
                {res.date} at {res.time}
              </div>
              <div>👥 {res.guests} Guests</div>
              <div>📞 {res.phone}</div>
              <div>✉️ {res.email}</div>
            </div>
          </div>

          <div class="flex items-center gap-2 w-full md:w-auto flex-wrap">
            {#if res.status === "pending"}
              <Button
                size="sm"
                variant="outline"
                onclick={() => startEdit(res)}
                class="flex-1 md:flex-none"
              >
                <Edit2 class="h-4 w-4 mr-2" /> Edit
              </Button>
              <form
                method="POST"
                action="?/updateStatus"
                use:enhance
                class="flex-1 md:flex-none"
              >
                <input type="hidden" name="id" value={res.id} />
                <input type="hidden" name="status" value="confirmed" />
                <Button
                  type="submit"
                  size="sm"
                  class="w-full bg-green-500 hover:bg-green-600"
                >
                  <Check class="h-4 w-4 mr-2" /> Confirm
                </Button>
              </form>
              <form
                method="POST"
                action="?/updateStatus"
                use:enhance
                class="flex-1 md:flex-none"
              >
                <input type="hidden" name="id" value={res.id} />
                <input type="hidden" name="status" value="cancelled" />
                <Button
                  type="submit"
                  size="sm"
                  variant="destructive"
                  class="w-full"
                >
                  <X class="h-4 w-4 mr-2" /> Cancel
                </Button>
              </form>
            {:else}
              <Button
                size="sm"
                variant="outline"
                onclick={() => startEdit(res)}
                class="flex-1 md:flex-none"
              >
                <Edit2 class="h-4 w-4 mr-2" /> Edit
              </Button>
              <form
                method="POST"
                action="?/deleteReservation"
                use:enhance
                class="flex-1 md:flex-none"
              >
                <input type="hidden" name="id" value={res.id} />
                <Button
                  type="submit"
                  size="sm"
                  variant="destructive"
                  onclick={(e) => {
                    if (
                      !confirm(
                        "Are you sure you want to delete this reservation?",
                      )
                    ) {
                      e.preventDefault();
                    }
                  }}
                  class="w-full"
                >
                  <Trash2 class="h-4 w-4 mr-2" /> Delete
                </Button>
              </form>
              <form
                method="POST"
                action="?/updateStatus"
                use:enhance
                class="flex-1 md:flex-none md:w-40"
              >
                <input type="hidden" name="id" value={res.id} />
                <input type="hidden" name="status" value="pending" />
                <Button
                  type="submit"
                  size="sm"
                  variant="outline"
                  class="w-full"
                >
                  Revert to Pending
                </Button>
              </form>
            {/if}
          </div>
        </CardContent>
      </Card>
    {/each}

    {#if filteredReservations.length === 0}
      <div class="text-center p-12 bg-muted/20 rounded-xl border border-dashed">
        <p class="text-muted-foreground">No reservations found.</p>
      </div>
    {/if}
  </div>
</div>
