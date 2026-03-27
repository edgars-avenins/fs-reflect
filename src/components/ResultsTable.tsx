import { num } from "../lib/format";
import type { PhaseRow } from "../types";

function PhaseSection({
  title,
  rows,
}: {
  title: string;
  rows: PhaseRow[];
}) {
  return (
    <div className="results-section">
      <div className="results-title">{title}</div>
      <div className="results-matrix-wrap">
        <table className="results-matrix">
          <colgroup>
            <col className="col-floor" />
            <col className="col-value" />
            <col className="col-value" />
            <col className="col-value" />
          </colgroup>
          <thead>
            <tr>
              <th>Floor</th>
              <th>P Floor</th>
              <th>F Floor</th>
              <th>E Floor</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${title}-${row.floor}`}>
                <td>{row.floor}</td>
                <td>{num(row.p, 0)}</td>
                <td>{num(row.f, 0)}</td>
                <td>{num(row.e, 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ResultsTable({
  fireRows,
  mixRows,
}: {
  fireRows: PhaseRow[];
  mixRows: PhaseRow[];
}) {
  return (
    <div className="panel table-panel">
      <PhaseSection title="Fire Stacks" rows={fireRows} />
      <PhaseSection title="Mix" rows={mixRows} />
    </div>
  );
}