"use client";
import { parseAsInteger, parseAsString, useQueryState } from "nuqs";
import { useMemo } from "react";
export const usePagination = () => {
  const [search, setSearch] = useQueryState(
    "search",
    parseAsString.withDefault("").withOptions({ clearOnDefault: true })
  );
  const [page, setPage] = useQueryState(
    "page",
    parseAsInteger.withDefault(1).withOptions({ clearOnDefault: true })
  );
  const [page_size, setPageSize] = useQueryState(
    "page_size",
    parseAsInteger.withDefault(20).withOptions({ clearOnDefault: true })
  );

  const query = useMemo(() => {
    return {
      search,
      page,
      page_size,
    };
  }, [search, page, page_size]);

  return {
    search,
    setSearch,
    page,
    setPage,
    page_size,
    setPageSize,
    query,
  };
};
