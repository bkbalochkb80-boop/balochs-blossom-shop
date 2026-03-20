import { categories, type Category } from "@/lib/store-data";

interface CategoryFilterProps {
  active: Category;
  onChange: (cat: Category) => void;
}

const CategoryFilter = ({ active, onChange }: CategoryFilterProps) => (
  <div className="flex flex-wrap gap-2">
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => onChange(cat)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 active:scale-95 ${
          active === cat
            ? "bg-primary text-primary-foreground shadow-md"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/70"
        }`}
      >
        {cat}
      </button>
    ))}
  </div>
);

export default CategoryFilter;
