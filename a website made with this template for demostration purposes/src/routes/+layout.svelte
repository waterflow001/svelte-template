<script lang="ts">
  import "./layout.css";
  import favicon from "$lib/assets/favicon.svg";
  import { Button } from "$lib/components/ui/button";
  import { ModeWatcher } from "mode-watcher";
  import { page } from "$app/stores";
  import { Utensils } from "@lucide/svelte";
  import AnimatedThemeToggler from "$lib/components/magic/animated-theme-toggler/animated-theme-toggler.svelte";

  let { children } = $props();

  let mobileMenuOpen = $state(false);

  // Environment variables for site configuration
  const SITE_URL =
    import.meta.env.PUBLIC_SITE_URL || "https://monplaisir-cote-cour.fr";
  const SITE_NAME = import.meta.env.PUBLIC_SITE_NAME || "Monplaisir Côté Cour";
  const ADMIN_EMAIL =
    import.meta.env.PUBLIC_ADMIN_EMAIL || "contact@monplaisir-cote-cour.fr";

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/menu", label: "Menu" },
    { href: "/reservations", label: "Réservation" },
    { href: "/reviews", label: "Avis" },
    { href: "/contact", label: "Contact" },
  ];

  function closeMobileMenu() {
    mobileMenuOpen = false;
  }

  function isActive(href: string) {
    if (href === "/") return $page.url.pathname === "/";
    return (
      $page.url.pathname.startsWith(href.split("#")[0]) &&
      href.split("#")[0] !== "/"
    );
  }
</script>

<ModeWatcher defaultMode="dark" />

<svelte:head>
  <!-- Favicon & Basics -->
  <link rel="icon" href={favicon} />
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#c0392b" />

  <!-- Primary Meta Tags -->
  <title>Monplaisir Côté Cour — Restaurant Familial Lyon 8ème</title>
  <meta
    name="description"
    content="Restaurant familial au cœur de Monplaisir, Lyon. Cuisine fusion franco-italienne-asiatique dans une cour confidentielle. Ouvert 7j/7. Réservations en ligne."
  />
  <meta
    name="keywords"
    content="restaurant Lyon, cuisine fusion, restaurant familial, Monplaisir, bistro Lyon 8"
  />
  <meta name="author" content="Monplaisir Côté Cour" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={SITE_URL} />

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{SITE_URL}{$page.url.pathname}" />
  <meta
    property="og:title"
    content="Monplaisir Côté Cour — Bistro Familial Lyon"
  />
  <meta
    property="og:description"
    content="Restaurant fusion au cœur de Monplaisir. Cuisine franco-italienne-asiatique, cour confidentielle, menu enfants. Ouvert 7j/7."
  />
  <meta property="og:image" content="{SITE_URL}/og-image.jpg" />
  <meta property="og:locale" content="fr_FR" />

  <!-- Twitter / X -->
  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content={SITE_URL} />
  <meta
    property="twitter:title"
    content="Monplaisir Côté Cour — Bistro Familial Lyon"
  />
  <meta
    property="twitter:description"
    content="Restaurant familial fusion à Lyon. Cour confidentielle, menu enfants, réservations en ligne."
  />
  <meta property="twitter:image" content="{SITE_URL}/og-image.jpg" />

  <!-- Schema.org JSON-LD for Restaurant -->
  <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Restaurant",
      "name": "{SITE_NAME}",
      "image": "{SITE_URL}/restaurant-image.jpg",
      "description": "Restaurant familial fusion franco-italienne-asiatique à Lyon",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "64 Avenue des Frères Lumière",
        "addressLocality": "Lyon",
        "postalCode": "69008",
        "addressCountry": "FR"
      },
      "telephone": "+33478750000",
      "email": "{ADMIN_EMAIL}",
      "url": "{SITE_URL}",
      "sameAs": [
        "https://www.instagram.com/monplaisircotecour/",
        "https://www.facebook.com/monplaisircotecour"
      ],
      "priceRange": "€€",
      "servesCuisine": "French, Italian, Asian Fusion",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "12:00",
          "closes": "14:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "19:00",
          "closes": "22:30"
        }
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.6",
        "ratingCount": "6000",
        "bestRating": "5",
        "worstRating": "1"
      }
    }
  </script>
</svelte:head>

<!-- Overlay for mobile menu -->
{#if mobileMenuOpen}
  <div
    class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
    role="button"
    tabindex="0"
    onclick={closeMobileMenu}
    onkeydown={(e) => {
      if (e.key === "Escape" || e.key === "Enter") closeMobileMenu();
    }}
    aria-label="Close menu"
  ></div>
{/if}

<!-- Mobile menu drawer -->
<div
  class="fixed top-0 right-0 z-50 h-full w-72 bg-background/95 backdrop-blur-xl border-l shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden {mobileMenuOpen
    ? 'translate-x-0'
    : 'translate-x-full'}"
>
  <div class="flex flex-col h-full">
    <div class="flex items-center justify-between p-6 border-b">
      <a href="/" onclick={closeMobileMenu} class="flex items-center gap-2">
        <Utensils class="h-5 w-5" />
        <span class="font-bold text-base tracking-tight"
          >Monplaisir Côté Cour</span
        >
      </a>
      <button
        onclick={closeMobileMenu}
        class="p-2 rounded-lg hover:bg-muted transition-colors"
        aria-label="Fermer le menu"
      >
        <svg
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
    <nav class="flex-1 p-6">
      <ul class="space-y-1">
        {#each navLinks as link}
          <li>
            <a
              href={link.href}
              onclick={closeMobileMenu}
              class="flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 {isActive(
                link.href,
              )
                ? 'bg-primary text-primary-foreground'
                : 'hover:bg-muted text-foreground'}"
            >
              {link.label}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
    <div class="p-6 border-t space-y-3">
      <Button
        href="/reservations"
        onclick={closeMobileMenu}
        class="w-full rounded-full"
        size="default"
      >
        Réserver une table
      </Button>
      <p class="text-xs text-center text-muted-foreground">
        📞 +33 4 78 75 00 00
      </p>
    </div>
  </div>
</div>

<div class="flex min-h-screen flex-col font-sans">
  <header
    class="sticky top-0 z-30 w-full border-b border-border/60 bg-background/90 backdrop-blur-xl supports-backdrop-filter:bg-background/70"
  >
    <div
      class="container flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto"
    >
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2.5 shrink-0">
        <Utensils />
        <span
          class="font-bold tracking-tight text-sm md:text-base hidden sm:block"
        >
          Monplaisir Côté Cour
        </span>
        <span class="font-bold tracking-tight text-sm sm:hidden">MCC</span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-1">
        {#each navLinks as link}
          <a
            href={link.href}
            class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 {isActive(
              link.href,
            )
              ? 'text-primary bg-primary/10'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'}"
          >
            {link.label}
          </a>
        {/each}
      </nav>

      <!-- Right side actions -->
      <div class="flex items-center gap-2">
        <Button
          href="/reservations"
          variant="default"
          size="sm"
          class="hidden sm:flex rounded-full px-5 font-semibold shadow-sm text-sm"
        >
          Réserver
        </Button>

        <!-- Hamburger button (mobile only) -->
        <button
          onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
          class="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Ouvrir le menu"
          aria-expanded={mobileMenuOpen}
        >
          <svg
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {#if mobileMenuOpen}
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            {:else}
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            {/if}
          </svg>
        </button>
      </div>
    </div>
  </header>

  <main class="flex-1 w-full">
    {@render children()}
  </main>

  <footer class="border-t bg-muted/20">
    <div class="container max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        <!-- Brand -->
        <div class="sm:col-span-2 lg:col-span-1">
          <a href="/" class="flex items-center gap-2.5 mb-4">
            <Utensils class="h-8 w-8" />
            <span class="font-bold tracking-tight">Monplaisir Côté Cour</span>
          </a>
          <p class="text-sm text-muted-foreground leading-relaxed italic mb-4">
            "Petite Maison, Grande Famille ❤️"
          </p>
          <p class="text-xs text-muted-foreground">
            Un bistro vivant, une cour confidentielle, et une cuisine qui
            rassemble.
          </p>
        </div>

        <!-- Navigate -->
        <div>
          <h3 class="font-semibold text-sm mb-4">Navigation</h3>
          <ul class="space-y-2.5 text-sm text-muted-foreground">
            {#each navLinks as link}
              <li>
                <a
                  href={link.href}
                  class="hover:text-foreground transition-colors"
                  >{link.label}</a
                >
              </li>
            {/each}
          </ul>
        </div>

        <!-- Horaires -->
        <div>
          <h3 class="font-semibold text-sm mb-4">Horaires</h3>
          <ul class="space-y-1.5 text-sm text-muted-foreground">
            <li>Ouvert 7j/7 · 365j/an</li>
            <li>Déjeuner : 12h – 14h</li>
            <li>Dîner : 19h – 22h30</li>
          </ul>
          <div class="mt-4 space-y-1.5 text-sm">
            <p class="text-muted-foreground">
              📞 <a href="tel:+33478750000" class="hover:text-foreground"
                >+33 4 78 75 00 00</a
              >
            </p>
            <p class="text-muted-foreground">📍 64 Av. des Frères Lumière</p>
            <p class="text-muted-foreground pl-4">69008 Lyon</p>
          </div>
        </div>

        <!-- Social & Bookings -->
        <div>
          <h3 class="font-semibold text-sm mb-4">Réservations</h3>
          <div class="space-y-2 text-sm text-muted-foreground">
            <a
              href="https://www.thefork.com/restaurant/monplaisir-cote-cour-r20353"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              🍴 TheFork (Réserver en ligne)
            </a>
            <a
              href="https://www.privateaser.com/lieu/44783-monplaisir-cote-cour"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              🎉 Événements privés
            </a>
          </div>
          <h3 class="font-semibold text-sm mb-3 mt-6">Suivez-nous</h3>
          <div class="flex gap-3">
            <a
              href="https://www.instagram.com/monplaisircotecour/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              class="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-muted-foreground hover:text-foreground"
            >
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"
                ><path
                  d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                /></svg
              >
            </a>
            <a
              href="https://www.facebook.com/371370759650488"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
              class="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-muted-foreground hover:text-foreground"
            >
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"
                ><path
                  d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                /></svg
              >
            </a>
          </div>
          <h3 class="font-semibold text-sm mb-3 mt-6">Theme</h3>
          <div class="flex gap-3">
            <AnimatedThemeToggler />
          </div>
        </div>
      </div>

      <div
        class="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground"
      >
        <p>
          © 2026 Monplaisir Côté Cour (L'ILOT CORSAIRE SAS) · 64 Av. des Frères
          Lumière, 69008 Lyon
        </p>
        <div class="flex gap-4">
          <span class="flex items-center gap-1">⭐ TheFork 9.1/10</span>
          <span class="flex items-center gap-1">⭐ Google 4.6/5</span>
          <span class="flex items-center gap-1">⭐ Trip.com 4.8/5</span>
        </div>
      </div>
    </div>
  </footer>
</div>
