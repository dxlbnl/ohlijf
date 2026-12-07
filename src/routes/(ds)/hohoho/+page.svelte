<script lang="ts">
	import HohohoChallenge from '$lib/hohoho/HohohoChallenge.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Ho, ho, ho, hoofdpijn! · Gratis 5-daagse challenge · OhLijf</title>
	<meta
		name="description"
		content="Gratis 5-daagse challenge voor ADHD-vrouwen: zo hou je je hoofd koel tijdens de feestdagen. 5 dagen, 5 korte audio's, via Telegram."
	/>
</svelte:head>

<HohohoChallenge form={data.form} />
