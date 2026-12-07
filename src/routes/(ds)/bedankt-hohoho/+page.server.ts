// The challenge's load and signup action live in $lib/hohoho, shared with /hohoho.
import { hohohoActions, hohohoLoad } from '$lib/hohoho/signup.server';

export const load = hohohoLoad;
export const actions = hohohoActions;
