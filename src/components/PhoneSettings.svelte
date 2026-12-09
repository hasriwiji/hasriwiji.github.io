<script lang="ts">
  // Aplikasi Pengaturan ala iPhone (iOS 26): layar penuh, tombol kaca "kembali" di kiri atas,
  // judul besar, daftar berkelompok bersudut bulat. Tampilan dipilih lewat dua pratinjau
  // Terang/Gelap dengan lingkaran centang seperti Settings > Display & Brightness;
  // bahasa dipilih dari daftar bertanda centang seperti Settings > Language.
  import { fade, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { setAuto, setDark, setLang, settings, t } from '../lib/settings.svelte';

  let { open = $bindable(false) }: { open?: boolean } = $props();

  const langs = [
    ['id', 'Bahasa Indonesia'],
    ['en', 'English'],
  ] as const;
  const head = 'px-4 pb-2 text-[13px] text-black/50 uppercase dark:text-white/50';
  // iPad gelap: lembar abu tua, grup sedikit lebih terang (warna elevated iOS)
  const group = 'overflow-hidden rounded-[26px] bg-white dark:bg-[#1c1c1e] md:dark:bg-[#2c2c2e]';

  function onkeydown(e: KeyboardEvent) {
    if (open && e.key === 'Escape') open = false;
  }
</script>

<svelte:window {onkeydown} />

{#if open}
  <!-- iPad: lembar (form sheet) di tengah layar di atas latar redup, seperti Settings modal iPadOS -->
  <button aria-label={t('close')} tabindex="-1" onclick={() => (open = false)} class="fixed inset-0 z-[1099] hidden bg-black/25 md:block xl:hidden" transition:fade={{ duration: 180 }}></button>
  <div
    role="dialog"
    aria-modal="true"
    aria-label={t('settings')}
    class="phone-app fixed inset-0 z-[1100] flex flex-col overflow-y-auto overscroll-contain bg-[#f2f2f7] text-[17px] text-black md:m-auto md:h-fit md:max-h-[calc(100dvh-96px)] md:w-[540px] md:rounded-[38px] md:shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] xl:hidden dark:bg-black dark:text-white md:dark:bg-[#1c1c1e]"
    transition:scale={{ start: 0.92, duration: 260, easing: cubicOut }}
  >
    <div class="shrink-0 px-4 pt-[max(10px,env(safe-area-inset-top),var(--sb,0px))] md:pt-5 md:px-5">
      <button onclick={() => (open = false)} aria-label={t('back')} class="glass grid size-11 place-items-center rounded-full text-black/80 focus-visible:outline-2 focus-visible:outline-[#d6336c] dark:text-white/85">
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <h2 class="pt-2 pb-4 text-[34px] leading-tight font-bold tracking-tight">{t('settings')}</h2>
    </div>

    <div class="flex flex-col gap-8 px-4 pb-12">
      <!-- Tampilan: dua pratinjau layar dengan lingkaran centang di bawahnya -->
      <section>
        <h3 class={head}>{t('appearance')}</h3>
        <div class={group}>
        <div class="grid grid-cols-2 gap-4 px-8 pt-5 pb-4">
          {#each [false, true] as dark}
            <button onclick={() => setDark(dark)} aria-pressed={settings.dark === dark} class="flex flex-col items-center gap-2 focus-visible:outline-none">
              <span class="relative h-[124px] w-[60px] overflow-hidden rounded-[12px] shadow-[0_0_0_1px_rgb(0_0_0/0.1)] {dark ? 'bg-[linear-gradient(170deg,#5a1838,#120610)]' : 'bg-[linear-gradient(170deg,#efc6d2,#c08397)]'}">
                <span class="absolute inset-x-1.5 top-6 grid grid-cols-3 gap-1">
                  {#each Array(9) as _}<span class="aspect-square rounded-[3px] bg-white/45"></span>{/each}
                </span>
                <span class="absolute inset-x-1.5 bottom-1.5 h-3 rounded-[4px] bg-white/35"></span>
              </span>
              <span class="text-[15px]">{dark ? t('dark') : t('light')}</span>
              <span class="grid size-6 place-items-center rounded-full {settings.dark === dark ? 'bg-[#d6336c] text-white dark:bg-[#f06595]' : 'border-[1.5px] border-black/25 dark:border-white/30'}">
                {#if settings.dark === dark}
                  <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                {/if}
              </span>
            </button>
          {/each}
        </div>
        <!-- Sakelar Otomatis ala Display & Brightness: ikuti mode terang/gelap perangkat -->
        <label class="mx-4 flex h-[52px] cursor-pointer items-center justify-between border-t border-black/[0.08] dark:border-white/10">
          {t('automatic')}
          <input type="checkbox" checked={settings.auto} onchange={(e) => setAuto(e.currentTarget.checked)} class="peer sr-only" />
          <span class="relative h-[31px] w-[51px] rounded-full bg-black/[0.12] transition-colors peer-checked:bg-[#d6336c] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#d6336c] dark:bg-white/20 dark:peer-checked:bg-[#f06595]" aria-hidden="true"><span class="absolute top-[2px] left-[2px] size-[27px] rounded-full bg-white shadow-[0_3px_8px_rgb(0_0_0/0.15),0_1px_1px_rgb(0_0_0/0.16)] transition-transform {settings.auto ? 'translate-x-5' : ''}"></span></span>
        </label>
        </div>
      </section>

      <!-- Bahasa: daftar bertanda centang -->
      <section>
        <h3 class={head}>{t('langLabel')}</h3>
        <ul class="{group} divide-y divide-black/[0.08] dark:divide-white/10">
          {#each langs as [code, name]}
            <li>
              <button onclick={() => setLang(code)} aria-pressed={settings.lang === code} class="flex h-[52px] w-full items-center justify-between px-4 text-left active:bg-black/5 dark:active:bg-white/10">
                {name}
                {#if settings.lang === code}
                  <svg viewBox="0 0 24 24" class="size-5 text-[#d6336c] dark:text-[#f06595]" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                {/if}
              </button>
            </li>
          {/each}
        </ul>
      </section>
    </div>
  </div>
{/if}
