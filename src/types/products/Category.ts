export type Category = {
  id: string;
  label: string;
};

export const categories: Category[] = [
  { id: "", label: "All Products" },
  { id: "drinks", label: "Drinks" },
  { id: "electronics", label: "Electronics" },
  { id: "groceries", label: "Groceries" },
  { id: "health", label: "Health" },
  { id: "household", label: "Household" },
  { id: "snacks", label: "Snacks" },
  { id: "other", label: "Other" },
];
