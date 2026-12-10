import { redirect } from '@sveltejs/kit';

// De training is nu VOLUIT! (salespage op /voluit). Tijdelijke redirect, zodat het doel later kan wijzigen.
export function load() {
	redirect(307, '/voluit');
}
