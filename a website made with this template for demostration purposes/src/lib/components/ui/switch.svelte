<script lang="ts">
  import { cn } from "$lib/utils";

  interface Props {
    checked?: boolean;
    disabled?: boolean;
    name?: string;
    value?: string;
    class?: string;
    onchange?: (checked: boolean) => void;
  }

  let {
    checked = false,
    disabled = false,
    name,
    value,
    class: className,
    onchange,
  }: Props = $props();

  let internalChecked = $state(checked);

  $effect(() => {
    internalChecked = checked;
  });

  function handleChange(e: Event) {
    const input = e.target as HTMLInputElement;
    internalChecked = input.checked;
    onchange?.(internalChecked);
  }
</script>

<label
  class={cn(
    "inline-flex items-center gap-2 cursor-pointer select-none",
    disabled && "opacity-50 cursor-not-allowed",
    className,
  )}
>
  <input
    type="checkbox"
    {name}
    {value}
    {disabled}
    checked={internalChecked}
    onchange={handleChange}
    class="sr-only"
  />
  <div
    class={cn(
      "inline-flex items-center rounded-full w-10 h-6 transition-colors",
      internalChecked ? "bg-primary" : "bg-muted",
    )}
  >
    <div
      class={cn(
        "inline-block w-5 h-5 rounded-full bg-white transition-transform",
        internalChecked ? "translate-x-4.5" : "translate-x-0.5",
      )}
    />
  </div>
</label>
