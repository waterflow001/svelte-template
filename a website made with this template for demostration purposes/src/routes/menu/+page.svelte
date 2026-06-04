<script lang="ts">
    import { Input } from "$lib/components/ui/input";
    import { Badge } from "$lib/components/ui/badge";
    import { Button } from "$lib/components/ui/button";
    import { Search, UtensilsCrossed } from "lucide-svelte";

    let { data } = $props();
    let searchQuery = $state("");
    let activeCategory = $state("Tout");

    const allCategories = $derived([
        "Tout",
        ...new Set(data.menuItems.map((item: any) => item.category))
    ]);

    let filteredItems = $derived(
        data.menuItems.filter((item: any) => {
            const matchesSearch =
                !searchQuery ||
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchesCategory = activeCategory === "Tout" || item.category === activeCategory;
            return matchesSearch && matchesCategory;
        })
    );

    let displayCategories = $derived(
        activeCategory === "Tout"
            ? [...new Set(filteredItems.map((i: any) => i.category))]
            : [activeCategory]
    );

    const categoryEmoji: Record<string, string> = {
        "Entrées": "🥗",
        "Les Flam's": "🫓",
        "Viandes": "🥩",
        "Burgers": "🍔",
        "Poissons & Fruits de Mer": "🐟",
        "Végétarien": "🌿",
        "Desserts": "🍮",
        "Cocktails": "🍹",
        "Apéritifs": "🥂",
        "Bières": "🍺",
        "Boissons": "💧",
    };
</script>

<svelte:head>
    <title>Menu — Monplaisir Côté Cour</title>
    <meta name="description" content="Découvrez le menu de Monplaisir Côté Cour : entrées, viandes, poissons, flammekueche, végétarien, desserts et boissons. Cuisine fusion franco-alpine-italienne à Lyon." />
</svelte:head>

<div class="min-h-screen">
    <!-- Header -->
    <div class="bg-gradient-to-b from-primary/10 to-transparent pt-16 pb-10 px-4">
        <div class="container mx-auto max-w-6xl text-center">
            <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">Notre Menu</h1>
            <p class="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                Une cuisine maison, de saison, avec des produits frais — la philosophie du Chef Romain Valencin.
            </p>

            <!-- Search -->
            <div class="relative w-full max-w-lg mx-auto mb-8">
                <Search class="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Rechercher un plat, ingrédient..."
                    class="pl-12 h-12 text-base rounded-full bg-background shadow-md border-muted focus-visible:ring-primary"
                    bind:value={searchQuery}
                />
            </div>

            <!-- Category tabs -->
            <div class="flex flex-wrap gap-2 justify-center">
                {#each allCategories as cat}
                    <button
                        onclick={() => activeCategory = cat}
                        class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 {activeCategory === cat
                            ? 'bg-primary text-primary-foreground shadow-md'
                            : 'bg-card border hover:bg-muted text-muted-foreground hover:text-foreground'}"
                    >
                        {categoryEmoji[cat] ?? '🍽️'} {cat}
                    </button>
                {/each}
            </div>
        </div>
    </div>

    <!-- Menu Content -->
    <div class="container mx-auto px-4 md:px-8 max-w-6xl py-10">
        {#if filteredItems.length === 0}
            <div class="flex flex-col items-center justify-center py-24 text-center text-muted-foreground">
                <UtensilsCrossed class="h-16 w-16 mb-4 opacity-20" />
                <h3 class="text-2xl font-bold mb-2">Aucun plat trouvé</h3>
                <p>Essayez un autre terme de recherche.</p>
                <Button variant="outline" class="mt-4" onclick={() => { searchQuery = ''; activeCategory = 'Tout'; }}>
                    Réinitialiser les filtres
                </Button>
            </div>
        {:else}
            <div class="space-y-14">
                {#each displayCategories as category}
                    {@const items = filteredItems.filter((i: any) => i.category === category)}
                    {#if items.length > 0}
                        <section>
                            <div class="flex items-center gap-3 mb-6">
                                <span class="text-3xl">{categoryEmoji[category] ?? '🍽️'}</span>
                                <h2 class="text-2xl md:text-3xl font-bold">{category}</h2>
                                <Badge variant="secondary" class="rounded-full text-sm">{items.length}</Badge>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {#each items as item}
                                    <div class="group bg-card border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col">
                                        {#if item.image}
                                            <div class="h-44 overflow-hidden relative">
                                                <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    loading="lazy"
                                                    class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                            </div>
                                        {/if}
                                        <div class="p-5 flex flex-col flex-grow">
                                            <div class="flex justify-between items-start gap-3 mb-2">
                                                <h3 class="font-bold text-base leading-tight group-hover:text-primary transition-colors">
                                                    {item.name}
                                                </h3>
                                                <span class="font-bold text-primary whitespace-nowrap text-base">{item.price}</span>
                                            </div>
                                            {#if item.description}
                                                <p class="text-sm text-muted-foreground leading-relaxed flex-grow">{item.description}</p>
                                            {/if}
                                        </div>
                                    </div>
                                {/each}
                            </div>
                        </section>
                    {/if}
                {/each}
            </div>
        {/if}
    </div>

    <!-- Footer CTA -->
    <div class="bg-primary text-primary-foreground py-14 mt-12 text-center">
        <h2 class="text-2xl md:text-3xl font-bold mb-3">Prêt à vous régaler ?</h2>
        <p class="text-primary-foreground/70 mb-6">Réservez votre table dès maintenant.</p>
        <div class="flex flex-wrap gap-3 justify-center">
            <Button href="/#booking" variant="secondary" size="lg" class="rounded-full font-semibold">
                Réserver une table
            </Button>
            <Button href="https://www.thefork.com/restaurant/monplaisir-cote-cour-r20353" target="_blank" rel="noopener"
                variant="outline" size="lg"
                class="rounded-full bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/10">
                Réserver sur TheFork
            </Button>
        </div>
    </div>
</div>
