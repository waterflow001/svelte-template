<script lang="ts">
  import { enhance } from "$app/forms";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Label } from "$lib/components/ui/label";
  import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "$lib/components/ui/card";
  import { Switch } from "$lib/components/ui/switch";
  import { AlertCircle, Check, Loader2 } from "lucide-svelte";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
  let loading = $state(false);
  let message = $state("");
  let messageType: "success" | "error" = $state("success");

  function handleSubmit() {
    loading = true;
    message = "";
  }
</script>

<div class="max-w-4xl mx-auto space-y-6">
  <!-- Header -->
  <div>
    <h1 class="text-3xl font-bold tracking-tight">Restaurant Settings</h1>
    <p class="text-muted-foreground mt-2">
      Configure automation, email, and system behavior
    </p>
  </div>

  <!-- Message Alert -->
  {#if message}
    <div
      class="rounded-lg border {messageType === 'success'
        ? 'border-green-200 bg-green-50'
        : 'border-red-200 bg-red-50'} p-4 flex gap-3"
    >
      {#if messageType === "success"}
        <Check class="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
        <div class="text-sm text-green-800">{message}</div>
      {:else}
        <AlertCircle class="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
        <div class="text-sm text-red-800">{message}</div>
      {/if}
    </div>
  {/if}

  <form
    method="POST"
    action="?/updateSettings"
    use:enhance={() => {
      return async ({ result, update }) => {
        loading = false;
        if (result.type === "success") {
          messageType = "success";
          message = "Settings saved successfully!";
        } else if (result.type === "error") {
          messageType = "error";
          message = "Failed to save settings. Please try again.";
        }
        update();
        setTimeout(() => (message = ""), 4000);
      };
    }}
    onsubmit={handleSubmit}
    class="space-y-6"
  >
    <!-- Automation Settings Card -->
    <Card>
      <CardHeader>
        <CardTitle>Automation Settings</CardTitle>
        <CardDescription>
          Configure automated email notifications and reservation management
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-6">
        <!-- Enable Automation -->
        <div class="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label class="text-base font-medium">Enable Automation</Label>
            <p class="text-sm text-muted-foreground mt-1">
              Turn on automated email notifications and no-show processing
            </p>
          </div>
          <Switch
            name="enableAutomation"
            checked={data.settings.ENABLE_AUTOMATION === "true"}
          />
        </div>

        <!-- Auto-cancel no-shows -->
        <div class="space-y-3">
          <Label for="autoCancelHours" class="text-base font-medium"
            >Auto-cancel no-shows after (hours)</Label
          >
          <Input
            id="autoCancelHours"
            type="number"
            name="autoCancelHours"
            value={data.settings.AUTO_CANCEL_NO_SHOW_HOURS}
            min="1"
            max="720"
            placeholder="24"
            class="max-w-xs"
          />
          <p class="text-sm text-muted-foreground">
            Automatically cancel a reservation if the customer doesn't show up
            after this many hours. Customer will receive a notification email.
          </p>
        </div>

        <!-- Send reminder emails -->
        <div class="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label class="text-base font-medium">Send Reminder Emails</Label>
            <p class="text-sm text-muted-foreground mt-1">
              Send confirmation reminders before reservations
            </p>
          </div>
          <Switch
            name="sendReminderEmails"
            checked={data.settings.REMINDER_EMAIL_HOURS !== "0"}
          />
        </div>

        <!-- Reminder email hours -->
        <div class="space-y-3">
          <Label for="reminderHours" class="text-base font-medium"
            >Send reminder email (hours before)</Label
          >
          <Input
            id="reminderHours"
            type="number"
            name="reminderHours"
            value={data.settings.REMINDER_EMAIL_HOURS}
            min="1"
            max="168"
            placeholder="24"
            class="max-w-xs"
          />
          <p class="text-sm text-muted-foreground">
            Send a friendly reminder email N hours before the reservation time
            (max 7 days / 168 hours)
          </p>
        </div>

        <!-- Auto-approve reviews -->
        <div class="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label class="text-base font-medium">Auto-approve Reviews</Label>
            <p class="text-sm text-muted-foreground mt-1">
              Automatically approve customer reviews without manual moderation
            </p>
          </div>
          <Switch
            name="autoApproveReviews"
            checked={data.settings.AUTO_APPROVE_REVIEWS === "true"}
          />
        </div>
      </CardContent>
    </Card>

    <!-- Email Configuration Info Card -->
    <Card
      class="border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800"
    >
      <CardHeader>
        <CardTitle class="text-blue-900 dark:text-blue-100"
          >Email Configuration</CardTitle
        >
        <CardDescription class="text-blue-700 dark:text-blue-300">
          Email settings are managed via environment variables
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div class="space-y-3">
          <p class="text-sm text-blue-800 dark:text-blue-200">
            Configure these settings in your <code
              class="px-2 py-1 rounded bg-blue-100 dark:bg-blue-900 font-mono text-xs"
              >.env</code
            > file:
          </p>
          <ul class="text-sm text-blue-800 dark:text-blue-200 space-y-2 ml-4">
            <li>
              • <strong>SMTP_HOST</strong> - Email server host (e.g. smtp.gmail.com)
            </li>
            <li>
              • <strong>SMTP_PORT</strong> - Server port (usually 587 for TLS)
            </li>
            <li>• <strong>SMTP_USER</strong> - Your email address</li>
            <li>
              • <strong>SMTP_PASSWORD</strong> - Your app-specific password
            </li>
            <li>
              • <strong>SMTP_FROM_EMAIL</strong> - Sender email address
            </li>
            <li>
              • <strong>SMTP_FROM_NAME</strong> - Sender display name
            </li>
          </ul>
          <p class="text-xs text-blue-600 dark:text-blue-400 mt-4">
            See .env.example in your project root for a complete configuration
            template and detailed instructions for popular email providers
          </p>
        </div>
      </CardContent>
    </Card>

    <!-- Cron Job Configuration Card -->
    <Card>
      <CardHeader>
        <CardTitle>Automation Endpoints & Cron Setup</CardTitle>
        <CardDescription>
          Configure scheduled cron jobs for no-show processing and reminder
          emails
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-6">
        <div>
          <Label class="text-base font-medium">API Endpoint</Label>
          <code
            class="block mt-2 p-3 rounded bg-muted text-sm font-mono break-all"
          >
            POST {import.meta.env.PUBLIC_SITE_URL ||
              "https://yourdomain.com"}/api/cron/no-shows
          </code>
        </div>

        <div>
          <Label class="text-base font-medium">Authentication</Label>
          <code class="block mt-2 p-3 rounded bg-muted text-sm font-mono">
            X-Cron-Secret: [your CRON_SECRET from .env]
          </code>
          <p class="text-xs text-muted-foreground mt-2">
            Set this header on all cron requests. Required in production.
          </p>
        </div>

        <div>
          <Label class="text-base font-medium">Query Parameters</Label>
          <code
            class="block mt-2 p-3 rounded bg-muted text-xs font-mono space-y-1"
          >
            <div>?action=all (default) - Run all automation tasks</div>
            <div>?action=no-shows - Process no-show cancellations</div>
            <div>?action=reminders - Send reservation reminders</div>
          </code>
        </div>

        <div>
          <Label class="text-base font-medium">Recommended Schedule</Label>
          <p class="text-sm text-muted-foreground">
            Run every <strong>30 minutes to 1 hour</strong> to process no-shows and
            send reminder emails
          </p>
        </div>

        <div
          class="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-4"
        >
          <Label
            class="text-base font-medium text-amber-900 dark:text-amber-100"
            >Recommended: Cloudflare Workers</Label
          >
          <p class="text-sm text-amber-800 dark:text-amber-200 mt-2">
            For production deployments, use <strong
              >Cloudflare Cron Triggers</strong
            > with Workers. It's:
          </p>
          <ul
            class="text-sm text-amber-800 dark:text-amber-200 space-y-1 mt-3 ml-4"
          >
            <li>
              ✓ <strong>Universal</strong> - Works with any host (Vercel, Netlify,
              self-hosted, etc.)
            </li>
            <li>✓ <strong>Free tier</strong> - 100,000 requests/day</li>
            <li>
              ✓ <strong>Global</strong> - Executes on Cloudflare's edge network
            </li>
            <li>✓ <strong>Reliable</strong> - Enterprise SLA with retries</li>
          </ul>
          <a
            href="https://developers.cloudflare.com/workers/configuration/cron-triggers/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-xs text-blue-600 dark:text-blue-400 hover:underline mt-3 inline-block"
          >
            View Cloudflare Workers Documentation →
          </a>
        </div>

        <div>
          <Label class="text-base font-medium">Alternative Services</Label>
          <div class="grid gap-3 mt-3">
            <div class="p-3 rounded border border-muted bg-card">
              <p class="font-medium text-sm">GitHub Actions</p>
              <p class="text-xs text-muted-foreground mt-1">
                Free, integrated with Git repos, no external service needed
              </p>
            </div>
            <div class="p-3 rounded border border-muted bg-card">
              <p class="font-medium text-sm">EasyCron.com</p>
              <p class="text-xs text-muted-foreground mt-1">
                Simple HTTP-based cron, 60 free hits/hour
              </p>
            </div>
            <div class="p-3 rounded border border-muted bg-card">
              <p class="font-medium text-sm">Vercel Cron</p>
              <p class="text-xs text-muted-foreground mt-1">
                Built-in for Vercel deployments, requires Vercel Pro
              </p>
            </div>
            <div class="p-3 rounded border border-muted bg-card">
              <p class="font-medium text-sm">AWS EventBridge / Lambda</p>
              <p class="text-xs text-muted-foreground mt-1">
                Enterprise option with CloudWatch integration
              </p>
            </div>
            <div class="p-3 rounded border border-muted bg-card">
              <p class="font-medium text-sm">Self-hosted: cron-job.org</p>
              <p class="text-xs text-muted-foreground mt-1">
                Free external trigger, no account needed
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Save Button -->
    <div class="flex justify-end gap-3">
      <Button type="submit" size="lg" disabled={loading}>
        {#if loading}
          <Loader2 class="h-4 w-4 mr-2 animate-spin" />
          Saving...
        {:else}
          <Check class="h-4 w-4 mr-2" />
          Save Settings
        {/if}
      </Button>
    </div>
  </form>

  <!-- Change Password Form -->
  <Card>
    <CardHeader>
      <CardTitle>Change Password</CardTitle>
      <CardDescription>Update your admin account password</CardDescription>
    </CardHeader>
    <CardContent>
      <form
        method="POST"
        action="?/changePassword"
        use:enhance={() => {
          return async ({ result, update }) => {
            if (result.type === "success") {
              messageType = "success";
              message = "Password changed successfully!";
              // Reset form
              const form = document.querySelector(
                'form[action="?/changePassword"]',
              ) as HTMLFormElement;
              if (form) form.reset();
            } else if (result.type === "error") {
              messageType = "error";
              message =
                (result.data as any)?.message || "Failed to change password";
            }
            update();
            setTimeout(() => (message = ""), 4000);
          };
        }}
        class="space-y-4 max-w-md"
      >
        <div class="grid gap-2">
          <Label for="currentPassword" class="text-sm font-medium"
            >Current Password *</Label
          >
          <Input
            id="currentPassword"
            name="currentPassword"
            type="password"
            required
            placeholder="Enter your current password"
          />
        </div>
        <div class="grid gap-2">
          <Label for="newPassword" class="text-sm font-medium"
            >New Password *</Label
          >
          <Input
            id="newPassword"
            name="newPassword"
            type="password"
            required
            placeholder="Enter a strong new password"
            minlength="8"
          />
          <p class="text-xs text-muted-foreground">
            Minimum 8 characters. Use uppercase, lowercase, numbers, and special
            characters for security.
          </p>
        </div>
        <div class="grid gap-2">
          <Label for="confirmPassword" class="text-sm font-medium"
            >Confirm New Password *</Label
          >
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            placeholder="Confirm your new password"
            minlength="8"
          />
        </div>
        <Button type="submit" class="w-full" variant="outline">
          Change Password
        </Button>
      </form>
    </CardContent>
  </Card>
</div>
