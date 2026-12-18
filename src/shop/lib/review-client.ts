const CLIENT_ID_STORAGE_KEY = 'gp_review_client_id';
const SUBMITTED_STORAGE_KEY = 'gp_review_submitted';

const UUID_PATTERN =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

let memoryClientId: string | null = null;
let memorySubmitted = false;

const createClientId = () => {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}

	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
		const random = (Math.random() * 16) | 0;
		const value = char === 'x' ? random : (random & 0x3) | 0x8;
		return value.toString(16);
	});
};

export const getReviewClientId = (): string => {
	try {
		const stored = localStorage.getItem(CLIENT_ID_STORAGE_KEY);

		if (stored && UUID_PATTERN.test(stored)) {
			memoryClientId = stored;
			return stored;
		}

		const created = createClientId();
		localStorage.setItem(CLIENT_ID_STORAGE_KEY, created);
		memoryClientId = created;
		return created;
	} catch {
		if (!memoryClientId) memoryClientId = createClientId();
		return memoryClientId;
	}
};

export const hasSubmittedReview = (): boolean => {
	if (memorySubmitted) return true;

	try {
		const stored = localStorage.getItem(SUBMITTED_STORAGE_KEY) === '1';
		if (stored) memorySubmitted = true;
		return stored;
	} catch {
		return memorySubmitted;
	}
};

export const markReviewSubmitted = (): void => {
	memorySubmitted = true;

	try {
		localStorage.setItem(SUBMITTED_STORAGE_KEY, '1');
	} catch {
		// The in-memory flag still covers the current session.
	}
};
