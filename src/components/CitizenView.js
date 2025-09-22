import React, { useState } from "react";

function recommend(claim) {
  // simple rule-based recommendation (demo)
  if (claim.Status === "Approved") return "Livelihood Support Scheme";
  if (claim.Status === "Rejected") return "Resubmission with missing docs";
  return "Awaiting verification";
}

export default function CitizenView({ claims }) {
  const [id, setId] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    const c = claims.find(x => x.Claim_ID === id);
    setResult(c || { notFound: true });
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h5>Citizen View — Track Claim</h5>
        <div className="d-flex gap-2">
          <input className="form-control" value={id} onChange={(e)=>setId(e.target.value)} placeholder="Enter Claim_ID (e.g. C001)" />
          <button className="btn btn-primary" onClick={handleSearch}>Check</button>
        </div>

        <div className="mt-3">
          {result && result.notFound && <div className="alert alert-warning">Claim not found</div>}
          {result && !result.notFound && (
            <div>
              <h6>Claim Details</h6>
              <p><b>ID:</b> {result.Claim_ID}</p>
              <p><b>Claimant:</b> {result.Claimant_Name}</p>
              <p><b>Status:</b> {result.Status}</p>
              <p><b>District:</b> {result.District} | <b>Village:</b> {result.Village}</p>
              <p><b>Recommendation:</b> {recommend(result)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
