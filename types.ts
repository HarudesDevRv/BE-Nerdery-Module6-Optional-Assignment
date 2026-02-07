export type sorting = "ASC" | "DESC";

export type wishlistItem = {
  readonly id: string;
  name: string;
  price: number;
  stock: number;
  store: string;
  readonly createdAt: string;
  updatedAt: string;
};

export type wishlistItemCreateInput = {
  name: string;
  price: number;
  stock: number | null;
  store: string;
};

export type wishlist = {
  items: wishlistItem[];
};

export type itemPayload = {
  errors: string[] | null;
  item: wishlistItem | null;
};

export type deleteItemPayload = {
  errors: string[] | null;
  id: string | null;
};

export type getWishlistParams = {
  filter: string;
  sort: null | sorting;
  count: null | number;
  offset: null | number;
};

export type wishlistSummary = {
  mostExpensiveItem: string;
  averagePrice: number;
  totalCost: number;
  itemNumber: number;
};
