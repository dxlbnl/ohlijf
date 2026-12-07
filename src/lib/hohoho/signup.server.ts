import { superValidate } from 'sveltekit-superforms';
import { zod4 as zod } from 'sveltekit-superforms/adapters';
import { fail } from '@sveltejs/kit';
import { signupFormSchema } from '$lib/forms';
import { addOrUpdateContact } from '$lib/systeme';

import type { Actions } from '@sveltejs/kit';

// Shared by /hohoho and /bedankt-hohoho (both render HohohoChallenge).
// No menu on these pages, like the sales pages.
export const hohohoLoad = async () => {
	return { salespage: true, form: await superValidate(zod(signupFormSchema)) };
};

export const hohohoActions = {
	async default({ request }) {
		const form = await superValidate(request, zod(signupFormSchema));

		if (!form.valid) {
			return fail(400, { form });
		}

		try {
			await addOrUpdateContact({
				email: form.data.email,
				name: form.data.name,
				tags: ['nieuwsbrief', 'hohoho']
			});
		} catch (e) {
			console.error('Failed to add contact:', e);
		}

		return { form };
	}
} satisfies Actions;
