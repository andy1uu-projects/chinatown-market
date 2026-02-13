export type Category = {
  id: string;
  label: string;
};

export const categories: Category[] = [
  { id: "", label: "All Products" },
  { id: "beauty", label: "Beauty" },

  { id: "drinks", label: "Drinks" },
  { id: "electronics", label: "Electronics" },

  { id: "food", label: "Food" },

  { id: "health", label: "Health" },
  { id: "household", label: "Household" },
  { id: "snacks", label: "Snacks" },

  { id: "other", label: "Other" },
];
