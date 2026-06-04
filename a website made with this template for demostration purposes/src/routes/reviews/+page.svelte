<script lang="ts">
  import { enhance } from "$app/forms";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Label } from "$lib/components/ui/label";
  import { Textarea } from "$lib/components/ui/textarea";
  import { Card } from "$lib/components/ui/card";
  import { Marquee } from "$lib/components/magic/marquee";
  import { AuroraText } from "$lib/components/magic/aurora-text";
  import { Star, Heart } from "lucide-svelte";

  let { data, form } = $props();
  let isSubmitting = $state(false);
  let selectedRating = $state(5);

  // Ensure reviews is always an array - reactive reference
  let reviews = $derived(data?.reviews || []);

  // Split reviews into two groups for marquee
  let firstHalf = $derived(reviews.slice(0, Math.ceil(reviews.length / 2)));
  let secondHalf = $derived(reviews.slice(Math.ceil(reviews.length / 2)));
</script>

<svelte:head>
  <title>Avis Clients - Monplaisir Côté Cour</title>
</svelte:head>

<div
  class="min-h-screen bg-linear-to-b from-background via-muted/30 to-background"
>
  <!-- Hero Section -->
  <section class="container mx-auto px-4 md:px-8 py-12 md:py-20 max-w-6xl">
    <div class="text-center mb-16">
      <h1
        class="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
      >
        <AuroraText>Ce que disent nos hôtes</AuroraText>
      </h1>
      <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
        De vraies histoires de notre grande famille de clients — partagées avec
        amour et gratitude.
      </p>
      <div class="mt-6 flex items-center justify-center gap-2">
        <div class="flex text-yellow-500">
          {#each Array(5) as _}
            <Star class="h-5 w-5 fill-current" />
          {/each}
        </div>
        <span class="text-lg font-semibold">4.6/5 sur 6000+ avis</span>
      </div>
    </div>
  </section>

  <!-- Reviews Marquee Section -->
  {#if reviews.length > 0}
    <section
      class="w-full py-12 bg-linear-to-r from-primary/5 via-transparent to-primary/5"
    >
      <div class="space-y-6">
        <!-- First Marquee - Right Direction -->
        <Marquee pauseOnHover class="[--duration:60s]">
          {#each firstHalf as review}
            <div
              class="mx-3 flex-shrink-0 w-80 bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div class="flex items-start justify-between mb-3">
                <div>
                  <h4 class="font-bold text-sm">{review.name}</h4>
                  <div class="flex text-yellow-500 mt-1">
                    {#each Array(review.rating) as _}
                      <Star class="h-3.5 w-3.5 fill-current" />
                    {/each}
                    {#each Array(5 - review.rating) as _}
                      <Star class="h-3.5 w-3.5 text-muted-foreground/30" />
                    {/each}
                  </div>
                </div>
                <Heart class="h-4 w-4 text-primary/60" />
              </div>
              <p class="text-sm text-muted-foreground italic line-clamp-3">
                "{review.comment}"
              </p>
            </div>
          {/each}
        </Marquee>

        <!-- Second Marquee - Left Direction -->
        <Marquee pauseOnHover reverse class="[--duration:60s]">
          {#each secondHalf as review}
            <div
              class="mx-3 flex-shrink-0 w-80 bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div class="flex items-start justify-between mb-3">
                <div>
                  <h4 class="font-bold text-sm">{review.name}</h4>
                  <div class="flex text-yellow-500 mt-1">
                    {#each Array(review.rating) as _}
                      <Star class="h-3.5 w-3.5 fill-current" />
                    {/each}
                    {#each Array(5 - review.rating) as _}
                      <Star class="h-3.5 w-3.5 text-muted-foreground/30" />
                    {/each}
                  </div>
                </div>
                <Heart class="h-4 w-4 text-primary/60" />
              </div>
              <p class="text-sm text-muted-foreground italic line-clamp-3">
                "{review.comment}"
              </p>
            </div>
          {/each}
        </Marquee>
      </div>
    </section>
  {/if}

  <!-- Submit Review Section -->
  <section class="container mx-auto px-4 md:px-8 py-16 max-w-4xl">
    <div
      class="bg-linear-to-br from-card via-card to-muted/10 border rounded-3xl p-8 md:p-12 shadow-lg"
    >
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-bold mb-3">
          Partagez votre expérience
        </h2>
        <p class="text-muted-foreground">
          Votre avis aide notre petite maison à grandir. Merci ❤️
        </p>
      </div>

      {#if form?.success && form?.type === "review"}
        <div class="text-center space-y-4 mb-8">
          <div class="text-5xl">💫</div>
          <h3 class="text-xl font-bold">Merci pour votre avis!</h3>
          <p class="text-muted-foreground">
            Il sera publié après modération par notre équipe
          </p>
          <Button variant="outline" asChild>
            <a href="/reviews">Voir les autres avis</a>
          </Button>
        </div>
      {:else}
        <form
          method="POST"
          action="?/submitReview"
          use:enhance={() => {
            isSubmitting = true;
            return async ({ update }) => {
              isSubmitting = false;
              update();
            };
          }}
          class="space-y-6"
        >
          {#if form?.error && form?.type === "review"}
            <div
              class="p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30"
            >
              <p class="font-medium">{form.message}</p>
            </div>
          {/if}

          <!-- Name & Email -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <Label for="name" class="text-base">Votre nom *</Label>
              <Input
                id="name"
                name="name"
                required
                placeholder="Jean Dupont"
                class="h-11"
              />
            </div>
            <div class="space-y-2">
              <Label for="email" class="text-base">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="jean@exemple.fr"
                class="h-11"
              />
            </div>
          </div>

          <!-- Rating -->
          <div class="space-y-3">
            <Label class="text-base">Votre note *</Label>
            <div class="flex items-center gap-2">
              {#each Array(5) as _, i}
                <label class="flex items-center cursor-pointer gap-2">
                  <input
                    type="radio"
                    name="rating"
                    value={i + 1}
                    bind:group={selectedRating}
                    class="sr-only"
                  />
                  <Star
                    class="h-8 w-8 transition-all {selectedRating >= i + 1
                      ? 'fill-yellow-500 text-yellow-500 scale-110'
                      : 'text-muted-foreground/30 hover:text-muted-foreground/50'}"
                  />
                </label>
              {/each}
            </div>
          </div>

          <!-- Comment -->
          <div class="space-y-2">
            <Label for="comment" class="text-base">Votre avis *</Label>
            <Textarea
              id="comment"
              name="comment"
              required
              rows={5}
              placeholder="Partagez votre expérience... (minimum 10 caractères)"
              class="resize-none text-base"
            />
          </div>

          <!-- Submit Button -->
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            class="w-full h-12 text-base"
          >
            <Heart class="h-5 w-5 mr-2" />
            {isSubmitting ? "Envoi en cours..." : "Publier mon avis"}
          </Button>

          <p class="text-sm text-muted-foreground text-center">
            * Champs obligatoires — Les avis sont modérés avant publication
          </p>
        </form>
      {/if}
    </div>
  </section>

  <!-- Platforms Section -->
  <section class="container mx-auto px-4 md:px-8 py-16 max-w-6xl">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold mb-4">
        Nos notes sur les grandes plateformes
      </h2>
      <p class="text-muted-foreground">
        Retrouvez-nous également sur ces sites
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each [{ name: "TheFork", rating: "9.1", out: "10", reviews: "4,491 avis" }, { name: "Trip.com", rating: "4.8", out: "5", reviews: "376 avis" }, { name: "Google Maps", rating: "4.6", out: "5", reviews: "64+ avis" }, { name: "TripAdvisor", rating: "3.9", out: "5", reviews: "811 avis" }] as platform}
        <Card
          class="p-6 text-center border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors"
        >
          <h3 class="font-bold text-lg mb-3">{platform.name}</h3>
          <div class="text-4xl font-bold text-primary mb-1">
            {platform.rating}
          </div>
          <div class="text-sm text-muted-foreground mb-3">
            /{platform.out}
          </div>
          <div class="text-xs font-medium text-muted-foreground">
            {platform.reviews}
          </div>
        </Card>
      {/each}
    </div>
  </section>
</div>
