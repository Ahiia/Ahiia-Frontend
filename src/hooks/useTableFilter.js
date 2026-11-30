import { useMemo, useState } from "react";

const NONE = [];

// Client-side search + status filter (+ optional extra field filters) for admin tables.
// `searchFields` lists the row keys the search box matches against.
// `filterKeys` lists extra row keys with their own dropdown, e.g. ["type"].
export default function useTableFilter(rows = NONE, searchFields = NONE, filterKeys = NONE) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [extraValues, setExtraValues] = useState({});

  const statusOptions = useMemo(() => [...new Set(rows.map((r) => r.status))], [rows]);
  const extraOptions = useMemo(
    () => Object.fromEntries(filterKeys.map((key) => [key, [...new Set(rows.map((r) => r[key]))]])),
    [rows, filterKeys]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (row) =>
        (!status || row.status === status) &&
        filterKeys.every((key) => !extraValues[key] || row[key] === extraValues[key]) &&
        (!q || searchFields.some((field) => String(row[field] ?? "").toLowerCase().includes(q)))
    );
  }, [rows, query, status, extraValues, searchFields, filterKeys]);

  const hasQuery = Boolean(query.trim());
  const filterCount = (status ? 1 : 0) + filterKeys.filter((key) => extraValues[key]).length;
  const hasStatus = filterCount > 0; // any dropdown filter is active
  const isFiltered = hasQuery || hasStatus;

  const setExtraValue = (key, value) => setExtraValues((v) => ({ ...v, [key]: value }));
  const clear = () => {
    setQuery("");
    setStatus("");
    setExtraValues({});
  };

  return {
    query, setQuery, status, setStatus, statusOptions, filtered,
    extraValues, setExtraValue, extraOptions,
    hasQuery, hasStatus, filterCount, isFiltered, clear,
  };
}
