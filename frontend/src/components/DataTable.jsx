const DataTable = ({ columns, data, sortBy, sortOrder, onSort }) => (
  <div className="overflow-x-auto rounded-xl border bg-white">
    <table className="min-w-full text-sm">
      <thead className="bg-slate-100">
        <tr>
          {columns.map((col) => (
            <th key={col.key} className="px-4 py-3 text-left font-semibold">
              <button onClick={() => onSort?.(col.key)} className="flex items-center gap-1">
                {col.label}
                {sortBy === col.key ? (sortOrder === "asc" ? "↑" : "↓") : ""}
              </button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={row.id || idx} className="border-t">
            {columns.map((col) => (
              <td key={col.key} className="px-4 py-3">
                {col.render ? col.render(row) : row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default DataTable;
