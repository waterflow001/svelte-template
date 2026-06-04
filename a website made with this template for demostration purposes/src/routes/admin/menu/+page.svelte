<script lang="ts">
  import { enhance } from "$app/forms";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Label } from "$lib/components/ui/label";
  import { Textarea } from "$lib/components/ui/textarea";
  import { Switch } from "$lib/components/ui/switch";
  import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
  } from "$lib/components/ui/card";
  import {
    Trash2,
    Plus,
    Upload,
    Image as ImageIcon,
    Search,
    Edit2,
  } from "lucide-svelte";

  let { data } = $props();
  let isCreating = $state(false);
  let isEditing = $state(false);
  let editingItem = $state(null as any);
  let isUploading = $state(false);
  let imageUrl = $state("");
  let uploadProgress = $state(0);
  let searchQuery = $state("");
  let categoryFilter = $state("all");
  let filteredItems = $state([...data.items]);

  function applyFilters() {
    let results = [...data.items];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q),
      );
    }

    // Category filter
    if (categoryFilter !== "all") {
      results = results.filter((item) => item.category === categoryFilter);
    }

    filteredItems = results;
  }

  function handleSearch(e: any) {
    searchQuery = e.target.value;
    applyFilters();
  }

  function handleCategoryChange(e: any) {
    categoryFilter = e.target.value;
    applyFilters();
  }

  function startEdit(item: any) {
    editingItem = { ...item };
    imageUrl = item.image || "";
    isEditing = true;
  }

  function cancelEdit() {
    isEditing = false;
    editingItem = null;
    imageUrl = "";
  }

  async function handleImageUpload(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    isUploading = true;
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (result.success && result.url) {
        imageUrl = result.url;
      } else {
        alert("Upload failed: " + (result.message || "Unknown error"));
      }
    } catch (err) {
      alert("Upload error: " + (err as Error).message);
    } finally {
      isUploading = false;
      uploadProgress = 0;
    }
  }
</script>

<div class="space-y-6">
  <div class="flex justify-between items-center">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Menu Manager</h1>
      <p class="text-muted-foreground">
        Manage your restaurant's menu items with images.
      </p>
    </div>
    <Button onclick={() => (isCreating = !isCreating)}>
      <Plus class="h-4 w-4 mr-2" />
      Add Item
    </Button>
  </div>

  <!-- Search and Filters -->
  <div class="bg-card border rounded-lg p-6 space-y-4">
    <div class="flex items-center gap-2 bg-muted/50 rounded-lg px-3 py-2">
      <Search class="h-4 w-4 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Search by name or description..."
        value={searchQuery}
        onchange={handleSearch}
        oninput={handleSearch}
        class="border-0 bg-transparent focus-visible:ring-0 pl-0"
      />
    </div>

    <div>
      <label class="text-sm font-medium text-muted-foreground">Category</label>
      <select
        value={categoryFilter}
        onchange={handleCategoryChange}
        class="mt-1 block w-full px-3 py-2 border border-input rounded-md bg-background"
      >
        <option value="all">All Categories</option>
        {#each [...new Set(data.items.map((item) => item.category))] as cat}
          <option value={cat}>{cat}</option>
        {/each}
      </select>
    </div>
  </div>

  {#if isCreating}
    <Card>
      <CardHeader>
        <CardTitle>Add New Menu Item</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          method="POST"
          action="?/create"
          use:enhance={() => {
            return async ({ update }) => {
              isCreating = false;
              imageUrl = "";
              update();
            };
          }}
          class="grid gap-4 md:grid-cols-2"
        >
          <div class="grid gap-2">
            <Label for="name">Name *</Label>
            <Input id="name" name="name" required />
          </div>
          <div class="grid gap-2">
            <Label for="price">Price (e.g. €15.90) *</Label>
            <Input id="price" name="price" required />
          </div>
          <div class="grid gap-2">
            <Label for="category">Category *</Label>
            <Input
              id="category"
              name="category"
              placeholder="Starter, Main, Dessert..."
              required
            />
          </div>
          <div class="grid gap-2 md:col-span-2">
            <Label for="description">Description</Label>
            <Textarea id="description" name="description" />
          </div>

          <!-- Menu Item Tags -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:col-span-2">
            <div
              class="flex items-center gap-3 p-3 rounded-lg border border-input bg-card hover:bg-muted/50 transition-colors"
            >
              <Switch name="isSignature" value="true" />
              <Label for="isSignature" class="cursor-pointer flex-1 m-0">
                <span class="text-sm font-medium">Signature Dish</span>
                <span class="text-xs text-muted-foreground block"
                  >Featured item</span
                >
              </Label>
            </div>
            <div
              class="flex items-center gap-3 p-3 rounded-lg border border-input bg-card hover:bg-muted/50 transition-colors"
            >
              <Switch name="isVegetarian" value="true" />
              <Label for="isVegetarian" class="cursor-pointer flex-1 m-0">
                <span class="text-sm font-medium">Vegetarian</span>
                <span class="text-xs text-muted-foreground block">No meat</span>
              </Label>
            </div>
          </div>

          <div class="grid gap-2 md:col-span-2">
            <Label for="allergens">Allergens (comma separated)</Label>
            <Input
              id="allergens"
              name="allergens"
              placeholder="e.g. gluten, nuts, dairy"
            />
          </div>

          <!-- Image Upload -->
          <div class="grid gap-2 md:col-span-2">
            <Label>Image</Label>
            <div class="flex gap-4 items-start">
              {#if imageUrl}
                <div
                  class="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-primary"
                >
                  <img
                    src={imageUrl}
                    alt="Preview"
                    class="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onclick={() => (imageUrl = "")}
                    class="absolute top-1 right-1 bg-destructive text-white rounded-full p-1 text-xs hover:bg-destructive/90"
                  >
                    ✕
                  </button>
                </div>
              {/if}
              <div class="flex-1">
                <div
                  class="relative border-2 border-dashed border-muted-foreground/50 rounded-lg p-4 text-center hover:border-primary transition-colors cursor-pointer"
                >
                  <input
                    type="file"
                    id="image"
                    accept="image/*"
                    onchange={handleImageUpload}
                    disabled={isUploading}
                    class="absolute inset-0 cursor-pointer opacity-0"
                  />
                  <ImageIcon
                    class="h-6 w-6 mx-auto mb-2 text-muted-foreground"
                  />
                  <p class="text-sm font-medium">
                    {isUploading
                      ? "Uploading..."
                      : "Click to upload or drag image"}
                  </p>
                  <p class="text-xs text-muted-foreground">
                    PNG, JPG, WebP up to 5MB
                  </p>
                </div>
              </div>
            </div>
            {#if imageUrl}
              <input type="hidden" name="image" value={imageUrl} />
            {/if}
          </div>

          <Button type="submit" class="md:col-span-2" disabled={isUploading}
            >Save Item</Button
          >
        </form>
      </CardContent>
    </Card>
  {/if}

  {#if isEditing && editingItem}
    <Card>
      <CardHeader>
        <CardTitle>Edit Menu Item</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          method="POST"
          action="?/update"
          use:enhance={() => {
            return async ({ update }) => {
              isEditing = false;
              editingItem = null;
              imageUrl = "";
              update();
            };
          }}
          class="grid gap-4 md:grid-cols-2"
        >
          <input type="hidden" name="id" value={editingItem.id} />
          <div class="grid gap-2">
            <Label for="edit-name">Name *</Label>
            <Input
              id="edit-name"
              name="name"
              bind:value={editingItem.name}
              required
            />
          </div>
          <div class="grid gap-2">
            <Label for="edit-price">Price (e.g. €15.90) *</Label>
            <Input
              id="edit-price"
              name="price"
              bind:value={editingItem.price}
              required
            />
          </div>
          <div class="grid gap-2">
            <Label for="edit-category">Category *</Label>
            <Input
              id="edit-category"
              name="category"
              placeholder="Starter, Main, Dessert..."
              bind:value={editingItem.category}
              required
            />
          </div>
          <div class="grid gap-2 md:col-span-2">
            <Label for="edit-description">Description</Label>
            <Textarea
              id="edit-description"
              name="description"
              bind:value={editingItem.description}
            />
          </div>

          <!-- Menu Item Tags -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:col-span-2">
            <div
              class="flex items-center gap-3 p-3 rounded-lg border border-input bg-card hover:bg-muted/50 transition-colors"
            >
              <Switch
                name="isSignature"
                value="true"
                checked={editingItem.isSignature}
                onchange={(checked) => (editingItem.isSignature = checked)}
              />
              <Label for="edit-isSignature" class="cursor-pointer flex-1 m-0">
                <span class="text-sm font-medium">Signature Dish</span>
                <span class="text-xs text-muted-foreground block"
                  >Featured item</span
                >
              </Label>
            </div>
            <div
              class="flex items-center gap-3 p-3 rounded-lg border border-input bg-card hover:bg-muted/50 transition-colors"
            >
              <Switch
                name="isVegetarian"
                value="true"
                checked={editingItem.isVegetarian}
                onchange={(checked) => (editingItem.isVegetarian = checked)}
              />
              <Label for="edit-isVegetarian" class="cursor-pointer flex-1 m-0">
                <span class="text-sm font-medium">Vegetarian</span>
                <span class="text-xs text-muted-foreground block">No meat</span>
              </Label>
            </div>
          </div>

          <div class="grid gap-2 md:col-span-2">
            <Label for="edit-allergens">Allergens (comma separated)</Label>
            <Input
              id="edit-allergens"
              name="allergens"
              bind:value={editingItem.allergens}
              placeholder="e.g. gluten, nuts, dairy"
            />
          </div>

          <!-- Image Upload -->
          <div class="grid gap-2 md:col-span-2">
            <Label>Image</Label>
            <div class="flex gap-4 items-start">
              {#if imageUrl}
                <div
                  class="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-primary"
                >
                  <img
                    src={imageUrl}
                    alt="Preview"
                    class="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onclick={() => (imageUrl = "")}
                    class="absolute top-1 right-1 bg-destructive text-white rounded-full p-1 text-xs hover:bg-destructive/90"
                  >
                    ✕
                  </button>
                </div>
              {/if}
              <div class="flex-1">
                <div
                  class="relative border-2 border-dashed border-muted-foreground/50 rounded-lg p-4 text-center hover:border-primary transition-colors cursor-pointer"
                >
                  <input
                    type="file"
                    id="edit-image"
                    accept="image/*"
                    onchange={handleImageUpload}
                    disabled={isUploading}
                    class="absolute inset-0 cursor-pointer opacity-0"
                  />
                  <ImageIcon
                    class="h-6 w-6 mx-auto mb-2 text-muted-foreground"
                  />
                  <p class="text-sm font-medium">
                    {isUploading
                      ? "Uploading..."
                      : "Click to upload or drag image"}
                  </p>
                  <p class="text-xs text-muted-foreground">
                    PNG, JPG, WebP up to 5MB
                  </p>
                </div>
              </div>
            </div>
            {#if imageUrl}
              <input type="hidden" name="image" value={imageUrl} />
            {/if}
          </div>

          <div class="flex gap-2 md:col-span-2">
            <Button type="submit" class="flex-1" disabled={isUploading}>
              Save Changes
            </Button>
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

  <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {#each filteredItems as item}
      <Card class="overflow-hidden flex flex-col">
        {#if item.image}
          <div class="relative w-full h-40 overflow-hidden bg-muted">
            <img
              src={item.image}
              alt={item.name}
              class="w-full h-full object-cover hover:scale-105 transition-transform"
            />
          </div>
        {/if}
        <CardHeader class="pb-2 flex flex-row justify-between items-start">
          <div class="flex-1">
            <CardTitle class="text-lg">{item.name}</CardTitle>
            <div class="text-sm font-semibold text-primary">{item.price}</div>
          </div>
          <span
            class="text-xs bg-muted px-2 py-1 rounded-full whitespace-nowrap ml-2"
            >{item.category}</span
          >
        </CardHeader>
        <CardContent class="flex-1 flex flex-col">
          <p class="text-sm text-muted-foreground mb-4 flex-1">
            {item.description || "No description"}
          </p>
          <div class="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              class="flex-1"
              onclick={() => startEdit(item)}
            >
              <Edit2 class="h-4 w-4 mr-2" /> Edit
            </Button>
            <form method="POST" action="?/delete" use:enhance class="flex-1">
              <input type="hidden" name="id" value={item.id} />
              <Button
                type="submit"
                variant="destructive"
                size="sm"
                class="w-full"
              >
                <Trash2 class="h-4 w-4 mr-2" /> Delete
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    {/each}
  </div>

  {#if filteredItems.length === 0}
    <div class="text-center p-12 bg-muted/20 rounded-xl border border-dashed">
      <p class="text-muted-foreground">No menu items found.</p>
    </div>
  {/if}
</div>
