import Papa from "papaparse";

// Load claims CSV from public folder
export function loadClaims() {
  return new Promise((resolve, reject) => {
    Papa.parse("/mock_claims.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: function(results) {
        // convert some fields to numbers & sanitize
        const rows = results.data.map(r => ({
          Claim_ID: r.Claim_ID || r.ClaimId || r.id,
          Claimant_Name: r.Claimant_Name || r.name || "",
          Claim_Type: r.Claim_Type || r.claim_type || "Land",
          Docs_Submitted: Number(r["Docs_Submitted"] || r.docs || 0),
          Area: Number(r["Area (hectares)"] || r.area || r.Area || 0),
          District: r.District || r.district || "Unknown",
          Village: r.Village || r.village || "Unknown",
          Status: r.Status || "Pending",
          Submission_Date: r.Submission_Date || ""
        }));
        resolve(rows);
      },
      error: function(err) {
        reject(err);
      }
    });
  });
}

// load geojson helper
export async function loadGeoJSON(path) {
  const resp = await fetch(path);
  return await resp.json();
}
