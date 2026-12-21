import type { PageServerLoad } from './$types';

// Sales page without menu (salespage). During the pre-sale the order button goes to Systeme.io.
export const load: PageServerLoad = async () => {
	return { salespage: true };
};
