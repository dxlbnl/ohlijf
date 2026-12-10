import { superValidate } from 'sveltekit-superforms';
import { zod4 as zod } from 'sveltekit-superforms/adapters';
import { fail } from '@sveltejs/kit';
import { interesseFormSchema } from '$lib/forms';
import { addOrUpdateContact } from '$lib/systeme';

import type { Actions, PageServerLoad } from './$types';

// Sales page without menu (salespage). For now people can only join the interest list
// (Systeme.io tag `interesselijst`, 2344841); they get the pre-sale discount first.
export const load: PageServerLoad = async () => {
	return { salespage: true, form: await superValidate(zod(interesseFormSchema)) };
};

export const actions: Actions = {
	async default({ request }) {
		const form = await superValidate(request, zod(interesseFormSchema));

		if (!form.valid) {
			return fail(400, { form });
		}

		try {
			await addOrUpdateContact({
				email: form.data.email,
				name: form.data.name,
				tags: ['interesselijst']
			});
		} catch (e) {
			console.error('Failed to add contact:', e);
		}

		return { form };
	}
};
