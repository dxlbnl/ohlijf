<script lang="ts">
	import { superForm } from 'sveltekit-superforms';
	import { Badge, Button, Card, Input, Sticker } from '$lib/ds';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// Interesselijst (Systeme.io tag 2344841). superForm takes the initial form once.
	// svelte-ignore state_referenced_locally
	const { form, errors, constraints, enhance, submitting, posted } = superForm(data.form);
	const aangemeld = $derived($posted && !$errors.email && !$errors.name);

	// ---- Campagne-instellingen: pas deze aan voor een nieuwe ronde ----
	// Voor nu kun je je alleen aanmelden voor de interesselijst (geen bestelformulier).
	// Pre-sale bestelformulier, voor later: https://ohlijf.systeme.io/voluit-pre27
	/** VIP: eerst een kennismakingscall. */
	const vipUrl = 'https://calendly.com/info-phts/inzicht';
	/** Alle 'ik doe mee'-knoppen springen naar de prijs + aanmelding van de groepstraining. */
	const toAanbod = '#aanmelden';
	// Prijzen die iemand betaalt: zonder euroteken (klinkt minder).
	const prijs = '970,-';
	const vipPrijs = '1850,-';
	// -------------------------------------------------------------------

	// Typografie: alle lopende tekst heeft één grootte; nadruk alleen via vet/regular.

	// Gewone alinea's (geen opsomming), eerste zin vet zoals in het origineel.
	const struggles = [
		'Op maandag ben je al bang dat je vrijdag die verjaardag moet afzeggen vanwege je hoofdpijn.',
		'Je wordt wakker en het eerste wat je doet, is voelen: hoeveel kan ik vandaag?',
		"Je wil dolgraag met je kinderen spelen, maar zegt voor de zoveelste keer: 'Mama moet even liggen.'",
		'Je hebt al zoveel geprobeerd, gelezen en uitgezocht, maar je weet nog steeds niet hoe je uit deze cirkel komt.',
		'En zelfs op de dagen dat het goed gaat, ben je bang dat de pijn morgen weer terugkomt.'
	];

	// Short quote; `wanneer` says when in the training it was said.
	type Quote = { name: string; klacht?: string; wanneer?: string; lines: string[] };
	// Longer case that opens each review section, optionally split into before/after.
	type Case = {
		name: string;
		klacht: string;
		lines?: string[];
		voor?: string[];
		na?: string[];
	};

	const reviewIntro = 'Dit zeiden oud-deelnemers over de voorloper van VOLUIT!';

	const case1: Case = {
		name: 'Anne, 38',
		klacht: 'leefde 14 jaar met rugpijn',
		voor: [
			"Elke dag stond ik op met pijn en dacht ik: 'Gatver, daar gaan we weer'.",
			'Mijn rugpijn werd mijn identiteit.'
		],
		na: [
			"Ruim een half jaar na de start van de training gingen mijn vriend en ik naar Madeira. Wandelen, trailrunnen: ik kon alles weer. Inmiddels train ik met plezier zo'n vijf keer in de week."
		]
	};

	const reviews1: Quote[] = [
		{
			name: 'Carla',
			klacht: 'chronische hoofdpijn en vermoeidheid',
			wanneer: 'week 3 van de training',
			lines: [
				'Ik ben pas 3 weken met de training bezig en wat een effect merk ik al! De hoofdpijn is voor een groot deel opgelost, dat is een enorm verschil!'
			]
		},
		{
			name: 'Susanne',
			klacht: 'rug- en hoofdpijn',
			wanneer: 'halverwege de training',
			lines: [
				'Ik merk heel veel verschil sinds de start van de training. Ik heb heel veel rugpijn en hoofdpijn en dat is heel veel verminderd. De angsten zijn ook heel erg ver weg!'
			]
		},
		{
			name: 'Chow Li',
			klacht: 'zorgprofessional',
			wanneer: 'na afloop van de training',
			lines: [
				"Ik ervaar een heel groot verschil met vóór de training. Alles klikte als het ware op z'n plek."
			]
		}
	];

	const case2: Case = {
		name: 'Femke',
		klacht: 'hoofdpijn, schouder- en nekpijn',
		lines: [
			'Afgelopen weekend vierden we ons 12,5 jarig huwelijk met een groot feest en van tevoren vond ik het best spannend. Maar dankzij één van de oefeningen heb ik alles van me afgeschreven en daarna kon ik me er echt op verheugen.',
			'Vriendinnen zeiden op het feestje dat ik er zo ontspannen uit zag. Ik kon gewoon echt genieten.'
		]
	};

	const reviews2: Quote[] = [
		{
			name: 'Jet',
			klacht: 'chronische hoofdpijn',
			wanneer: 'week 6 van de training',
			lines: [
				'Die laatste luisteroefening! Ga naar je pijn... Werkt zooo goed.',
				'Dus ja, weer een mooie gouden sleutel in handen.'
			]
		},
		{
			name: 'Cora',
			lines: ['Ik heb véél meer energie dan een jaar geleden.']
		},
		{
			name: 'Gaby',
			klacht: 'migraine',
			lines: [
				'Ik heb het idee dat ik meer rust ervaar, meer vertrouwen heb in mijn lichaam. De triggers en prikkels durf ik nu vaker op te zoeken en dat gaat meestal goed.'
			]
		}
	];

	const verwachten = [
		{
			lead: 'Je brein trainen:',
			rest: 'begrijpen hoe pijn werkt en hoe je de pijncirkel doorbreekt.'
		},
		{ lead: 'Je masker afzetten:', rest: 'emoties leren doorvoelen in plaats van wegstoppen.' },
		{
			lead: 'Uit je hoofd komen:',
			rest: 'minder piekeren, triggers ontmantelen en stoppen met steeds dezelfde rondjes draaien.'
		},
		{
			lead: 'Je vrijheid terugpakken:',
			rest: 'weer durven, doen, proberen en genieten. Zonder dat hoofdpijn steeds de dienst uitmaakt.'
		}
	];

	const groepKrijg = [
		'6 x online groepscoaching (om de week)',
		'12 videosessies die je zelf kijkt wanneer het jou uitkomt',
		'Meditaties, luisteroefeningen, mindset- en schrijfoefeningen',
		'Telegram-community waar je altijd terechtkunt'
	];

	const vipKrijg = [
		'6 persoonlijke coachingsessies',
		'De volledige videotraining',
		'Oefeningen op maat, afgestemd op wat bij jou speelt',
		'Ondersteuning per mail tussen de sessies door'
	];

	const faq = [
		{
			q: 'Wanneer kan ik starten met de training?',
			a: ['We starten in maart 2027.']
		},
		{
			q: 'Ik heb geen ADHD-diagnose. Kan ik de training toch volgen?',
			a: [
				'Het maakt niet uit of je een officiële diagnose ADHD hebt, je bent helemaal welkom als je het gevoel hebt dat je brein net iets anders werkt.',
				'Herken je je daar echt niet in? Dan kan je de training nog steeds doen, maar weet dat ik zo nu en dan dieper inga op dingen die typisch ADHD zijn (zoals een overvol hoofd, eigenschappen maskeren, perfectionisme).'
			]
		},
		{
			q: 'Is er persoonlijke begeleiding?',
			a: [
				'Ja, ik vind het belangrijk om persoonlijk contact te hebben met mijn deelnemers. Ik beantwoord wekelijks je vragen in de community (in groepsapp), daar kunnen gelijkgestemden ook reageren op jouw vragen.'
			]
		},
		{
			q: 'Ik heb al zoveel geprobeerd, werkt dit wel voor mij?',
			a: [
				'Veel van mijn deelnemers zaten in hetzelfde schuitje: ze hadden al talloze behandelingen geprobeerd zonder succes. Wat deze training anders maakt, is de focus op de diepere oorzaak van klachten en hoe je weer rust en ruimte kunt inbouwen. Dit is geen snelle oplossing, maar een duurzame aanpak die je leert zelf de regie te nemen over je herstel.'
			]
		},
		{
			q: 'Hoe lang heb ik toegang?',
			a: ['Je hebt 1 jaar toegang vanaf de start van het traject. Verlengen is altijd mogelijk.']
		},
		{
			q: 'Hoeveel tijd kost de training?',
			a: [
				'Je kunt de training in je eigen tempo volgen, ik wil dit life-changing herstel niet overhaasten. Reken op enkele dagen per week een half uurtje om de video’s te bekijken en oefeningen te doen.'
			]
		},
		{
			q: 'Ik heb geen tijd om de oefeningen te doen. Hoe kan ik dit aanpakken?',
			a: [
				'Je bent absoluut niet de enige met dit probleem. Ik houd er rekening mee door de video’s en oefeningen max. 20 minuten te laten duren, en je kunt alles op je eigen tempo doen.',
				'Maaar besef wel: als je verandering wil, zal je tijd vrij moeten maken voor de training. Nee, wacht, niet voor de training: voor jezelf!',
				'Je mag jezelf en jouw herstel nu even op één zetten in je leven. Ik help je daarbij.'
			]
		},
		{
			q: 'Hoe snel merk ik resultaat?',
			a: [
				'Dit verschilt per persoon. De meesten voelen zich al binnen een paar weken echt wat verlichting van de pijn, anderen hebben iets meer tijd nodig.',
				'Wat je kunt verwachten, is dat je geleidelijk steeds meer energie en minder pijn voelt, je meer ontspanning ervaart en meer vertrouwen voelt in je herstel. Het belangrijkste is dat je de tijd neemt die je nodig hebt: dit is jouw unieke herstelreis.'
			]
		},
		{
			q: 'Heb ik nooit meer hoofdpijn na het volgen van de training?',
			a: [
				'100% herstel kan ik niet garanderen, maar wél dat je flinke stappen maakt en je een stuk beter gaat voelen. De meeste deelnemers spreken van 80-90% beter (minder hoofdpijn én meer rust in het hoofd) en ook dat ze algemeen veel lekkerder in hun vel zitten, en minder stress ervaren.'
			]
		}
	];

	const welVoorJou = [
		'Je hebt meer dan 6 weken last van hoofdpijn, meerdere dagen per week',
		'Je bent bereid je open te stellen voor een nieuwe aanpak',
		'Je bent bereid oefeningen te doen',
		'Je staat open voor persoonlijke groei',
		'Je zoekt een oplossing die ook op de lange termijn blijft werken'
	];
	const nietVoorJou = [
		'Als je nog niet naar een arts bent geweest',
		'Als je zoekt naar een quick fix',
		'Als je niet bereid bent aan jezelf te werken',
		'Als je in een toxische omgeving leeft met iemand die je (verbaal of fysiek) misbruikt. In dit geval raad ik je aan eerst persoonlijke ondersteuning te zoeken. Heb je een dergelijk trauma meegemaakt in het verleden, dan is de training wél geschikt.'
	];
</script>

<svelte:head>
	<title>VOLUIT! · naar een leven zonder pijn · OhLijf</title>
	<meta
		name="description"
		content="VOLUIT!, de vernieuwde training van OhLijf voor vrouwen met veel te veel hoofdpijn of migraine en ADHD(-kenmerken). Met coach Robin."
	/>
	<meta property="og:title" content="VOLUIT! · naar een leven zonder pijn" />
	<meta
		property="og:description"
		content="Stop met leven volgens de regels van je hoofdpijn. De vernieuwde training met coach Robin."
	/>
	<meta
		property="og:image"
		content="https://www.ohlijf.com/images/ds/voluit/robin-kijkt-weg-ruim_900.jpeg"
	/>
</svelte:head>

{#snippet quote(q: Quote)}
	<figure class="quote">
		<blockquote class="quote__bubble">
			{#each q.lines as line, i (i)}<p>{line}</p>{/each}
		</blockquote>
		<figcaption class="quote__who">
			<strong>{q.name}</strong>{#if q.klacht}&nbsp;({q.klacht}){/if}
			{#if q.wanneer}<span class="quote__when">{q.wanneer}</span>{/if}
		</figcaption>
	</figure>
{/snippet}

{#snippet reviewCase(c: Case)}
	<figure class="case">
		{#if c.voor && c.na}
			<div class="case__split">
				<blockquote class="case__part">
					<p class="case__label case__label--voor">Vóór</p>
					{#each c.voor as line, i (i)}<p>“{line}”</p>{/each}
				</blockquote>
				<blockquote class="case__part">
					<p class="case__label case__label--na">Na</p>
					{#each c.na as line, i (i)}<p>“{line}”</p>{/each}
				</blockquote>
			</div>
		{:else}
			<blockquote class="case__part">
				{#each c.lines ?? [] as line, i (i)}<p>
						{i === 0 ? '“' : ''}{line}{i === (c.lines?.length ?? 0) - 1 ? '”' : ''}
					</p>{/each}
			</blockquote>
		{/if}
		<figcaption class="case__who"><strong>{c.name}</strong> · {c.klacht}</figcaption>
	</figure>
{/snippet}

<!-- Header: Robins foto loopt over in het donkergroen (geen los blok). Ze kijkt naar rechts, de tekst in. -->
<header class="hero">
	<div class="hero__photo">
		<img
			src="/images/ds/voluit/robin-kijkt-weg-ruim_900.jpeg"
			alt="Robin, jouw coach, kijkt lachend opzij"
			width="900"
			height="1297"
			fetchpriority="high"
		/>
	</div>
	<div class="hero__inner">
		<div class="hero__copy">
			<Sticker tone="yellow" size="sm" tilt={-3}>Vernieuwde training</Sticker>
			<h1 class="hero__title">
				<span class="hero__name">VOLUIT!</span>
				<span class="hero__sub">naar een leven zonder pijn</span>
			</h1>
			<p><strong>Stop met leven volgens de regels van je hoofdpijn.</strong></p>
			<p>
				Voor vrouwen met veel te veel hoofdpijn of migraine en ADHD(-kenmerken) die voelen: “Er zit
				méér in het leven.” In 3 maanden leer je herstellen van de hoofdpijn zodat je weer alles kan
				doen.
			</p>
			<Button variant="pop" size="lg" href={toAanbod}>Ja dit wil ik!</Button>
		</div>
	</div>
</header>

<!-- Herkenning: tekst links, foto rechts (origineel: Robin & Aurinke lopend; nu Robin lopend) -->
<section class="section ds-container split split--text-first">
	<div>
		<h2 class="h2">Je doet zó je best, maar...</h2>
		<ul class="marks marks--dot">
			{#each struggles as s (s)}<li>{s}</li>{/each}
		</ul>
		<p>
			<strong>Het is niet alleen de pijn die je leven beheerst.</strong> Het is alles wat je er omheen
			hebt gebouwd: plan B, plan C. Pijnstillers, triggers mijden, hoofdpijndagboek. Het voortdurende
			rekening houden met je lijf. De angst voor morgen. De teleurstelling als het weer niet lukt. Het
			gevoel dat je steeds minder kunt, terwijl je juist zoveel wilt.
		</p>
		<div class="cta">
			<Button variant="pop" size="lg" href={toAanbod}>Ik wil het anders doen</Button>
		</div>
	</div>
	<figure class="photo photo--tilt-right split__photo">
		<img
			src="/images/ds/gamechanger/robin-strand.jpeg"
			alt="Robin loopt lachend door de duinen"
			loading="lazy"
			width="890"
			height="1200"
		/>
	</figure>
</section>

<!-- Niet gek, zwak of raar: foto links, tekst rechts (zoals het origineel) -->
<section class="dark">
	<div class="ds-container split">
		<figure class="photo photo--tilt-left split__photo">
			<img
				src="/images/ds/voluit/vrouw-boom_1200.jpeg"
				alt="Vrouw leunt ontspannen en lachend tegen een boom in het bos"
				loading="lazy"
				width="1200"
				height="800"
			/>
		</figure>
		<div>
			<h2 class="h2 h2--light">Je bent niet gek, zwak, of raar</h2>
			<p>
				<strong>Je zenuwstelsel staat gewoon al veel te lang op aan.</strong> Je lijf houdt simpelweg
				niet meer bij wat je allemaal van jezelf vraagt. Je klachten zijn geen toeval of pech: ze zijn
				een signaal.
			</p>
			<p>
				Je weet of vermoedt dat je ADHD hebt. En je loopt al tijden rond met teveel hoofdpijn en het
				gevoel dat je tekort schiet. Je hebt van álles geprobeerd, maar niks werkt echt.
			</p>
			<p><strong class="accent">En dat is niet jouw schuld.</strong></p>
			<p>Wat ik je laat zien is:</p>
			<ul class="plain">
				<li>Je hoeft niet nog harder te werken</li>
				<li>Je hoeft niet nog sterker te zijn</li>
				<li><strong>Het mag juist makkelijker</strong></li>
			</ul>
			<p>
				Met de vernieuwde methode leer je anders kijken naar je pijn, vertrouwen op je lijf en wat
				er dan gebeurt...
			</p>
		</div>
	</div>
</section>

<!-- Reviews 1 -->
<section class="section section--sunk">
	<div class="ds-container">
		<p class="review-intro">{reviewIntro}</p>
		<h2 class="h2 center-text">Oud-deelnemers over de training</h2>
		{@render reviewCase(case1)}
		<div class="quotes">
			{#each reviews1 as q (q.name)}{@render quote(q)}{/each}
		</div>
		<div class="center">
			<Button variant="pop" size="lg" href={toAanbod}>Ik wil deze transformatie</Button>
		</div>
	</div>
</section>

<!-- Psst -->
<section class="section">
	<div class="ds-container narrow center-text">
		<h2 class="h2">Psst... wat als het allemaal makkelijker mag?</h2>
		<p>Je bent heel goed in doorgaan, doorzetten. Nog even afmaken.</p>
		<p class="said">"Tuurlijk neem ik dat project over van die zieke collega."</p>
		<p class="said">"Natuurlijk mag je op mijn bank slapen."</p>
		<p>Voor anderen verzet je bergen. Maar voor jezelf?</p>
		<p>Jij bent die sterke, die leuke, die ambitieuze vrouw. Dus hulp vragen voelt als falen.</p>
		<p>Maar hoofdpijn ontstaat niet omdat je zwak bent.</p>
		<p><strong>Je bent juist te lang te sterk geweest.</strong></p>
		<p class="sticker-line">
			<Sticker tone="yellow" size="sm" tilt={-2}>Het mag makkelijker, echt.</Sticker>
		</p>
		<p>
			Je systeem heeft geen strengere regels nodig, het heeft een gevoel van veiligheid nodig. En
			dat komt pas als je de oude overtuigingen kan loslaten.
		</p>
		<p class="said">"Ik mag niet zwak zijn"</p>
		<p class="said">"Ik moet het allemaal zelf kunnen"</p>
		<p>Maar believe me, het is heerlijk. En dan komt die ontspanning in je hele lijf...</p>
	</div>
</section>

<!-- Jouw coach: foto rechts van de tekst, zoals het origineel (daar: Robin & Aurinke; nu Robin) -->
<section class="section section--sunk">
	<div class="ds-container split split--text-first">
		<div>
			<h2 class="h2">Ik ken je struggles maar al te goed</h2>
			<p><strong>Hoi! Ik ben Robin, jouw coach.</strong></p>
			<p>
				Tien jaar lang had ik dagelijks hoofdpijn. Daarnaast kampte ik met nek-, schouder- en
				rugpijn. En alsof dat nog niet genoeg was, had ik ook nog eens een hoofd dat nooit
				stilstond.
			</p>
			<p>
				Leren leven met de pijn? Leren omgaan met een vol ADHD-hoofd? Nee, daar kon ik me niet bij
				neerleggen. Er moest toch meer mogelijk zijn?
			</p>
			<p>
				Als TU Delft-afgestudeerde en kritische denker wilde ik begrijpen wat er nu écht gebeurde in
				mijn lichaam en brein. Ik dook in wetenschappelijk onderzoek, verslond boeken en bestudeerde
				de verhalen van vrouwen die hersteld waren.
			</p>
			<p>En wauw, wat ging er een wereld voor me open!</p>
			<p>
				Ik ontdekte hoe pijn ontstaat, hoe ons brein pijnsignalen verwerkt en hoe je met gerichte
				training de vicieuze cirkel van pijn, angst en spanning kunt doorbreken.
			</p>
			<p>
				Maar ook hoe opgekropte emoties, stress en hardnekkige denkpatronen die cirkel in stand
				kunnen houden.
			</p>
			<p><strong>Dat veranderde alles.</strong></p>
			<p>
				Ik leerde mijn brein anders trainen, oude patronen doorbreken en weer vertrouwen op mijn
				lichaam. Niet door harder te werken of nóg meer behandelingen te ondergaan, maar door
				fundamenteel anders naar pijn te leren kijken.
			</p>
			<p>
				En nu leef ik met een gevoel dat ik jarenlang kwijt was: <strong
					>alles kan en alles mag!</strong
				>
			</p>
			<p>Geen leven dat om pijn draait, maar een leven vol vrijheid.</p>
			<p><strong>Zalig. En dat gun ik jou ook!</strong></p>
		</div>
		<figure class="photo photo--tilt-right split__photo">
			<img
				src="/images/ds/interesselijst/robin-portret_800.jpeg"
				srcset="/images/ds/interesselijst/robin-portret_480.jpeg 480w, /images/ds/interesselijst/robin-portret_800.jpeg 800w"
				sizes="(min-width: 901px) 400px, 80vw"
				alt="Portret van Robin, lachend, met bril, buiten onder de blauwe regen"
				loading="lazy"
				width="800"
				height="1046"
			/>
		</figure>
	</div>
</section>

<!-- Zo ziet de training eruit (de methode wordt vernieuwd) -->
<section class="section ds-container split split--text-first">
	<div>
		<h2 class="h2">VOLUIT! Zo ziet de training eruit</h2>
		<p><strong>De training wordt vernieuwd.</strong></p>
		<p>
			Achter de schermen werkt Robin geconcentreerd aan een vernieuwde methode. Dit is wat je kan
			verwachten:
		</p>
		<ul class="marks marks--check">
			{#each verwachten as v (v.lead)}<li><strong>{v.lead}</strong> {v.rest}</li>{/each}
		</ul>
		<p>
			<strong>Het doel?</strong> Niet alleen leren hoe je van de hoofdpijn afkomt, maar een leven waarin
			je weer alles kunt en alles mag.
		</p>
		<p><strong>Voor vrouwen die er klaar mee zijn!</strong></p>
		<p>
			Omdat deze vernieuwde training nog in ontwikkeling is, komt er een pre-sale met een speciale
			korting. Zet je nu op de interesselijst: je bent er als eerste bij én profiteert van een extra
			voordelige prijs.
		</p>
		<div class="cta"><Button variant="pop" size="lg" href={toAanbod}>Yes, ik doe mee!</Button></div>
	</div>
	<figure class="split__media">
		<img
			src="/images/ds/voluit/laptop-video.png"
			alt="Laptop met een video van Robin uit de training"
			loading="lazy"
			width="576"
			height="330"
		/>
	</figure>
</section>

<!-- Reviews 2 -->
<section class="section section--sunk">
	<div class="ds-container">
		<p class="review-intro">{reviewIntro}</p>
		<h2 class="h2 center-text">Nog meer enthousiaste deelnemers</h2>
		{@render reviewCase(case2)}
		<div class="quotes">
			{#each reviews2 as q, i (i)}{@render quote(q)}{/each}
		</div>
	</div>
</section>

<!-- Aanbod -->
<section class="section ds-container" id="aanbod" aria-labelledby="aanbod-title">
	<h2 id="aanbod-title" class="h2 center-text">Kies wat bij jou past</h2>
	<div class="offers">
		<Card
			variant="pop"
			as="article"
			class="offer"
			id="groepstraining"
			aria-labelledby="groep-title"
		>
			<div class="offer__badges">
				<Sticker tone="yellow" size="sm" tilt={-3}>Meest gekozen ⤵️</Sticker>
				<Badge tone="green" dot>Interesselijst open</Badge>
			</div>
			<h3 id="groep-title" class="h3">VOLUIT! groepstraining</h3>
			<p>
				3 maanden lang doe je dit samen. Met een groep vrouwen die precies begrijpen in welk
				schuitje je zit. Klaar met de hoofdpijn, klaar om het anders te doen.
			</p>
			<p>Elke twee weken kom je samen in een online groepscoaching.</p>
			<p>
				Tussendoor zit je community in je broekzak, via Telegram, voor als je een vraag hebt of
				gewoon even wil delen wat er speelt.
			</p>
			<p><strong>Dit krijg je 👇</strong></p>
			<ul class="marks marks--check offer__list">
				{#each groepKrijg as g (g)}<li>{g}</li>{/each}
			</ul>
			<div class="offer__price offer__signup" id="aanmelden">
				<span class="offer__now">Prijs {prijs}</span>
				<span>
					Meld je aan voor de interesselijst en krijg als eerste korting via de pre-sale.
				</span>
				{#if aangemeld}
					<p class="offer__done" role="status">
						<strong>Yes, je staat op de lijst!</strong> Zodra de pre-sale opengaat, hoor je het als eerste.
					</p>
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
							{$submitting ? 'Even geduld…' : 'Zet me op de interesselijst!'}
						</Button>
					</form>
				{/if}
			</div>
		</Card>

		<Card variant="raised" as="article" class="offer" aria-labelledby="vip-title">
			<div class="offer__badges">
				<Badge tone="peach">Start in overleg</Badge>
			</div>
			<h3 id="vip-title" class="h3">VOLUIT! VIP</h3>
			<p>
				Dit is voor wie de diepte in wil. Alle aandacht voor jou, jouw situatie, jouw hoofd.
				Volledig op jouw ritme, in jouw snelheid.
			</p>
			<p>
				Je plant de sessies in wanneer het past, en krijgt oefeningen die niet uit een bibliotheek
				komen maar voor jou zijn gemaakt. Inclusief meditaties die Robin persoonlijk voor jou
				inspreekt.
			</p>
			<p><strong>Dit krijg je 👇</strong></p>
			<ul class="marks marks--check offer__list">
				{#each vipKrijg as v (v)}<li>{v}</li>{/each}
			</ul>
			<div class="offer__price offer__price--plain">
				<span class="offer__now">Investering {vipPrijs}</span>
			</div>
			<Button variant="secondary" size="lg" block href={vipUrl}>
				Plan een call om te kijken of dit iets voor je is
			</Button>
		</Card>
	</div>
</section>

<!-- FAQ -->
<section class="section section--sunk">
	<div class="ds-container narrow">
		<h2 class="h2">Veelgestelde vragen</h2>
		<div class="faq__list">
			{#each faq as item (item.q)}
				<details class="faq__item">
					<summary>{item.q}</summary>
					{#each item.a as p (p)}<p>{p}</p>{/each}
				</details>
			{/each}
		</div>
		<div class="center">
			<Button variant="pop" size="lg" href={toAanbod}>I love it, ik doe mee</Button>
		</div>
	</div>
</section>

<!-- Voor wie -->
<section class="section ds-container">
	<h2 class="h2 center-text">Voor wie is deze training?</h2>
	<div class="fit">
		<Card variant="raised">
			<h3 class="h3">Deze training is voor jou als je je herkent in:</h3>
			<ul class="marks marks--check">
				{#each welVoorJou as w (w)}<li>{w}</li>{/each}
			</ul>
		</Card>
		<Card variant="flat">
			<h3 class="h3">Voor wie is deze training niet?</h3>
			<ul class="marks marks--x">
				{#each nietVoorJou as n (n)}<li>{n}</li>{/each}
			</ul>
		</Card>
	</div>
</section>

<!-- Slot-CTA -->
<section class="dark final">
	<div class="ds-container narrow center-text">
		<p class="final__name">VOLUIT!</p>
		<p><strong>naar een leven zonder pijn</strong></p>
		<p>
			Ik kan niet wachten om je te mogen begeleiden, zodat je leert wat ik heb geleerd en ook kunt
			herstellen. Je bent zo welkom! 💚
		</p>
		<Button variant="pop" size="lg" href={toAanbod} popColor="var(--yellow-600)"
			>Count me in!</Button
		>
	</div>
</section>

<style>
	/* ---------- Typografie: één tekstgrootte voor alle lopende tekst ---------- */
	section,
	.hero {
		font-size: var(--text-lg);
		line-height: var(--leading-relaxed);
	}
	p {
		margin: 0 0 var(--space-4);
	}
	strong {
		font-weight: var(--weight-extra);
	}
	.h2 {
		font-size: clamp(28px, 3.4vw, 40px);
		font-weight: var(--weight-extra);
		line-height: 1.15;
		letter-spacing: var(--tracking-tight);
		color: var(--green-800);
		margin-bottom: var(--space-6);
	}
	.h2--light {
		color: var(--white);
	}
	.h3 {
		font-size: var(--text-xl);
		font-weight: var(--weight-extra);
		color: var(--green-800);
		margin-bottom: var(--space-4);
	}

	/* ---------- Bouwstenen ---------- */
	.section {
		padding-block: clamp(56px, 8vw, 104px);
	}
	.section--sunk {
		background: var(--green-50);
		border-block: 1px solid var(--green-100);
	}
	.dark {
		background: var(--green-800);
		color: var(--text-on-dark);
		padding-block: clamp(56px, 8vw, 96px);
	}
	.narrow {
		max-width: 46rem;
	}
	.center-text {
		text-align: center;
	}
	.center {
		display: flex;
		justify-content: center;
		margin-top: var(--space-10);
	}
	.cta {
		margin-top: var(--space-6);
	}

	/* Twee kolommen: tekst + beeld */
	.split {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		gap: clamp(32px, 5vw, 72px);
		align-items: center;
	}
	.split--text-first {
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
	}
	.split__photo {
		max-width: 420px;
		justify-self: center;
	}
	.split__media {
		margin: 0;
		justify-self: center;
	}
	.split__media img {
		display: block;
		width: 100%;
		max-width: 420px;
		height: auto;
	}

	/* Vinkjes- en kruisjeslijsten */
	.marks {
		list-style: none;
		margin: 0 0 var(--space-4);
		padding: 0;
		display: grid;
		gap: var(--space-3);
	}
	.marks li {
		position: relative;
		padding-inline-start: 2.2em;
	}
	.marks li::before {
		position: absolute;
		left: 0;
		top: 0.1em;
		width: 1.5em;
		height: 1.5em;
		border-radius: 50%;
		display: inline-grid;
		place-items: center;
		font-weight: var(--weight-extra);
		font-size: 0.85em;
	}
	.marks--check li::before {
		content: '✓';
		background: var(--green-600);
		color: var(--white);
	}
	.marks--x li::before {
		content: '✕';
		background: var(--peach-200);
		color: var(--ink-900);
	}
	.marks--dot li::before {
		content: '';
		top: 0.55em;
		left: 0.45em;
		width: 0.6em;
		height: 0.6em;
		background: var(--peach-500);
	}
	.plain {
		list-style: none;
		padding: 0;
		margin: 0 0 var(--space-4);
	}

	/* Foto's */
	.photo {
		margin: 0;
	}
	.photo img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: var(--radius-leaf);
		border: 3px solid var(--white);
		box-shadow: var(--shadow-lg);
	}
	.photo--tilt-left img {
		transform: rotate(-2deg);
	}
	.photo--tilt-right img {
		transform: rotate(2deg);
	}

	@media (prefers-reduced-motion: no-preference) {
		:global(html) {
			scroll-behavior: smooth;
		}
	}

	/* ---------- Header: foto loopt over in het groen ---------- */
	.hero {
		position: relative;
		overflow: hidden;
		background: var(--green-900);
		color: var(--text-on-dark);
		display: flex;
		align-items: center;
		min-height: clamp(560px, 82vh, 760px);
	}
	/* De hele foto (niet bijgesneden) over de volle hoogte, links en rechts vloeiend in het groen */
	.hero__photo {
		position: absolute;
		top: 0;
		bottom: 0;
		left: clamp(0px, 8vw - 40px, 160px);
		aspect-ratio: 900 / 1297;
	}
	.hero__photo img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		mask-image: linear-gradient(to right, transparent 0%, #000 12%, #000 72%, transparent 100%);
	}
	.hero__inner {
		position: relative;
		z-index: 1;
		width: 100%;
		max-width: var(--container-lg);
		margin: 0 auto;
		padding: clamp(40px, 6vw, 72px) 16px;
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
	}
	.hero__copy {
		grid-column: 2;
		display: grid;
		justify-items: start;
		gap: var(--space-2);
	}
	.hero__copy p {
		max-width: 34rem;
		color: var(--green-50);
	}
	.hero__title {
		margin: var(--space-3) 0 var(--space-5);
		display: grid;
		gap: var(--space-2);
	}
	.hero__name {
		font-size: clamp(72px, 11vw, 148px);
		font-weight: 900;
		line-height: 0.9;
		letter-spacing: -0.02em;
		color: var(--yellow-500);
		text-shadow: 5px 5px 0 var(--green-700);
	}
	.hero__sub {
		font-size: clamp(20px, 2.6vw, 30px);
		font-weight: var(--weight-extra);
		line-height: 1.2;
		text-transform: uppercase;
		color: var(--white);
	}
	.hero :global(.btn) {
		margin-top: var(--space-3);
	}

	/* ---------- Niet gek, zwak of raar ---------- */
	.accent {
		color: var(--yellow-400);
	}

	/* ---------- Psst ---------- */
	.said {
		font-style: italic;
		color: var(--green-700);
	}
	.sticker-line {
		margin-block: var(--space-6);
	}

	/* ---------- Quotes (in het origineel ook tekst, geen screenshots) ---------- */
	.quotes {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-8);
		align-items: start;
	}
	.quote {
		margin: 0;
		display: grid;
		gap: var(--space-3);
	}
	.quote__bubble {
		margin: 0;
		padding: var(--space-5) var(--space-6);
		background: var(--white);
		border-radius: 4px var(--radius-xl) var(--radius-xl) var(--radius-xl);
		box-shadow: var(--shadow-md);
		border: 1px solid var(--ink-100);
		color: var(--text-strong);
	}
	.quote__bubble p:last-child {
		margin-bottom: 0;
	}
	.quote__who {
		padding-inline-start: var(--space-2);
		color: var(--ink-600);
	}
	.quote__who strong {
		color: var(--green-700);
	}
	.quote__when {
		display: block;
		font-size: var(--text-sm);
		font-style: italic;
	}

	/* Uitgebreide case boven de korte quotes */
	.review-intro {
		margin: 0 0 var(--space-2);
		text-align: center;
		font-family: var(--font-display);
		font-size: clamp(22px, 2.6vw, 28px);
		color: var(--peach-700);
	}
	.case {
		max-width: 900px;
		margin: 0 auto var(--space-10);
		padding: clamp(24px, 4vw, 40px);
		background: var(--white);
		border-radius: var(--radius-xl);
		box-shadow: var(--shadow-md);
		border: 1px solid var(--ink-100);
		border-top: 6px solid var(--yellow-500);
	}
	.case__split {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(24px, 4vw, 48px);
	}
	.case__part {
		margin: 0;
		font-size: var(--text-lg);
		line-height: 1.6;
		color: var(--text-strong);
	}
	.case__part p {
		margin: 0 0 var(--space-3);
	}
	.case__label {
		font-weight: var(--weight-extra);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		font-size: var(--text-sm);
	}
	.case__label--voor {
		color: var(--peach-700);
	}
	.case__label--na {
		color: var(--green-700);
	}
	.case__who {
		margin-top: var(--space-4);
		color: var(--ink-600);
	}
	.case__who strong {
		color: var(--green-700);
	}

	/* ---------- Aanbod ---------- */
	#aanbod,
	#aanmelden {
		scroll-margin-top: 24px;
	}
	.offers {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 460px));
		justify-content: center;
		/* Beide kaarten even hoog; titel, prijsblok en knop op dezelfde hoogte */
		align-items: stretch;
		gap: var(--space-8);
	}
	:global(.offer) {
		padding: var(--space-8) !important;
		display: flex !important;
		flex-direction: column;
		height: 100%;
	}
	.offer__badges {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		align-items: center;
		height: 64px;
		margin-bottom: var(--space-4);
	}
	.offer__list {
		margin-bottom: var(--space-6);
	}
	.offer__price {
		margin-top: auto;
		min-height: 140px;
		align-content: center;
		display: grid;
		gap: var(--space-1);
		margin-bottom: var(--space-6);
		padding: var(--space-5);
		border-radius: var(--radius-lg);
		background: var(--yellow-100);
		border: 2px dashed var(--yellow-600);
		color: var(--ink-700);
	}
	.offer__price--plain {
		background: var(--green-50);
		border-color: var(--green-200);
	}
	.offer__signup {
		grid-template-columns: minmax(0, 1fr);
	}
	.offer__signup form {
		min-width: 0;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-4);
		margin-top: var(--space-3);
	}
	.offer__signup form :global(.btn) {
		white-space: normal;
		text-align: center;
	}
	.offer__done {
		margin: var(--space-2) 0 0;
	}
	.offer__now {
		font-weight: var(--weight-extra);
		color: var(--ink-900);
	}

	/* ---------- Voor wie ---------- */
	.fit {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-8);
		max-width: 900px;
		margin-inline: auto;
	}

	/* ---------- FAQ ---------- */
	.faq__list {
		display: grid;
		gap: var(--space-3);
	}
	.faq__item {
		background: var(--white);
		border: 1px solid var(--green-200);
		border-radius: var(--radius-lg);
		padding: 0 var(--space-6);
	}
	.faq__item[open] {
		box-shadow: var(--shadow-sm);
		padding-bottom: var(--space-3);
	}
	.faq__item summary {
		cursor: pointer;
		list-style: none;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-4);
		padding-block: var(--space-5);
		font-weight: var(--weight-extra);
		color: var(--text-strong);
	}
	.faq__item summary::-webkit-details-marker {
		display: none;
	}
	.faq__item summary::after {
		content: '+';
		flex-shrink: 0;
		width: 1.6em;
		height: 1.6em;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--green-100);
		color: var(--green-700);
		font-weight: var(--weight-extra);
		transition: transform var(--dur-base) var(--ease-bounce);
	}
	.faq__item[open] summary::after {
		transform: rotate(45deg);
	}
	.faq__item summary:focus-visible {
		outline: none;
		box-shadow: var(--ring);
		border-radius: var(--radius-sm);
	}

	/* ---------- Slot ---------- */
	.final .narrow {
		display: grid;
		justify-items: center;
	}
	.final__name {
		margin: 0 0 var(--space-2);
		font-size: clamp(56px, 8vw, 96px);
		font-weight: 900;
		line-height: 1;
		color: var(--yellow-500);
		text-shadow: 4px 4px 0 var(--green-900);
	}

	/* ---------- Responsive ---------- */
	@media (max-width: 900px) {
		.split,
		.split--text-first,
		.fit,
		.offers,
		.quotes,
		.case__split {
			grid-template-columns: minmax(0, 1fr);
		}
		.split__photo {
			max-width: 340px;
		}
		/* Header: foto bovenaan over de volle breedte, onderkant vloeit weg in het groen */
		.hero {
			display: block;
			min-height: 0;
		}
		.hero__photo {
			position: relative;
			left: 0;
			aspect-ratio: auto;
			width: 100%;
			height: min(105vw, 500px);
		}
		.hero__photo img {
			object-position: 60% 30%;
			mask-image: linear-gradient(to bottom, #000 60%, transparent 100%);
		}
		.hero__inner {
			grid-template-columns: minmax(0, 1fr);
			margin-top: -72px;
			padding-top: 0;
		}
		.hero__copy {
			grid-column: 1;
		}
	}
	@media (max-width: 480px) {
		:global(.offer) {
			padding: var(--space-6) !important;
		}
	}
</style>
