import { Input } from "@/components/ui/input";
import { useDebounce } from "@/features/base/hooks/useDebounce";
import { usePagination } from "@/features/base/hooks/usePagination";
import { useEffect, useState } from "react";

const SearchInput = () => {
  const { search, setSearch } = usePagination();
  const [searchValue, setSearchValue] = useState(search);
  const debouncedSearch = useDebounce(searchValue, 500);

  useEffect(() => {
    if (debouncedSearch !== search) {
      setSearch(debouncedSearch);
    }
  }, [debouncedSearch, search, setSearch]);

  return (
    <Input
      value={searchValue}
      onChange={(e) => setSearchValue(e.target.value)}
      placeholder="Search..."
    />
  );
};

export default SearchInput;
