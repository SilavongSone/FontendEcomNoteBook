import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Category } from "@/types/category";

interface SearchFillterProps {
  categories: Category[];
}

const SearchFillter: React.FC<SearchFillterProps> = ({ categories }) => {
  return (
    <section className="border-b bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search notebooks..." className="pl-10" />
          </div>

          {/* Category Badges */}
          <div className="flex gap-2 flex-wrap">
            {categories.length === 0 ? (
              <Badge variant="secondary">All</Badge>
            ) : (
              categories.map((cat) => (
                <Badge
                  key={cat.id}
                  variant="outline"
                  className="cursor-pointer hover:bg-secondary transition-colors"
                >
                  {cat.name}
                </Badge>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchFillter;
