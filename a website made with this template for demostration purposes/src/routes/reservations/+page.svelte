<script lang="ts">
  import { enhance } from "$app/forms";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Label } from "$lib/components/ui/label";
  import { Textarea } from "$lib/components/ui/textarea";
  import { Card } from "$lib/components/ui/card";
  import { AuroraText } from "$lib/components/magic/aurora-text";
  import { Calendar, MapPin, Clock, Users, Phone, Mail } from "lucide-svelte";

  let { data, form } = $props();
  let isSubmitting = $state(false);

  const reservationInfo = [
    {
      icon: Calendar,
      title: "Heures d'ouverture",
      description: "Lundi - Dimanche: 12h-14h & 19h-22h30",
    },
    {
      icon: Clock,
      title: "Délai recommandé",
      description: "2-3 jours à l'avance pour les week-ends",
    },
    {
      icon: Users,
      title: "Capacité",
      description: "Jusqu'à 20 personnes. Au-delà, contactez-nous directement",
    },
    {
      icon: MapPin,
      title: "Localisation",
      description: "64 Avenue des Frères Lumière, 69008 Lyon",
    },
  ];

  const contactMethods = [
    { method: "Téléphone", value: "+33 4 78 75 00 00", icon: Phone },
    { method: "Email", value: "contact@monplaisir-cote-cour.fr", icon: Mail },
  ];
</script>

<svelte:head>
  <title>Réservation - Monplaisir Côté Cour</title>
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
        <AuroraText>Réservez votre table</AuroraText>
      </h1>
      <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
        Rejoignez-nous pour une expérience culinaire inoubliable dans notre cour
        confidentielle. Nous vous accueillons 7 jours sur 7.
      </p>
    </div>

    <!-- Info Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
      {#each reservationInfo as info}
        <Card
          class="p-6 border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors"
        >
          <div class="flex items-start gap-4">
            <div class="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
              <svelte:component this={info.icon} class="h-6 w-6" />
            </div>
            <div>
              <h3 class="font-semibold mb-2">{info.title}</h3>
              <p class="text-sm text-muted-foreground">{info.description}</p>
            </div>
          </div>
        </Card>
      {/each}
    </div>

    <!-- Main Reservation Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
      <!-- Reservation Form -->
      <div class="lg:col-span-2">
        <Card class="p-8 border-0 bg-card/50 backdrop-blur-sm shadow-lg">
          {#if form?.success && form?.type === "reservation"}
            <div class="text-center space-y-4">
              <div class="text-6xl">🎉</div>
              <h2 class="text-2xl font-bold">Réservation confirmée!</h2>
              <p class="text-muted-foreground">
                Un email de confirmation a été envoyé à votre adresse. Nous vous
                accueillerons avec plaisir à la date et l'heure prévues.
              </p>
              <Button asChild class="w-full">
                <a href="/">Retour à l'accueil</a>
              </Button>
            </div>
          {:else}
            <form
              method="POST"
              action="?/submitReservation"
              use:enhance={() => {
                isSubmitting = true;
                return async ({ update }) => {
                  isSubmitting = false;
                  update();
                };
              }}
              class="space-y-6"
            >
              {#if form?.error && form?.type === "reservation"}
                <div
                  class="p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30"
                >
                  <p class="font-medium">{form.message}</p>
                </div>
              {/if}

              <!-- Name & Guests -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="space-y-2">
                  <Label for="name" class="text-base">Nom complet *</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    placeholder="Jean Dupont"
                    class="h-11"
                  />
                </div>
                <div class="space-y-2">
                  <Label for="guests" class="text-base"
                    >Nombre de personnes *</Label
                  >
                  <Input
                    id="guests"
                    name="guests"
                    type="number"
                    min="1"
                    max="20"
                    required
                    placeholder="2"
                    class="h-11"
                  />
                </div>
              </div>

              <!-- Email & Phone -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <div class="space-y-2">
                  <Label for="phone" class="text-base">Téléphone *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+33 6 XX XX XX XX"
                    class="h-11"
                  />
                </div>
              </div>

              <!-- Date & Time -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="space-y-2">
                  <Label for="date" class="text-base">Date *</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    required
                    class="h-11"
                  />
                </div>
                <div class="space-y-2">
                  <Label for="time" class="text-base">Heure *</Label>
                  <select
                    id="time"
                    name="time"
                    required
                    class="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Sélectionner une heure</option>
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

              <!-- Special Requests -->
              <div class="space-y-2">
                <Label for="notes" class="text-base">Demandes spéciales</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  placeholder="Allergies, anniversaire, chaise haute, table en terrasse, régimes spéciaux..."
                  class="resize-none"
                />
              </div>

              <!-- Submit Button -->
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                class="w-full h-12 text-base"
              >
                <Calendar class="h-5 w-5 mr-2" />
                {isSubmitting ? "Traitement..." : "Confirmer la réservation"}
              </Button>

              <p class="text-sm text-muted-foreground text-center">
                * Champs obligatoires
              </p>
            </form>
          {/if}
        </Card>
      </div>

      <!-- Contact Info -->
      <div class="space-y-6">
        <Card class="p-6 border-0 bg-card/50 backdrop-blur-sm">
          <h3 class="text-lg font-semibold mb-4">Contactez-nous directement</h3>
          <div class="space-y-4">
            {#each contactMethods as method}
              <div class="flex items-start gap-3">
                <div
                  class="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-1"
                >
                  <svelte:component this={method.icon} class="h-4 w-4" />
                </div>
                <div>
                  <p class="text-sm font-medium text-muted-foreground">
                    {method.method}
                  </p>
                  <p class="font-semibold">{method.value}</p>
                </div>
              </div>
            {/each}
          </div>
        </Card>

        <Card class="p-6 border-0 bg-primary/10 backdrop-blur-sm">
          <h3 class="font-semibold mb-3">Infos importantes</h3>
          <ul class="space-y-2 text-sm text-muted-foreground">
            <li class="flex items-start gap-2">
              <span class="text-primary font-bold mt-0.5">•</span>
              <span>Réservation conseillée 2-3 jours avant</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-primary font-bold mt-0.5">•</span>
              <span>Salle de jeux gratuite pour les enfants</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-primary font-bold mt-0.5">•</span>
              <span>Menu enfants à €7</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-primary font-bold mt-0.5">•</span>
              <span>Mardis: menu enfants gratuit (2 adultes)</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-primary font-bold mt-0.5">•</span>
              <span>Accessible PMR</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  </section>
</div>
