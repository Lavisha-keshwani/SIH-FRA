import React, { useState } from "react";
import {
  Container, Typography, Button, Grid, Card, CardContent,
  TextField, Box
} from "@mui/material";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend,
} from "chart.js";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, Polygon } from "react-leaflet";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Dashboard() {
  const [claimId, setClaimId] = useState("");
  const [mapOpen, setMapOpen] = useState(false);
  const navigate = useNavigate();

  // Dashboard stats
  const stats = { total: 300, approved: 134, pending: 113, processing: 12 };

  // Chart Data
  const chartData = {
    labels: ["Approved", "Pending", "Rejected"],
    datasets: [
      {
        label: "Claims",
        data: [134, 113, 53],
        backgroundColor: ["#4caf50", "#ff9800", "#f44336"],
        borderRadius: 6,
      },
    ],
  };

  // === Realistic MP Data ===
  const districts = [
    { name: "Bhopal", coords: [[23.3, 77.2], [23.4, 77.6], [23.2, 77.5]] },
    { name: "Indore", coords: [[22.7, 75.7], [22.8, 76.0], [22.6, 75.9]] },
    { name: "Jabalpur", coords: [[23.1, 79.8], [23.2, 80.0], [23.0, 79.9]] },
    { name: "Gwalior", coords: [[26.2, 78.1], [26.3, 78.3], [26.1, 78.2]] },
    { name: "Ujjain", coords: [[23.2, 75.7], [23.3, 75.9], [23.1, 75.8]] },
    { name: "Satna", coords: [[24.6, 80.8], [24.7, 80.9], [24.5, 80.7]] },
    { name: "Rewa", coords: [[24.5, 81.3], [24.6, 81.4], [24.4, 81.2]] },
    { name: "Chhindwara", coords: [[22.0, 79.0], [22.1, 79.2], [21.9, 79.1]] },
    { name: "Sagar", coords: [[23.8, 78.7], [23.9, 78.9], [23.7, 78.8]] },
    { name: "Dhar", coords: [[22.6, 75.2], [22.7, 75.4], [22.5, 75.3]] },
    // ... add remaining MP districts with coords or import full GeoJSON
  ];

  const waterBodies = [
    { name: "Upper Lake (Bhopal)", position: [23.25, 77.40] },
    { name: "Lower Lake (Bhopal)", position: [23.24, 77.41] },
    { name: "Tawa Reservoir", position: [22.47, 77.73] },
    { name: "Gandhi Sagar Dam", position: [24.65, 75.5] },
    { name: "Bargi Dam", position: [22.98, 79.87] },
    { name: "Indira Sagar Reservoir", position: [22.04, 76.47] },
    { name: "Bansagar Dam", position: [24.11, 81.28] },
    { name: "Rajghat Dam", position: [24.05, 78.85] },
    { name: "Sagar Lake", position: [23.84, 78.75] },
    { name: "Kerwa Dam", position: [23.19, 77.29] },
    // ~20 more possible
  ];

  const forests = [
    { name: "Kanha Tiger Reserve", position: [22.33, 80.61] },
    { name: "Pench National Park", position: [21.73, 79.31] },
    { name: "Satpura National Park", position: [22.5, 78.35] },
    { name: "Bandhavgarh National Park", position: [23.69, 81.0] },
    { name: "Panna Tiger Reserve", position: [24.58, 80.08] },
    { name: "Sanjay Dubri Tiger Reserve", position: [24.3, 82.2] },
    { name: "Ratapani Wildlife Sanctuary", position: [23.3, 77.6] },
    { name: "Nauradehi Wildlife Sanctuary", position: [23.3, 79.0] },
    { name: "Bagdara Sanctuary", position: [24.1, 81.6] },
    { name: "Kuno National Park", position: [25.33, 77.2] },
    // ~20 more possible
  ];

  // Handle claim check → redirect with state
  const handleClaimCheck = () => {
    if (!claimId) return;
    const outcomes = ["approved", "rejected", "pending"];
    const result = outcomes[Math.floor(Math.random() * outcomes.length)];
    navigate("/claims", { state: { claimId, result } });
  };

  return (
    <Container maxWidth="lg" sx={{ padding: 4 }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#2e7d32" }}
      >
        🌿 VanMitra — FRA Monitoring Dashboard
      </Typography>

      {/* Map toggle */}
      <Button
        variant="contained"
        color="success"
        onClick={() => setMapOpen(!mapOpen)}
        sx={{ mb: 3, borderRadius: "20px", px: 3 }}
      >
        {mapOpen ? "Hide Map" : "Open Map"}
      </Button>

      {mapOpen && (
        <Box sx={{ height: "500px", mb: 4, borderRadius: "12px", overflow: "hidden", boxShadow: 3 }}>
          <MapContainer
            center={[23.5, 78.5]}
            zoom={6}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />

            {districts.map((d, i) => (
              <Polygon
                key={i}
                positions={d.coords}
                pathOptions={{ color: "black", weight: 1 }}
              >
                <Popup>🏢 {d.name} District</Popup>
              </Polygon>
            ))}

            {waterBodies.map((w, i) => (
              <Marker key={i} position={w.position}>
                <Popup>💧 {w.name}</Popup>
              </Marker>
            ))}

            {forests.map((f, i) => (
              <Marker key={i} position={f.position}>
                <Popup>🌲 {f.name}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </Box>
      )}

      {/* Stats */}
      <Grid container spacing={3}>
        {[
          { label: "Total Claims", value: stats.total, color: "#e8f5e9" },
          {
            label: "% Approved",
            value: ((stats.approved / stats.total) * 100).toFixed(1) + "%",
            color: "#e3f2fd",
          },
          {
            label: "% Pending",
            value: ((stats.pending / stats.total) * 100).toFixed(1) + "%",
            color: "#fff3e0",
          },
          {
            label: "Avg. Processing",
            value: stats.processing + " days",
            color: "#fce4ec",
          },
        ].map((s, i) => (
          <Grid item xs={12} md={3} key={i}>
            <Card
              sx={{
                bgcolor: s.color,
                borderRadius: "16px",
                textAlign: "center",
                boxShadow: 2,
              }}
            >
              <CardContent>
                <Typography variant="h6">{s.label}</Typography>
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                  {s.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Chart */}
      <Box sx={{ mt: 4, bgcolor: "#fafafa", p: 3, borderRadius: "12px", boxShadow: 2 }}>
        <Typography variant="h6" gutterBottom>📊 Claims Distribution</Typography>
        <Bar data={chartData} />
      </Box>

      {/* Claim Tracker */}
      <Box sx={{ mt: 4, p: 3, border: "1px solid #ddd", borderRadius: "12px", boxShadow: 1 }}>
        <Typography variant="h6" gutterBottom>
          Citizen View — Track Claim
        </Typography>
        <TextField
          label="Enter Claim ID"
          variant="outlined"
          size="small"
          value={claimId}
          onChange={(e) => setClaimId(e.target.value)}
          sx={{ mr: 2 }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleClaimCheck}
          sx={{ borderRadius: "20px", px: 3 }}
        >
          Check
        </Button>
      </Box>
    </Container>
  );
}

export default Dashboard;
