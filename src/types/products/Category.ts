export type Category = {
  id: string;
  label: string;
};

export const categories: Category[] = [
  { id: "", label: "All Products" },
  { id: "alcohol", label: "Alcohol" },
  { id: "beauty", label: "Beauty" },

  { id: "drinks", label: "Drinks" },
  { id: "electronics", label: "Electronics" },

  { id: "food", label: "Food" },

  { id: "health", label: "Health" },
  { id: "household", label: "Household" },
  { id: "tobacco", label: "Tobacco" },
  { id: "snacks", label: "Snacks" },

  { id: "other", label: "Other" },
];
