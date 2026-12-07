<script lang="ts">
	import { superForm } from 'sveltekit-superforms';
	import { Button, Card, Input, Sticker } from '$lib/ds';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// superForm takes the initial form once; it handles later updates itself.
	// svelte-ignore state_referenced_locally
	const { form, errors, constraints, enhance, submitting, posted } = superForm(data.form);

	const success = $derived($posted && !$errors.email && !$errors.name);

	const voordelen = [
		'Als eerste een seintje zodra de deuren opengaan',
		'Toegang tot early-bird tarief'
	];
</script>

<svelte:head>
	<title>Interesselijst · Training om van je hoofdpijn af te komen · OhLijf</title>
	<meta
		name="description"
		content="De training om van je hoofdpijn af te komen komt terug, vernieuwd! Zet je op de interesselijst: je hoort het als eerste en krijgt toegang tot het early-bird tarief."
	/>
</svelte:head>

<section class="hero">
	<div class="hero__inner">
		<div class="hero__copy">
			<p class="hero__label">Interesselijst · vernieuwde training</p>
			<h1 class="hero__title">
				Yes!<br /><span class="hero__pop">Ik ga het anders doen.</span>
			</h1>
			<p class="hero__lead">De training om van je hoofdpijn af te komen komt terug. Vernieuwd!</p>
			<Button variant="pop" size="lg" href="#aanmelden">Zet me op de lijst!</Button>
		</div>
		<figure class="hero__photo">
			<img
				src="/images/ds/interesselijst/ar-lopen_1000.jpeg"
				srcset="/images/ds/interesselijst/ar-lopen_600.jpeg 600w, /images/ds/interesselijst/ar-lopen_1000.jpeg 1000w"
				sizes="(min-width: 901px) 420px, 90vw"
				width="1000"
				height="1250"
				alt="Robin en Aurinke lopen lachend samen door het gras"
				fetchpriority="high"
			/>
		</figure>
	</div>
</section>

<section class="aanmelden ds-container">
	<div class="krijg">
		<h2 class="kop">Wees er als eerste bij</h2>
		<p class="intro">
			Klaar met hoofdpijn of migraine die je dagen bepaalt? Meld je aan voor de interesselijst.
		</p>
		<ul class="checks">
			{#each voordelen as item (item)}
				<li>{item}</li>
			{/each}
		</ul>
	</div>

	<Card
		variant="pop"
		as="section"
		class="signup"
		id="aanmelden"
		aria-label="Aanmelden voor de interesselijst"
	>
		{#if success}
			<div class="success" role="status">
				<Sticker tone="yellow" size="sm">Yes!</Sticker>
				<p>
					<strong>Je staat op de lijst!</strong> Zodra de deuren opengaan, hoor je het als eerste.
				</p>
			</div>
		{:else}
			<form method="POST" use:enhance novalidate>
				<Input
					label="Naam"
					name="name"
					autocomplete="given-name"
					disabled={$submitting}
					error={$errors.name}
					bind:value={$form.name}
					{...$constraints.name}
				/>
				<Input
					label="E-mail"
					type="email"
					name="email"
					autocomplete="email"
					placeholder="jij@voorbeeld.nl"
					disabled={$submitting}
					error={$errors.email}
					bind:value={$form.email}
					{...$constraints.email}
				/>
				<Button type="submit" variant="pop" size="lg" block disabled={$submitting}>
					{$submitting ? 'Even geduld…' : 'YES, zet me op de lijst!'}
				</Button>
			</form>
		{/if}
	</Card>
</section>

<section class="robin ds-container" aria-labelledby="robin-title">
	<img
		class="robin__foto"
		src="/images/ds/interesselijst/robin-portret_480.jpeg"
		srcset="/images/ds/interesselijst/robin-portret_480.jpeg 480w, /images/ds/interesselijst/robin-portret_800.jpeg 800w"
		sizes="(min-width: 701px) 300px, 70vw"
		width="480"
		height="628"
		alt="Portret van Robin, lachend, met bril"
		loading="lazy"
	/>
	<div class="robin__tekst">
		<p class="robin__label">Jouw coach</p>
		<h2 id="robin-title" class="kop">Robin: 10 jaar hoofdpijn. Nu is ze ervan af.</h2>
		<p>
			Tien jaar lang struggelde Robin met non-stop hoofdpijn. Dat veranderde toen ze totaal anders
			naar de pijn leerde kijken.
		</p>
		<p>
			Hoe ontstaat hoofdpijn eigenlijk? Wat is de brain science erachter? Als echte nerd dook ze in
			al het onderzoek. Kort gezegd: ze hertrainde haar brein, en leerde van denken naar voelen te
			gaan.
		</p>
		<p><strong>In de training neemt ze je mee.</strong></p>
	</div>
</section>

<style>
	/* Hero: dark green, big and loud. */
	.hero {
		background: var(--green-900);
		color: var(--text-on-dark);
		padding: clamp(32px, 6vw, 72px) 16px clamp(56px, 9vw, 112px);
		text-align: center;
		position: relative;
		overflow: hidden;
	}
	.hero::before,
	.hero::after {
		content: '';
		position: absolute;
		border-radius: 50%;
		background: var(--green-800);
		z-index: 0;
	}
	.hero::before {
		width: 420px;
		height: 420px;
		top: -180px;
		right: -140px;
	}
	.hero::after {
		width: 300px;
		height: 300px;
		bottom: -170px;
		left: -100px;
	}
	.hero__inner {
		position: relative;
		z-index: 1;
		max-width: var(--container-lg);
		margin: 0 auto;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		justify-items: center;
		gap: clamp(32px, 5vw, 64px);
	}
	.hero__copy {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-5);
	}
	.hero__photo {
		margin: 0;
		width: 100%;
		max-width: 420px;
		transform: rotate(2deg);
	}
	.hero__photo img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: var(--radius-xl);
		border: 6px solid var(--white);
		box-shadow: 10px 10px 0 var(--yellow-500);
	}
	@media (min-width: 901px) {
		.hero {
			text-align: left;
		}
		.hero__inner {
			grid-template-columns: 1.1fr 0.9fr;
			align-items: center;
		}
		.hero__copy {
			align-items: flex-start;
		}
	}
	.hero__label {
		margin: 0;
		font-size: var(--text-sm);
		font-weight: var(--weight-extra);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--yellow-400);
	}
	.hero__title {
		margin: 0;
		font-size: clamp(44px, 8vw, 92px);
		font-weight: var(--weight-extra);
		line-height: 0.95;
		letter-spacing: var(--tracking-tight);
		text-transform: uppercase;
		color: var(--white);
	}
	.hero__pop {
		display: inline-block;
		font-size: 0.62em;
		line-height: 1;
		color: var(--yellow-500);
		transform: rotate(-2deg);
	}
	.hero__lead {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(26px, 3.4vw, 38px);
		line-height: 1.15;
		color: var(--green-100);
	}

	/* Voordelen + formulier */
	.aanmelden {
		display: grid;
		grid-template-columns: minmax(0, 520px) minmax(0, 440px);
		justify-content: center;
		align-items: center;
		gap: clamp(40px, 6vw, 80px);
		padding-block: clamp(48px, 7vw, 96px);
	}
	@media (max-width: 900px) {
		.aanmelden {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	.kop {
		font-size: clamp(26px, 3.6vw, 40px);
		font-weight: var(--weight-extra);
		line-height: 1.15;
		letter-spacing: var(--tracking-tight);
		color: var(--green-800);
		margin: 0 0 var(--space-4);
	}
	.intro {
		margin: 0 0 var(--space-6);
		font-size: var(--text-lg);
		line-height: 1.6;
		color: var(--text-body);
	}
	.checks {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: var(--space-4);
		font-size: var(--text-lg);
	}
	.checks li {
		display: flex;
		gap: var(--space-3);
		align-items: flex-start;
		font-weight: var(--weight-bold);
		color: var(--ink-900);
	}
	.checks li::before {
		content: '✓';
		flex: none;
		display: inline-grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border-radius: 50%;
		background: var(--green-600);
		color: var(--white);
		font-size: 16px;
	}
	:global(.signup) {
		scroll-margin-top: 24px;
	}
	form {
		display: grid;
		gap: var(--space-5);
	}
	.success {
		display: grid;
		justify-items: start;
		gap: var(--space-4);
	}
	.success p {
		margin: 0;
		font-size: var(--text-lg);
	}

	/* Over Robin */
	.robin {
		display: grid;
		grid-template-columns: 300px minmax(0, 520px);
		justify-content: center;
		align-items: center;
		gap: clamp(32px, 5vw, 64px);
		padding-block: clamp(48px, 7vw, 96px);
		border-top: 1px solid var(--green-100);
	}
	@media (max-width: 700px) {
		.robin {
			grid-template-columns: minmax(0, 1fr);
			justify-items: center;
		}
	}
	.robin__foto {
		display: block;
		width: 100%;
		max-width: 300px;
		height: auto;
		border-radius: var(--radius-xl);
		box-shadow: -10px 10px 0 var(--yellow-500);
		transform: rotate(-2deg);
	}
	.robin__tekst {
		font-size: var(--text-lg);
		line-height: 1.6;
		color: var(--text-body);
	}
	.robin__tekst p {
		margin: 0 0 var(--space-4);
	}
	.robin__tekst .robin__label {
		margin: 0 0 var(--space-2);
		font-family: var(--font-display);
		font-size: 28px;
		color: var(--peach-700);
	}
</style>
