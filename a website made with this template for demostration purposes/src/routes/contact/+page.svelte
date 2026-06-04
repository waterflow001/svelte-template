<script lang="ts">
    import { enhance } from '$app/forms';
    import { Button } from '$lib/components/ui/button';
    import { Input } from '$lib/components/ui/input';
    import { Label } from '$lib/components/ui/label';
    import { Textarea } from '$lib/components/ui/textarea';
    import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-svelte';

    let { form } = $props();
    let isSubmitting = $state(false);
</script>

<svelte:head>
    <title>Contact — Monplaisir Côté Cour</title>
    <meta name="description" content="Contactez Monplaisir Côté Cour à Lyon. Téléphone, email, horaires et formulaire de contact." />
</svelte:head>

<div class="container mx-auto px-4 md:px-8 max-w-6xl py-16 md:py-24">
    <div class="text-center mb-16">
        <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Contactez-nous</h1>
        <p class="text-muted-foreground text-lg max-w-2xl mx-auto">
            Une question, un événement privé, un renseignement ? Notre équipe vous répond avec plaisir.
        </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Contact Info -->
        <div class="space-y-8">
            <div class="space-y-5">
                <div class="flex items-start gap-4 p-5 bg-card border rounded-2xl">
                    <div class="p-2.5 bg-primary/10 rounded-xl shrink-0">
                        <MapPin class="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h3 class="font-semibold mb-1">Adresse</h3>
                        <p class="text-muted-foreground">64 Avenue des Frères Lumière</p>
                        <p class="text-muted-foreground">69008 Lyon, France</p>
                        <a href="https://maps.google.com/?q=Monplaisir+C%C3%B4t%C3%A9+Cour+Lyon"
                            target="_blank" rel="noopener"
                            class="text-primary text-sm hover:underline flex items-center gap-1 mt-2">
                            Voir sur Google Maps <ExternalLink class="h-3 w-3" />
                        </a>
                    </div>
                </div>

                <div class="flex items-start gap-4 p-5 bg-card border rounded-2xl">
                    <div class="p-2.5 bg-primary/10 rounded-xl shrink-0">
                        <Phone class="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h3 class="font-semibold mb-1">Téléphone</h3>
                        <a href="tel:+33478750000" class="text-muted-foreground hover:text-foreground transition-colors">
                            +33 4 78 75 00 00
                        </a>
                        <p class="text-sm text-muted-foreground mt-1">Réservations : 8h45 – 11h00</p>
                        <div class="mt-1">
                            <a href="tel:+33650425107" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                Mobile (commercial) : +33 6 50 42 51 07
                            </a>
                        </div>
                    </div>
                </div>

                <div class="flex items-start gap-4 p-5 bg-card border rounded-2xl">
                    <div class="p-2.5 bg-primary/10 rounded-xl shrink-0">
                        <Clock class="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h3 class="font-semibold mb-2">Horaires d'ouverture</h3>
                        <div class="space-y-1 text-muted-foreground text-sm">
                            <div class="flex justify-between gap-8">
                                <span class="font-medium text-foreground">Ouvert 7j/7 · 365j/an</span>
                            </div>
                            <div class="flex justify-between">
                                <span>Déjeuner</span>
                                <span class="font-medium text-foreground">12h00 – 14h00</span>
                            </div>
                            <div class="flex justify-between">
                                <span>Dîner</span>
                                <span class="font-medium text-foreground">19h00 – 22h30</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex items-start gap-4 p-5 bg-card border rounded-2xl">
                    <div class="p-2.5 bg-primary/10 rounded-xl shrink-0">
                        <Mail class="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h3 class="font-semibold mb-2">Réseaux sociaux</h3>
                        <div class="space-y-2">
                            <a href="https://www.instagram.com/monplaisircotecour/" target="_blank" rel="noopener"
                                class="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                                @monplaisircotecour
                            </a>
                            <a href="https://www.facebook.com/371370759650488" target="_blank" rel="noopener"
                                class="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                                Monplaisir Côté Cour
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Map -->
            <div class="rounded-2xl overflow-hidden border shadow-sm">
                <iframe
                    title="Monplaisir Côté Cour sur la carte"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=4.860%2C45.741%2C4.872%2C45.749&layer=mapnik&marker=45.7452778%2C4.8652778"
                    class="w-full h-64 border-0"
                    loading="lazy"
                    allowfullscreen
                ></iframe>
            </div>
        </div>

        <!-- Contact Form -->
        <div class="bg-card border rounded-3xl p-8 shadow-lg">
            <h2 class="text-2xl font-bold mb-2">Envoyez-nous un message</h2>
            <p class="text-muted-foreground text-sm mb-6">Pour des événements privés, groupes de 10+, ou toute question particulière.</p>

            {#if form?.success}
                <div class="bg-green-500/10 text-green-600 dark:text-green-400 p-5 rounded-2xl text-center">
                    <p class="text-2xl mb-2">✅</p>
                    <p class="font-semibold">{form.message}</p>
                    <p class="text-sm mt-2 opacity-80">Nous vous répondrons dans les meilleurs délais.</p>
                </div>
            {:else}
                {#if form?.error}
                    <div class="bg-destructive/10 text-destructive p-4 rounded-xl mb-4">{form.message}</div>
                {/if}
                <form method="POST" action="?/sendMessage"
                    use:enhance={() => { isSubmitting = true; return async ({ update }) => { isSubmitting = false; update(); }; }}
                    class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <Label for="contact-name">Nom *</Label>
                            <Input id="contact-name" name="name" required placeholder="Votre nom" />
                        </div>
                        <div class="space-y-1.5">
                            <Label for="contact-email">Email *</Label>
                            <Input id="contact-email" name="email" type="email" required placeholder="vous@exemple.fr" />
                        </div>
                    </div>
                    <div class="space-y-1.5">
                        <Label for="contact-phone">Téléphone</Label>
                        <Input id="contact-phone" name="phone" type="tel" placeholder="+33 6 XX XX XX XX" />
                    </div>
                    <div class="space-y-1.5">
                        <Label for="contact-subject">Objet *</Label>
                        <select id="contact-subject" name="subject"
                            class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                            <option value="reservation">Réservation de groupe (10+)</option>
                            <option value="event">Événement privé / Séminaire</option>
                            <option value="catering">Traiteur / Catering</option>
                            <option value="info">Renseignement général</option>
                            <option value="other">Autre</option>
                        </select>
                    </div>
                    <div class="space-y-1.5">
                        <Label for="contact-message">Message *</Label>
                        <Textarea id="contact-message" name="message" rows={5} required
                            placeholder="Décrivez votre demande : date souhaitée, nombre de personnes, type d'événement..." />
                    </div>
                    <Button type="submit" class="w-full" size="lg" disabled={isSubmitting}>
                        {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                    </Button>
                </form>
            {/if}
        </div>
    </div>
</div>
