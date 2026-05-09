import { useState } from "react";

const useTableQuery = (initialSortBy = "createdAt") => {
  const [sortBy, setSortBy] = useState(initialSortBy);
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);

  const toggleSort = (key) => {
    if (sortBy === key) setSortOrder((p) => (p === "asc" ? "desc" : "asc"));
    else {
      setSortBy(key);
      setSortOrder("asc");
    }
  };

  return { sortBy, sortOrder, page, setPage, toggleSort };
};

export default useTableQuery;
