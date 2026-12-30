import api from './api';

const DEFAULT_CATALOG_PARAMS = {
  page: 1,
  limit: 12,
  search: '',
  category: '',
  status: 'available',
  sort: 'newest',
};
const PREFETCH_TTL_MS = 30_000;
// Short-lived cache/dedup for the default public catalog page so Home and
// CatalogLayout can start GET /items in parallel with /auth/me.
let defaultCatalogCache = null; // { promise, expiresAt }

const isDefaultCatalogParams = (params = {}) =>
  params.page === 1 &&
  params.limit === 12 &&
  (params.search ?? '') === '' &&
  (params.category ?? '') === '' &&
  params.status === 'available' &&
  params.sort === 'newest';

const clearDefaultCatalogCache = () => {
  defaultCatalogCache = null;
};

/**
 * Prefetch (or reuse an in-flight / fresh) default public catalog request.
 */
export const prefetchDefaultCatalog = () => {
  if (defaultCatalogCache && Date.now() < defaultCatalogCache.expiresAt) {
    return defaultCatalogCache.promise;
  }

  const promise = api.get('/items', { params: DEFAULT_CATALOG_PARAMS });
  const entry = { promise, expiresAt: Infinity };
  defaultCatalogCache = entry;

  promise.then(
    () => {
      if (defaultCatalogCache === entry) {
        entry.expiresAt = Date.now() + PREFETCH_TTL_MS;
      }
    },
    () => {
      if (defaultCatalogCache === entry) {
        defaultCatalogCache = null;
      }
    }
  );

  return promise;
};

/**
 * Fetch paginated, filtered item list.
 */
export const fetchItems = (params = {}) => {
  if (isDefaultCatalogParams(params)) {
    return prefetchDefaultCatalog();
  }
  return api.get('/items', { params });
};

/**
 * Fetch a single item by ID.
 */
export const fetchItemById = (id) => {
  return api.get(`/items/${id}`);
};

/**
 * Create a new item with optional image uploads.
 * @param {FormData} formData - multipart/form-data
 */
export const createItem = (formData) => {
  return api.post('/items', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then((res) => {
    clearDefaultCatalogCache();
    return res;
  });
};

/**
 * Update an item. Accepts FormData for optional image uploads.
 * @param {string} id
 * @param {FormData} formData
 */
export const updateItem = (id, formData) => {
  return api.patch(`/items/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then((res) => {
    clearDefaultCatalogCache();
    return res;
  });
};

/**
 * Delete an item by ID.
 */
export const deleteItem = (id) => {
  return api.delete(`/items/${id}`).then((res) => {
    clearDefaultCatalogCache();
    return res;
  });
};
