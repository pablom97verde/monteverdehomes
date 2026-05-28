import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { PropertyFilters } from "@/lib/types";

export function PropertyFilters({ filters }: { filters: PropertyFilters }) {
  return (
    <form className="grid gap-5 border border-outline-variant/10 bg-white p-6 shadow-sm dark:bg-charcoal-black md:grid-cols-2 lg:grid-cols-6">
      <Input name="q" placeholder="Search" defaultValue={filters.q} className="lg:col-span-2" />
      <Input name="location" placeholder="Location" defaultValue={filters.location} />
      <select name="type" defaultValue={filters.type || ""} className="premium-input">
        <option value="">Any type</option>
        <option value="Villa">Villa</option>
        <option value="Estate">Estate</option>
        <option value="Penthouse">Penthouse</option>
        <option value="Apartment">Apartment</option>
        <option value="Townhouse">Townhouse</option>
      </select>
      <Input name="bedrooms" placeholder="Min beds" type="number" min="0" defaultValue={filters.bedrooms} />
      <div className="flex gap-3 lg:col-span-2">
        <Input name="minPrice" placeholder="Min price" type="number" min="0" defaultValue={filters.minPrice} />
        <Input name="maxPrice" placeholder="Max price" type="number" min="0" defaultValue={filters.maxPrice} />
      </div>
      <Button className="lg:col-span-4" type="submit">
        Refine Collection
      </Button>
    </form>
  );
}
