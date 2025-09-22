import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Container, Typography, Card, CardContent, Button, Box } from "@mui/material";

function ClaimsPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { claimId, result } = state || {};

  const schemes = [
    { name: "PM Van Dhan Yojana", desc: "Promotes tribal entrepreneurship through value addition." },
    { name: "CAMPA Fund", desc: "Supports afforestation and compensatory plantation." },
    { name: "MGNREGA", desc: "Land development and water conservation support." },
    { name: "Green India Mission", desc: "Enhancing forest cover and climate resilience." },
  ];

  let message = "";
  let color = "grey";
  if (result === "approved") {
    message = "✅ Your claim has been approved!";
    color = "green";
  } else if (result === "rejected") {
    message = "❌ Claim rejected due to duplicate land or missing documents.";
    color = "red";
  } else {
    message = "⏳ Your claim is still under verification.";
    color = "orange";
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Card sx={{ p: 3, borderLeft: `8px solid ${color}` }}>
        <CardContent>
          <Typography variant="h5">Claim ID: {claimId}</Typography>
          <Typography variant="h6" sx={{ color }}>{message}</Typography>
        </CardContent>
      </Card>

      {/* Schemes */}
      {result === "approved" && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6">Eligible Government Schemes:</Typography>
          {schemes.map((s, i) => (
            <Card key={i} sx={{ mt: 2, p: 2 }}>
              <Typography variant="subtitle1">{s.name}</Typography>
              <Typography variant="body2">{s.desc}</Typography>
            </Card>
          ))}
        </Box>
      )}

      <Box sx={{ mt: 4 }}>
        <Button variant="outlined" onClick={() => navigate("/")}>
          ← Back to Dashboard
        </Button>
      </Box>
    </Container>
  );
}

export default ClaimsPage;
