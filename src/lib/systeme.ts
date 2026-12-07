import { SYSTEME_API_KEY } from '$env/static/private';
import { env } from '$env/dynamic/private';

// Set SYSTEME_MOCK=true (e.g. in a local .env) to log contacts instead of calling Systeme.io.
const mockSysteme = env.SYSTEME_MOCK === 'true';

export type Tag =
	| 'interesse'
	| 'nieuwsbrief'
	| 'MBS'
	| 'Geen MBS'
	| 'Vermoeidheid'
	| 'Pijn'
	| 'Anders'
	| 'meditatie-veilig anders'
	| 'hohoho'
	| 'interesselijst';

const tagMap: Record<Tag, number> = {
	nieuwsbrief: 1076903,
	interesse: 1151851,
	MBS: 868210,
	'Geen MBS': 868215,
	Vermoeidheid: 868216,
	Pijn: 868217,
	Anders: 868214,
	'meditatie-veilig anders': 2289936,
	hohoho: 2311439,
	interesselijst: 2344841
};

type ContactField = {
	fieldName?: string;
	slug: string;
	value: string;
};
type Contact = {
	id: number;
	email: string;
	fields: ContactField[];
	tags: {
		id: number;
		name: string;
	}[];
};

const getContact = async (email: string): Promise<Contact | null> => {
	const response = await fetch(
		`https://api.systeme.io/api/contacts?${new URLSearchParams({
			email
		})}`,
		{
			headers: {
				accept: 'application/json',
				'X-API-Key': SYSTEME_API_KEY
			}
		}
	);

	if (!response.ok) {
		throw new Error('Failed getting contact');
	}

	const data = await response.json();
	if (data.items) {
		return data.items.at(0) as Contact;
	}

	return null;
};

const createContact = async (email: string, fields: ContactField[]): Promise<Contact> => {
	const response = await fetch(`https://api.systeme.io/api/contacts`, {
		method: 'POST',
		headers: {
			accept: 'application/json',
			'content-type': 'application/json',
			'X-API-Key': SYSTEME_API_KEY
		},
		body: JSON.stringify({
			email,
			fields
		})
	});

	if (!response.ok) {
		throw new Error('Failed creating contact');
	}
	const contact: Contact = await response.json();

	return contact;
};

const updateContact = async (id: number, fields: ContactField[]) =>
	fetch(`https://api.systeme.io/api/contacts/${id}`, {
		method: 'PATCH',
		headers: {
			accept: 'application/json',
			'content-type': 'application/merge-patch+json',
			'X-API-Key': SYSTEME_API_KEY
		},
		body: JSON.stringify({
			fields
		})
	});

const addTag = async (id: number, tagId: number) =>
	fetch(`https://api.systeme.io/api/contacts/${id}/tags`, {
		method: 'POST',
		headers: {
			accept: 'application/json',
			'content-type': 'application/json',
			'X-API-Key': SYSTEME_API_KEY
		},
		body: JSON.stringify({
			tagId
		})
	});

type Props = {
	email: string;
	tags: Tag[];
	name?: string;
};
export const addOrUpdateContact = async ({ email, tags, name }: Props) => {
	if (mockSysteme) {
		console.log('[systeme mock] Would add or update contact', { email, tags, name });
		return;
	}

	console.log('Adding or updating contact', email, 'with', tags, name);

	const contact = await getContact(email);
	console.log('Found contact:', contact);

	const fields: ContactField[] | null = name
		? [
				{
					slug: 'first_name',
					value: name
				}
			]
		: null;

	// Tags without an ID yet (0) are skipped instead of sent to Systeme.io.
	const newTagIds = new Set(tags.map((tag) => tagMap[tag]).filter((id) => id > 0));

	if (contact) {
		console.log('Updating contact', contact.email, 'with fields', fields);
		if (fields) {
			const res = await updateContact(contact.id, fields);

			if (!res.ok) console.log(await res.text());
		}

		const currentTagIds = new Set(contact.tags.map(({ id }) => id));

		currentTagIds.forEach((tag) => newTagIds.delete(tag));

		for (let tagId of newTagIds) {
			console.log('\tAdding tag', tagId);
			const res = await addTag(contact.id, tagId);
			if (!res.ok) console.log(await res.text());
		}
	} else {
		const contact = await createContact(email, fields ?? []);
		console.log('Creating contact', contact.email, 'with fields', fields);
		console.log('Created contact', contact);

		for (let tagId of newTagIds) {
			console.log('\tAdding tag', tagId);
			const res = await addTag(contact.id, tagId);
			if (!res.ok) console.log(await res.text());
		}
	}
};
