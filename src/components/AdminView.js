import React, { useState, useMemo } from "react";
import { exporttoCSV, exporttoPDF } from "../utils/exportutils";

export default function AdminView({ claims, setClaims }) {
  const [district, setDistrict] = useState("All");
  const [status, setStatus] = useState("All");

  const districts = Array.from(new Set(claims.map(c => c.District)));
  const statuses = Array.from(new Set(claims.map(c => c.Status)));

  const filtered = useMemo(() => {
    return claims.filter(c => (district === "All" || c.District === district)
                            && (status === "All" || c.Status === status));
  }, [claims, district, status]);

  return (
    <div className="card">
      <div className="card-body">
        <h5>Admin — Claims</h5>
        <div className="mb-2 d-flex gap-2">
          <select className="form-select" value={district} onChange={e=>setDistrict(e.target.value)}>
            <option>All</option>
            {districts.map(d => <option key={d}>{d}</option>)}
          </select>
          <select className="form-select" value={status} onChange={e=>setStatus(e.target.value)}>
            <option>All</option>
            {statuses.map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-outline-secondary" onClick={()=>exportCSV("claims_export.csv", filtered)}>Export CSV</button>
          <button className="btn btn-outline-secondary" onClick={()=>exportPDF("Claims Report", filtered)}>Export PDF</button>
        </div>

        <div style={{maxHeight: "50vh", overflow:"auto"}}>
          <table className="table table-sm">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Type</th><th>Area</th><th>District</th><th>Status</th></tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.Claim_ID}>
                  <td>{c.Claim_ID}</td>
                  <td>{c.Claimant_Name}</td>
                  <td>{c.Claim_Type}</td>
                  <td>{c.Area}</td>
                  <td>{c.District}</td>
                  <td>{c.Status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
