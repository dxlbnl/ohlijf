<script lang="ts">
	import HohohoChallenge from '$lib/hohoho/HohohoChallenge.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Dankjewel voor je aanmelding! · OhLijf</title>
	<meta
		name="description"
		content="Gratis 5-daagse challenge voor ADHD-vrouwen: zo hou je je hoofd koel tijdens de feestdagen. 5 dagen, 5 korte audio's, via Telegram."
	/>
</svelte:head>

<section class="bedankt">
	<div class="bedankt__inner">
		<span class="bedankt__check" aria-hidden="true">✓</span>
		<h1 class="bedankt__title">Dankjewel voor je aanmelding!</h1>
		<p class="bedankt__tekst">
			Je ontvangt een bevestigingsmail (check ook je spam) en we gaan
			<strong>25 januari</strong> van start!
		</p>
	</div>
</section>

<div class="overgang">
	<p>Maar eerst… de feestdagen. Daarom hebben we nog een cadeautje voor je:</p>
	<span class="overgang__pijl" aria-hidden="true">↓</span>
</div>

<HohohoChallenge form={data.form} heading="h2" />

<style>
	/* Bedankt: first thing a new Game Changer buyer sees. */
	.bedankt {
		background: var(--cream);
		padding: clamp(32px, 6vw, 64px) 16px clamp(32px, 5vw, 56px);
		text-align: center;
	}
	.bedankt__inner {
		max-width: 680px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-4);
	}
	.bedankt__check {
		display: inline-grid;
		place-items: center;
		width: 64px;
		height: 64px;
		border-radius: 50%;
		background: var(--green-600);
		color: var(--white);
		font-size: 34px;
		font-weight: var(--weight-extra);
		box-shadow: 4px 4px 0 var(--yellow-500);
	}
	.bedankt__title {
		margin: 0;
		font-size: clamp(32px, 5.5vw, 56px);
		font-weight: var(--weight-extra);
		line-height: 1.05;
		letter-spacing: var(--tracking-tight);
		color: var(--green-800);
	}
	.bedankt__tekst {
		margin: 0;
		font-size: clamp(18px, 2.2vw, 22px);
		line-height: 1.5;
		color: var(--text-body);
	}
	.bedankt__tekst strong {
		background: var(--yellow-300);
		padding: 0 4px;
		border-radius: 4px;
	}
	.overgang {
		background: var(--cream);
		text-align: center;
		padding: 0 16px var(--space-6);
		display: grid;
		justify-items: center;
		gap: var(--space-2);
	}
	.overgang p {
		margin: 0;
		max-width: 520px;
		font-family: var(--font-display);
		font-size: clamp(24px, 3vw, 30px);
		line-height: 1.2;
		color: var(--peach-700);
	}
	.overgang__pijl {
		font-size: 32px;
		font-weight: var(--weight-extra);
		color: var(--green-700);
	}
</style>
