export type CatalogColumns = 1 | 2;

const STORAGE_KEY = 'gonzalez-catalog-columns';

export const DEFAULT_CATALOG_COLUMNS: CatalogColumns = 2;

export const readCatalogColumns = (): CatalogColumns => {
	try {
		const stored = Number(localStorage.getItem(STORAGE_KEY));

		return stored === 1 || stored === 2 ? stored : DEFAULT_CATALOG_COLUMNS;
	} catch {
		return DEFAULT_CATALOG_COLUMNS;
	}
};

export const saveCatalogColumns = (columns: CatalogColumns) => {
	try {
		localStorage.setItem(STORAGE_KEY, String(columns));
	} catch {
		return;
	}
};
