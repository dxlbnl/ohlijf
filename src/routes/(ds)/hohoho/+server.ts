import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Old address of the Game Changer thank-you page; it moved to /bedankt-hohoho.
// Permanent redirect so links in mails and the Systeme.io order form keep working.
export const GET: RequestHandler = ({ url }) => {
	redirect(301, `/bedankt-hohoho${url.search}`);
};
