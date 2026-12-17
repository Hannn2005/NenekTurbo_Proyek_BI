import { useMemo, useState, useRef, useEffect } from "react";
import Card from "./Card";
import useData from "../hooks/useData";

export default function FilterBar({ multiple = true }) {
  const { data, filters, setFilters } = useData();
  const [openGenre, setOpenGenre] = useState(false);
  const dropdownRef = useRef(null);

  const from = filters.range?.[0] ?? data.yearMin;
  const to = filters.range?.[1] ?? data.yearMax;
  const allGenres = useMemo(() => [...new Set(data.yg.map((d) => d.g))].sort(), [data]);

  const setRange = (r) => setFilters((f) => ({ ...f, range: r }));

 
  useEffect(() => {
    if (!multiple && filters.genres.length > 1) {
      setFilters((f) => ({ ...f, genres: [f.genres[0]] }));
    }
  }, [multiple, filters.genres, setFilters]);

  const handleSelectGenre = (genre) => {
    if (!multiple) {
     
      setFilters((f) => ({
        ...f,
        genres: f.genres[0] === genre ? [] : [genre],
      }));
      setOpenGenre(false);
      return;
    }

   
    setFilters((f) => {
      const exists = f.genres.includes(genre);
      const next = exists ? f.genres.filter((g) => g !== genre) : [...f.genres, genre];
      return { ...f, genres: next };
    });
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenGenre(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const hasActiveFilter = filters.range !== null || filters.genres.length > 0;

  return (
    <Card className="mb-4">
      <div className="flex flex-wrap md:flex-nowrap items-center gap-4 text-sm">
     
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-medium text-slate-600">Tahun</span>
          <input
            type="number"
            className="w-20 rounded-md border border-slate-200 px-2.5 py-1.5 text-slate-700 focus:border-indigo-500 focus:outline-none"
            value={from}
            min={data.yearMin}
            max={to}
            onChange={(e) => setRange([Number(e.target.value), to])}
          />
          <span className="text-slate-400">–</span>
          <input
            type="number"
            className="w-20 rounded-md border border-slate-200 px-2.5 py-1.5 text-slate-700 focus:border-indigo-500 focus:outline-none"
            value={to}
            min={from}
            max={data.yearMax}
            onChange={(e) => setRange([from, Number(e.target.value)])}
          />
        </div>

    
        <div className="hidden md:block h-6 w-px bg-slate-200 shrink-0" />

        <div className="relative shrink-0" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setOpenGenre((prev) => !prev)}
            className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50 focus:border-indigo-500 focus:outline-none"
          >
            <span className="font-medium text-slate-600">Genre</span>
            {filters.genres.length > 0 ? (
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold">
                {multiple ? `${filters.genres.length} dipilih` : filters.genres[0]}
              </span>
            ) : (
              <span className="text-slate-400">Semua</span>
            )}
            <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {openGenre && (
            <div className="absolute left-0 z-20 mt-2 w-56 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
              <div className="max-h-60 overflow-y-auto space-y-1">
                {!multiple && (
                  <button
                    type="button"
                    onClick={() => {
                      setFilters((f) => ({ ...f, genres: [] }));
                      setOpenGenre(false);
                    }}
                    className={`flex w-full items-center rounded px-2 py-1.5 text-left text-sm ${
                      filters.genres.length === 0
                        ? "bg-indigo-50 font-semibold"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    Semua genre
                  </button>
                )}

                {allGenres.map((g) => {
                  const checked = filters.genres.includes(g);
                  return (
                    <label
                      key={g}
                      onClick={!multiple ? () => handleSelectGenre(g) : undefined}
                      className={`flex cursor-pointer items-center gap-2.5 rounded px-2 py-1.5 text-sm ${
                        !multiple && checked
                          ? "bg-indigo-50 font-semibold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {multiple && (
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleSelectGenre(g)}
                          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                      )}
                      <span className="truncate">{g}</span>
                    </label>
                  );
                })}
              </div>

              {multiple && filters.genres.length > 0 && (
                <div className="mt-2 border-t border-slate-100 pt-1.5 text-right">
                  <button
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, genres: [] }))}
                    className="text-xs font-bold hover:text-slate-500"
                  >
                    Hapus pilihan genre
                  </button>
                </div>
              )}
            </div>
          )}
        </div>


        <button
          type="button"
          disabled={!hasActiveFilter}
          onClick={() => setFilters({ range: null, genres: [] })}
          className={`ml-auto shrink-0 rounded-md px-3 py-1.5 font-medium transition ${
            hasActiveFilter
              ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
              : "cursor-not-allowed bg-slate-50 text-slate-300"
          }`}
        >
          Reset
        </button>
      </div>
    </Card>
  );
}
