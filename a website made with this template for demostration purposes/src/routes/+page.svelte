<script lang="ts">
  import { enhance } from "$app/forms";
  import LiquidEther from "$lib/components/svelte-bits/LiquidEther.svelte";
  import { AuroraText } from "$lib/components/magic/aurora-text";
  import { BentoGrid, BentoCard } from "$lib/components/magic/bento-grid";
  import { Marquee } from "$lib/components/magic/marquee";
  import { TiltCard } from "$lib/components/spell/tilt-card";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Label } from "$lib/components/ui/label";
  import { Textarea } from "$lib/components/ui/textarea";
  import { Badge } from "$lib/components/ui/badge";
  import map from "$lib/assets/map.png";
  import family from "$lib/assets/en_family.png";
  import family2 from "$lib/assets/en family_2.png";

  import {
    MapPin,
    Users,
    Heart,
    UtensilsCrossed,
    Star,
    Calendar,
    ChevronDown,
  } from "lucide-svelte";
  import {
    galleryImages,
    menuItems,
    staticReviews,
    platformRatings,
    weeklySpecials,
  } from "$lib/data";

  let { data, form } = $props();
  let isSubmittingReview = $state(false);
  let isSubmittingReservation = $state(false);
  let rating = $state(5);

  const features = [
    {
      name: "Cour Confidentielle",
      description:
        "Un lieu atypique niché au fond d'une cour secrète, loin du bruit de la rue.",
      href: "#booking",
      cta: "Réserver",
      Icon: MapPin,
      class: "col-span-3 lg:col-span-1",
    },
    {
      name: "En Famille",
      description:
        "Salle de jeux, menu enfants, et 'Mardis des Gones' — les enfants sont les bienvenus !",
      href: "/menu",
      cta: "Voir le menu",
      Icon: Users,
      class: "col-span-3 lg:col-span-2",
    },
    {
      name: "Petite Maison, Grande Famille ❤️",
      description:
        "Notre philosophie depuis 1999 : chaleur humaine, générosité et une cuisine qui réunit.",
      href: "#reviews",
      cta: "Nos avis",
      Icon: Heart,
      class: "col-span-3 lg:col-span-2",
    },
    {
      name: "Cuisine Fusion",
      description:
        "Saveurs alpines, italiennes et asiatiques — une signature culinaire unique à Lyon.",
      href: "/menu",
      cta: "Explorer",
      Icon: UtensilsCrossed,
      class: "col-span-3 lg:col-span-1",
    },
  ];

  const signatureDishes = menuItems.filter((i) => i.isSignature).slice(0, 3);
</script>

<main class="w-full flex flex-col gap-24 pb-24">
  <!-- ── HERO ── -->
  <section
    class="relative w-full h-[96vh] flex items-center justify-center overflow-hidden"
  >
    <div class="absolute inset-0 z-0">
      <LiquidEther
        colors={["#c0392b", "#e67e22", "#f39c12"]}
        mouseForce={15}
        cursorSize={80}
        isViscous={true}
        viscous={20}
        iterationsViscous={16}
        iterationsPoisson={16}
        resolution={0.25}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.3}
        autoIntensity={1.5}
      />
    </div>
    <div class="absolute inset-0 bg-black/30 z-0"></div>

    <div
      class="relative z-10 flex flex-col items-center text-center gap-6 px-4 max-w-4xl pointer-events-none"
    >
      <Badge
        class="pointer-events-auto bg-white/20 text-white border-white/30 backdrop-blur-sm text-sm"
      >
        ⭐ TheFork 9.1/10 · Ouvert 7j/7
      </Badge>
      <h1
        class="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tighter text-white drop-shadow-2xl leading-none"
      >
        Monplaisir <AuroraText>Côté Cour</AuroraText>
      </h1>
      <p
        class="text-xl md:text-2xl text-white/90 font-medium italic drop-shadow-lg"
      >
        Petite Maison, Grande Famille ❤️
      </p>
      <p class="text-white/70 max-w-xl text-base leading-relaxed">
        Un bistro vivant au cœur de Monplaisir — cuisine franco-alpine-italienne
        dans une cour secrète de Lyon.
      </p>
      <div class="pointer-events-auto my-4 flex flex-wrap gap-3 justify-center">
        <Button
          href="/menu"
          size="lg"
          class="rounded-full shadow-xl font-semibold px-8"
        >
          Découvrir le menu
        </Button>
        <Button
          href="#booking"
          size="lg"
          variant="outline"
          class="rounded-full bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-md font-semibold px-8"
        >
          Réserver une table
        </Button>
      </div>
    </div>

    <a
      href="#about"
      class="absolute bottom-8 z-10 flex flex-col items-center gap-1 text-white/60 hover:text-white/90 transition-colors animate-bounce"
    >
      <span class="text-xs font-medium tracking-widest uppercase"
        >Découvrir</span
      >
      <ChevronDown class="h-5 w-5" />
    </a>
  </section>

  <!-- ── ABOUT BENTO ── -->
  <section id="about" class="container mx-auto px-4 md:px-8 max-w-6xl">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold tracking-tight mb-4">
        Découvrez la Cour
      </h2>
      <p class="text-muted-foreground max-w-2xl mx-auto">
        Bistro animé avec cour intérieure, mêlant plats régionaux alpins avec
        des touches italiennes et asiatiques.
      </p>
    </div>
    <BentoGrid class="max-w-5xl mx-auto">
      {#each features as feature, index}
        <BentoCard
          name={feature.name}
          description={feature.description}
          href={feature.href}
          cta={feature.cta}
          Icon={feature.Icon}
          class={feature.class}
        >
          {#snippet background()}
            <div class="absolute inset-0 overflow-hidden">
              {#if index === 0}
                <!-- Cour Confidentielle - Courtyard atmosphere -->
                <img
                  src={map}
                  alt="Courtyard"
                  class="absolute inset-0 w-full h-full object-cover opacity-20"
                />
              {:else if index === 1}
                <!-- En Famille - Family friendly -->
                <img
                  src={family}
                  alt="Family"
                  class="absolute inset-0 w-full h-full object-cover opacity-20"
                />
              {:else if index === 2}
                <!-- Grande Famille - Warmth and togetherness -->
                <img
                  src={family2}
                  alt="Gathering"
                  class="absolute inset-0 w-full h-full object-cover opacity-20"
                />
              {:else if index === 3}
                <!-- Cuisine Fusion - Food and cooking -->
                <img
                  src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&h=400&fit=crop"
                  alt="Cuisine"
                  class="absolute inset-0 w-full h-full object-cover opacity-20"
                />
              {/if}
              <div
                class="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent"
              ></div>
            </div>
          {/snippet}
        </BentoCard>
      {/each}
    </BentoGrid>
  </section>

  <!-- ── GALLERY MARQUEE ── -->
  <section class="w-full overflow-hidden bg-muted/30 py-12">
    <h2 class="text-3xl font-bold text-center mb-8">Festin Visuel</h2>
    <Marquee pauseOnHover class="[--duration:50s]">
      {#each galleryImages as img}
        <div
          class="mx-3 overflow-hidden rounded-2xl border shadow-sm shrink-0 w-72 h-52 md:w-96 md:h-64 relative group"
        >
          <img
            src={img}
            alt="Monplaisir Côté Cour"
            loading="lazy"
            class="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            onerror={() => {}}
          />
        </div>
      {/each}
    </Marquee>
  </section>

  <!-- ── SIGNATURE DISHES ── -->
  <section class="container mx-auto px-4 md:px-8 max-w-6xl">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold tracking-tight mb-4">
        Nos Incontournables
      </h2>
      <p class="text-muted-foreground max-w-2xl mx-auto">
        Des plats nés d'une passion pour la cuisine maison, de saison, avec des
        produits frais — la philosophie du Chef Romain Valencin.
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {#each signatureDishes as dish}
        <TiltCard class="h-full">
          <div
            class="flex flex-col h-full bg-card border rounded-2xl overflow-hidden shadow-sm"
          >
            {#if dish.image}
              <div class="h-52 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            {:else}
              <div class="h-52 bg-muted flex items-center justify-center">
                <span class="text-5xl">🍽️</span>
              </div>
            {/if}
            <div class="p-6 flex flex-col grow">
              <div class="flex justify-between items-start mb-2 gap-2">
                <h3 class="text-lg font-bold leading-tight">{dish.name}</h3>
                <span class="font-bold text-primary whitespace-nowrap"
                  >{dish.price}</span
                >
              </div>
              <p class="text-muted-foreground text-sm grow">
                {dish.description}
              </p>
            </div>
          </div>
        </TiltCard>
      {/each}
    </div>
    <div class="mt-10 text-center">
      <Button
        href="/menu"
        variant="outline"
        size="lg"
        class="rounded-full px-8"
      >
        Voir le menu complet
      </Button>
    </div>
  </section>

  <!-- ── WEEKLY SPECIALS ── -->
  <section class="w-full bg-primary text-primary-foreground py-16">
    <div class="container mx-auto px-4 md:px-8 max-w-6xl">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Spéciaux de la Semaine
        </h2>
        <p class="text-primary-foreground/70 max-w-2xl mx-auto">
          Chaque jour est une occasion de partager. Découvrez nos offres
          hebdomadaires.
        </p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {#each weeklySpecials as special}
          <div
            class="bg-primary-foreground/10 border border-primary-foreground/20 rounded-2xl p-6 backdrop-blur-sm hover:bg-primary-foreground/15 transition-all duration-300"
          >
            <div class="text-3xl mb-3">{special.emoji}</div>
            <div
              class="text-xs font-bold uppercase tracking-widest text-primary-foreground/60 mb-1"
            >
              {special.day}
            </div>
            <h3 class="font-bold text-lg mb-2">{special.title}</h3>
            <p class="text-sm text-primary-foreground/70 leading-relaxed mb-4">
              {special.description}
            </p>
            <span
              class="inline-block bg-primary-foreground text-primary text-sm font-bold px-3 py-1 rounded-full"
            >
              {special.highlight}
            </span>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- ── PLATFORM RATINGS ── -->
  <section class="container mx-auto px-4 md:px-8 max-w-6xl">
    <div class="text-center mb-10">
      <h2 class="text-2xl md:text-3xl font-bold mb-3">Reconnu Partout</h2>
      <p class="text-muted-foreground">
        Plus de 6 000 avis sur toutes les plateformes — une confiance méritée.
      </p>
    </div>
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {#each platformRatings as pr}
        <div
          class="bg-card border rounded-2xl p-5 text-center hover:shadow-md transition-shadow"
        >
          <div class="text-2xl font-extrabold text-primary mb-1">
            {pr.rating}
          </div>
          <div class="font-semibold text-sm mb-1">{pr.platform}</div>
          <div class="text-xs text-muted-foreground mb-2">{pr.reviews}</div>
          <Badge variant="secondary" class="text-xs">{pr.badge}</Badge>
        </div>
      {/each}
    </div>
  </section>

  <!-- ── REVIEWS ── -->
  <section id="reviews" class="w-full py-16 bg-muted/20">
    <div class="container mx-auto px-4 md:px-8 max-w-6xl">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Ce que disent nos hôtes
        </h2>
        <p class="text-muted-foreground max-w-2xl mx-auto">
          De vraies histoires de notre grande famille de clients — partagées
          avec amour.
        </p>
      </div>

      <!-- Static curated reviews from real platforms -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {#each staticReviews as review}
          <div
            class="bg-card border rounded-2xl p-6 flex flex-col h-full hover:shadow-md transition-shadow"
          >
            <div class="flex justify-between items-start mb-3">
              <div>
                <span class="font-bold text-sm">{review.name}</span>
                <div class="flex items-center gap-1 mt-0.5">
                  <span class="text-xs text-muted-foreground"
                    >via {review.platform}</span
                  >
                  {#if review.verified}
                    <Badge variant="outline" class="text-xs py-0 h-4"
                      >✓ Vérifié</Badge
                    >
                  {/if}
                </div>
              </div>
              <div class="flex text-yellow-500">
                {#each Array(review.rating) as _}
                  <Star class="h-3.5 w-3.5 fill-current" />
                {/each}
              </div>
            </div>
            <p
              class="text-sm text-muted-foreground italic grow leading-relaxed"
            >
              "{review.comment}"
            </p>
          </div>
        {/each}
      </div>

      <!-- DB reviews (from users) -->
      {#if data.reviews && data.reviews.length > 0}
        <div class="mb-12">
          <h3 class="text-xl font-bold mb-6 text-center">
            Avis de nos visiteurs
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {#each data.reviews as review}
              <div class="bg-card border rounded-2xl p-6 flex flex-col h-full">
                <div class="flex justify-between items-center mb-3">
                  <span class="font-bold">{review.name}</span>
                  <div class="flex text-yellow-500">
                    {#each Array(5) as _, i}
                      <Star
                        class="h-3.5 w-3.5 {i < review.rating
                          ? 'fill-current'
                          : 'text-muted-foreground/30'}"
                      />
                    {/each}
                  </div>
                </div>
                <p class="text-sm text-muted-foreground italic grow">
                  "{review.comment}"
                </p>
              </div>
            {/each}
          </div>
        </div>
      {/if}

      <!-- Leave a Review Form -->
      <div class="max-w-2xl mx-auto bg-card border rounded-3xl p-8 shadow-lg">
        <div class="text-center mb-6">
          <h3 class="text-2xl font-bold">Partagez votre expérience</h3>
          <p class="text-muted-foreground text-sm mt-2">
            Votre avis aide notre petite maison à grandir. Merci ❤️
          </p>
        </div>
        {#if form?.success && form?.type === "review"}
          <div
            class="bg-green-500/10 text-green-600 dark:text-green-400 p-4 rounded-xl font-medium mb-6 text-center"
          >
            {form.message}
          </div>
        {/if}
        {#if form?.error && form?.type === "review"}
          <div
            class="bg-destructive/10 text-destructive p-4 rounded-xl font-medium mb-6 text-center"
          >
            {form.message}
          </div>
        {/if}
        <form
          method="POST"
          action="?/submitReview"
          use:enhance={() => {
            isSubmittingReview = true;
            return async ({ update }) => {
              isSubmittingReview = false;
              update();
            };
          }}
          class="space-y-4"
        >
          <div class="space-y-1.5">
            <Label for="review-name">Votre nom</Label>
            <Input
              id="review-name"
              name="name"
              required
              placeholder="Jean Dupont"
            />
          </div>
          <div class="space-y-1.5">
            <Label>Note</Label>
            <input type="hidden" name="rating" bind:value={rating} />
            <div class="flex gap-2">
              {#each Array(5) as _, i}
                <button
                  type="button"
                  onclick={() => (rating = i + 1)}
                  aria-label="Note {i + 1} étoiles"
                  class="focus:outline-none"
                >
                  <Star
                    class="h-8 w-8 transition-colors {i < rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-muted-foreground/30'}"
                  />
                </button>
              {/each}
            </div>
          </div>
          <div class="space-y-1.5">
            <Label for="review-comment">Votre avis</Label>
            <Textarea
              id="review-comment"
              name="comment"
              rows={4}
              required
              placeholder="Partagez votre expérience chez nous..."
            />
          </div>
          <Button type="submit" class="w-full" disabled={isSubmittingReview}>
            {isSubmittingReview ? "Envoi en cours..." : "Soumettre mon avis"}
          </Button>
          <p class="text-xs text-muted-foreground text-center">
            Votre avis sera publié après validation par notre équipe.
          </p>
        </form>
      </div>
    </div>
  </section>

  <!-- ── TABLE RESERVATION ── -->
  <section id="booking" class="container mx-auto px-4 md:px-8 max-w-6xl">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold tracking-tight mb-4">
        Réservez votre table
      </h2>
      <p class="text-muted-foreground max-w-2xl mx-auto">
        Recommandé 2–3 jours à l'avance pour les week-ends. Groupes et
        événements privés, contactez-nous directement.
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      <!-- Reservation Form -->
      <div class="bg-card border rounded-3xl p-8 shadow-lg">
        {#if form?.success && form?.type === "reservation"}
          <div
            class="bg-green-500/10 text-green-600 dark:text-green-400 p-4 rounded-xl font-medium mb-6 text-center"
          >
            🎉 {form.message}
          </div>
        {:else}
          {#if form?.error && form?.type === "reservation"}
            <div
              class="bg-destructive/10 text-destructive p-4 rounded-xl font-medium mb-6 text-center"
            >
              {form.message}
            </div>
          {/if}
          <form
            method="POST"
            action="?/submitReservation"
            use:enhance={() => {
              isSubmittingReservation = true;
              return async ({ update }) => {
                isSubmittingReservation = false;
                update();
              };
            }}
            class="space-y-4"
          >
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <Label for="res-name">Nom complet *</Label>
                <Input
                  id="res-name"
                  name="name"
                  required
                  placeholder="Jean Dupont"
                />
              </div>
              <div class="space-y-1.5">
                <Label for="res-guests">Personnes *</Label>
                <Input
                  id="res-guests"
                  name="guests"
                  type="number"
                  min="1"
                  max="20"
                  required
                  placeholder="2"
                />
              </div>
            </div>
            <div class="space-y-1.5">
              <Label for="res-email">Email *</Label>
              <Input
                id="res-email"
                name="email"
                type="email"
                required
                placeholder="jean@exemple.fr"
              />
            </div>
            <div class="space-y-1.5">
              <Label for="res-phone">Téléphone *</Label>
              <Input
                id="res-phone"
                name="phone"
                type="tel"
                required
                placeholder="+33 6 XX XX XX XX"
              />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <Label for="res-date">Date *</Label>
                <Input id="res-date" name="date" type="date" required />
              </div>
              <div class="space-y-1.5">
                <Label for="res-time">Heure *</Label>
                <select
                  id="res-time"
                  name="time"
                  class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <optgroup label="Déjeuner">
                    <option value="12:00">12h00</option>
                    <option value="12:30">12h30</option>
                    <option value="13:00">13h00</option>
                    <option value="13:30">13h30</option>
                  </optgroup>
                  <optgroup label="Dîner">
                    <option value="19:00">19h00</option>
                    <option value="19:30">19h30</option>
                    <option value="20:00">20h00</option>
                    <option value="20:30">20h30</option>
                    <option value="21:00">21h00</option>
                    <option value="21:30">21h30</option>
                  </optgroup>
                </select>
              </div>
            </div>
            <div class="space-y-1.5">
              <Label for="res-notes">Demandes spéciales</Label>
              <Textarea
                id="res-notes"
                name="notes"
                rows={3}
                placeholder="Allergies, anniversaire, chaise haute, table en terrasse..."
              />
            </div>
            <Button
              type="submit"
              class="w-full"
              size="lg"
              disabled={isSubmittingReservation}
            >
              <Calendar class="h-4 w-4 mr-2" />
              {isSubmittingReservation
                ? "Envoi..."
                : "Confirmer la réservation"}
            </Button>
          </form>
        {/if}
        <div
          class="mt-4 pt-4 border-t text-sm text-muted-foreground text-center space-y-1"
        >
          <p>
            📞 <a href="tel:+33478750000" class="hover:text-foreground"
              >+33 4 78 75 00 00</a
            > (8h45–11h)
          </p>
          <p>
            Ou réservez directement sur <a
              href="https://www.thefork.com/restaurant/monplaisir-cote-cour-r20353"
              target="_blank"
              rel="noopener"
              class="text-primary hover:underline">TheFork</a
            >
          </p>
        </div>
      </div>

      <!-- Map + Info -->
      <div class="space-y-6">
        <div class="bg-card border rounded-3xl overflow-hidden shadow-lg">
          <iframe
            title="Localisation Monplaisir Côté Cour"
            src="https://www.openstreetmap.org/export/embed.html?bbox=4.860%2C45.741%2C4.872%2C45.749&layer=mapnik&marker=45.7452778%2C4.8652778"
            class="w-full h-64 md:h-72 border-0"
            loading="lazy"
            allowfullscreen
          ></iframe>
          <div class="p-5 space-y-3">
            <div class="flex items-start gap-3">
              <MapPin class="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p class="font-semibold">64 Avenue des Frères Lumière</p>
                <p class="text-sm text-muted-foreground">69008 Lyon, France</p>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3 text-sm">
              <div class="bg-muted/50 rounded-xl p-3">
                <p class="font-medium mb-1">🚇 Métro</p>
                <p class="text-muted-foreground text-xs">
                  Sans Souci (Ligne D) · 10–15 min à pied
                </p>
              </div>
              <div class="bg-muted/50 rounded-xl p-3">
                <p class="font-medium mb-1">🚲 Vélo'v</p>
                <p class="text-muted-foreground text-xs">
                  Station Rue Villon · 110m
                </p>
              </div>
              <div class="bg-muted/50 rounded-xl p-3">
                <p class="font-medium mb-1">🅿️ Parking</p>
                <p class="text-muted-foreground text-xs">
                  Carrefour à proximité
                </p>
              </div>
              <div class="bg-muted/50 rounded-xl p-3">
                <p class="font-medium mb-1">⏰ Horaires</p>
                <p class="text-muted-foreground text-xs">
                  12h–14h · 19h–22h30 · 7j/7
                </p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Monplaisir+C%C3%B4t%C3%A9+Cour+Lyon"
              target="_blank"
              rel="noopener"
              class="block text-center text-sm text-primary hover:underline pt-1"
            >
              Ouvrir dans Google Maps →
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Google Map Street View Section - Full Width -->
    <div class="bg-card border rounded-3xl overflow-hidden shadow-lg mt-10">
      <h3 class="text-lg font-semibold px-5 pt-5">Vue sur la Rue</h3>
      <iframe
        title="Google Street View - Monplaisir Côté Cour"
        src="https://www.google.com/maps/embed?pb=!4v1735890000000!6m8!1m7!1sCAoSLEFGMVFpcE9fRTdwV0ZrclJXdlhqUlJDdHBzakJKNUdYbWF1dGZiSjZKdUdLAhoBMQ!2m2!1d45.7453!2d4.8653!3f45!4f0!5f0.7820865974627469"
        class="w-full h-96 border-0"
        loading="lazy"
        allowfullscreen
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
      <div class="p-5 bg-muted/50 text-sm text-muted-foreground">
        <p>
          🚪 Découvrez la cour secrète cachée au fond de la rue. C'est ici que
          débute l'aventure Monplaisir — un havre de paix au cœur de Monplaisir.
        </p>
      </div>
    </div>
  </section>
</main>
