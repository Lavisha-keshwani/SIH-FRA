// // import React, { useState } from "react";
// // import {
// //   Container,
// //   Typography,
// //   Button,
// //   Grid,
// //   Card,
// //   CardContent,
// //   TextField,
// //   Box,
// // } from "@mui/material";
// // import { Bar } from "react-chartjs-2";
// // import {
// //   Chart as ChartJS,
// //   CategoryScale,
// //   LinearScale,
// //   BarElement,
// //   Title,
// //   Tooltip,
// //   Legend,
// // } from "chart.js";
// // import "leaflet/dist/leaflet.css";
// // import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

// // // ✅ Register Chart.js components
// // ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// // function App() {
// //   const [claimId, setClaimId] = useState("");
// //   const [mapOpen, setMapOpen] = useState(false);

// //   // Mock dashboard data
// //   const stats = {
// //     total: 300,
// //     approved: 134,
// //     pending: 113,
// //     processing: 12,
// //   };

// //   // Chart Data
// //   const chartData = {
// //     labels: ["Approved", "Pending", "Rejected"],
// //     datasets: [
// //       {
// //         label: "Claims",
// //         data: [134, 113, 53],
// //         backgroundColor: ["#4caf50", "#ff9800", "#f44336"],
// //       },
// //     ],
// //   };

// //   return (
// //     <Container maxWidth="lg" sx={{ padding: 4 }}>
// //       <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
// //         🌿 VanMitra — FRA Monitoring Dashboard
// //       </Typography>

// //       {/* Button to Open Map */}
// //       <Button
// //         variant="contained"
// //         color="success"
// //         onClick={() => setMapOpen(!mapOpen)}
// //         sx={{ mb: 3 }}
// //       >
// //         {mapOpen ? "Hide Map" : "Open Map"}
// //       </Button>

// //       {/* Map Section */}
// //       {mapOpen && (
// //         <Box sx={{ height: "400px", mb: 4 }}>
// //           <MapContainer
// //             center={[23.5, 78.5]}
// //             zoom={5}
// //             style={{ height: "100%", width: "100%" }}
// //           >
// //             <TileLayer
// //               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
// //               attribution="&copy; OpenStreetMap contributors"
// //             />

// //             {/* Example Markers */}
// //             <Marker position={[23.2, 77.4]}>
// //               <Popup>
// //                 Bhopal Lake <br /> Water Body
// //               </Popup>
// //             </Marker>
// //             <Marker position={[24.5, 81.5]}>
// //               <Popup>
// //                 Forest Cover — Satna <br /> Dense Forest Zone
// //               </Popup>
// //             </Marker>
// //           </MapContainer>
// //         </Box>
// //       )}

// //       {/* Stats Cards */}
// //       <Grid container spacing={3}>
// //         <Grid item xs={12} md={3}>
// //           <Card sx={{ bgcolor: "#e8f5e9" }}>
// //             <CardContent>
// //               <Typography variant="h6">Total Claims</Typography>
// //               <Typography variant="h4">{stats.total}</Typography>
// //             </CardContent>
// //           </Card>
// //         </Grid>
// //         <Grid item xs={12} md={3}>
// //           <Card sx={{ bgcolor: "#e3f2fd" }}>
// //             <CardContent>
// //               <Typography variant="h6">% Approved</Typography>
// //               <Typography variant="h4">
// //                 {((stats.approved / stats.total) * 100).toFixed(1)}%
// //               </Typography>
// //             </CardContent>
// //           </Card>
// //         </Grid>
// //         <Grid item xs={12} md={3}>
// //           <Card sx={{ bgcolor: "#fff3e0" }}>
// //             <CardContent>
// //               <Typography variant="h6">% Pending</Typography>
// //               <Typography variant="h4">
// //                 {((stats.pending / stats.total) * 100).toFixed(1)}%
// //               </Typography>
// //             </CardContent>
// //           </Card>
// //         </Grid>
// //         <Grid item xs={12} md={3}>
// //           <Card sx={{ bgcolor: "#fce4ec" }}>
// //             <CardContent>
// //               <Typography variant="h6">Avg. Processing</Typography>
// //               <Typography variant="h4">{stats.processing} days</Typography>
// //             </CardContent>
// //           </Card>
// //         </Grid>
// //       </Grid>

// //       {/* Chart */}
// //       <Box sx={{ mt: 4 }}>
// //         <Typography variant="h6">Claims Distribution</Typography>
// //         <Bar data={chartData} />
// //       </Box>

// //       {/* Citizen View */}
// //       <Box sx={{ mt: 4 }}>
// //         <Typography variant="h6">Citizen View — Track Claim</Typography>
// //         <TextField
// //           label="Enter Claim ID"
// //           variant="outlined"
// //           size="small"
// //           value={claimId}
// //           onChange={(e) => setClaimId(e.target.value)}
// //           sx={{ mr: 2 }}
// //         />
// //         <Button variant="contained" color="primary">
// //           Check
// //         </Button>
// //       </Box>
// //     </Container>
// //   );
// // }

// // export default App;

// import React, { useState } from "react";
// import {
//   Container,
//   Typography,
//   Button,
//   Grid,
//   Card,
//   CardContent,
//   TextField,
//   Box,
// } from "@mui/material";
// import { Bar } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import "leaflet/dist/leaflet.css";
// import { MapContainer, TileLayer, Marker, Popup, Polygon } from "react-leaflet";

// // ✅ Register Chart.js components
// ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// function App() {
//   const [claimId, setClaimId] = useState("");
//   const [mapOpen, setMapOpen] = useState(false);
//   const [claimResult, setClaimResult] = useState(null);
//   const [uploadedFile, setUploadedFile] = useState(null);

//   // Mock dashboard data
//   const stats = {
//     total: 300,
//     approved: 134,
//     pending: 113,
//     processing: 12,
//   };

//   // Chart Data
//   const chartData = {
//     labels: ["Approved", "Pending", "Rejected"],
//     datasets: [
//       {
//         label: "Claims",
//         data: [134, 113, 53],
//         backgroundColor: ["#4caf50", "#ff9800", "#f44336"],
//       },
//     ],
//   };

//   // Mock Districts (Polygon Coordinates - simplified)
//   const districts = [
//     {
//       name: "Bhopal",
//       coords: [
//         [23.3, 77.2],
//         [23.4, 77.6],
//         [23.2, 77.5],
//       ],
//     },
//     {
//       name: "Indore",
//       coords: [
//         [22.7, 75.7],
//         [22.8, 76.0],
//         [22.6, 75.9],
//       ],
//     },
//   ];

//   // Mock water bodies + forests
//   const waterBodies = [
//     { name: "Upper Lake", position: [23.25, 77.40] },
//     { name: "Gandhi Sagar Dam", position: [24.6, 75.6] },
//   ];
//   const forests = [
//     { name: "Satpura Forest", position: [22.5, 78.2] },
//     { name: "Kanha Tiger Reserve", position: [22.3, 80.6] },
//   ];

//   // Government schemes (mock suggestions)
//   const schemes = [
//     "PM Van Dhan Yojana",
//     "CAMPA Afforestation Fund",
//     "MGNREGA Land Development",
//     "Green India Mission",
//   ];

//   // Mock Claim Checker
//   const handleClaimCheck = () => {
//     if (!claimId) return;

//     const outcomes = ["approved", "rejected", "pending"];
//     const result = outcomes[Math.floor(Math.random() * outcomes.length)];

//     if (result === "approved") {
//       setClaimResult({
//         status: "Approved ✅",
//         message: "Your claim has been approved successfully.",
//         schemes,
//       });
//     } else if (result === "rejected") {
//       setClaimResult({
//         status: "Rejected ❌",
//         message:
//           "Your claim has been rejected. Possible reasons:\n- Land already claimed\n- Missing/invalid documents\n- Resubmit with updated papers",
//       });
//     } else {
//       setClaimResult({
//         status: "Pending ⏳",
//         message: "Your claim is under verification. Please check back later.",
//       });
//     }
//   };

//   return (
//     <Container maxWidth="lg" sx={{ padding: 4 }}>
//       <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
//         🌿 VanMitra — FRA Monitoring Dashboard
//       </Typography>

//       {/* Button to Open Map */}
//       <Button
//         variant="contained"
//         color="success"
//         onClick={() => setMapOpen(!mapOpen)}
//         sx={{ mb: 3 }}
//       >
//         {mapOpen ? "Hide Map" : "Open Map"}
//       </Button>

//       {/* Map Section */}
//       {mapOpen && (
//         <Box sx={{ height: "500px", mb: 4 }}>
//           <MapContainer
//             center={[23.5, 78.5]}
//             zoom={6}
//             style={{ height: "100%", width: "100%" }}
//           >
//             <TileLayer
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               attribution="&copy; OpenStreetMap contributors"
//             />

//             {/* District boundaries */}
//             {districts.map((d, i) => (
//               <Polygon
//                 key={i}
//                 positions={d.coords}
//                 pathOptions={{ color: "black" }}
//               >
//                 <Popup>{d.name} District</Popup>
//               </Polygon>
//             ))}

//             {/* Water bodies */}
//             {waterBodies.map((w, i) => (
//               <Marker key={i} position={w.position}>
//                 <Popup>💧 {w.name} (Water Body)</Popup>
//               </Marker>
//             ))}

//             {/* Forest covers */}
//             {forests.map((f, i) => (
//               <Marker key={i} position={f.position}>
//                 <Popup>🌲 {f.name} (Forest Cover)</Popup>
//               </Marker>
//             ))}
//           </MapContainer>
//         </Box>
//       )}

//       {/* Stats Cards */}
//       <Grid container spacing={3}>
//         <Grid item xs={12} md={3}>
//           <Card sx={{ bgcolor: "#e8f5e9" }}>
//             <CardContent>
//               <Typography variant="h6">Total Claims</Typography>
//               <Typography variant="h4">{stats.total}</Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} md={3}>
//           <Card sx={{ bgcolor: "#e3f2fd" }}>
//             <CardContent>
//               <Typography variant="h6">% Approved</Typography>
//               <Typography variant="h4">
//                 {((stats.approved / stats.total) * 100).toFixed(1)}%
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} md={3}>
//           <Card sx={{ bgcolor: "#fff3e0" }}>
//             <CardContent>
//               <Typography variant="h6">% Pending</Typography>
//               <Typography variant="h4">
//                 {((stats.pending / stats.total) * 100).toFixed(1)}%
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} md={3}>
//           <Card sx={{ bgcolor: "#fce4ec" }}>
//             <CardContent>
//               <Typography variant="h6">Avg. Processing</Typography>
//               <Typography variant="h4">{stats.processing} days</Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Chart */}
//       <Box sx={{ mt: 4 }}>
//         <Typography variant="h6">Claims Distribution</Typography>
//         <Bar data={chartData} />
//       </Box>

//       {/* Citizen View */}
//       <Box sx={{ mt: 4 }}>
//         <Typography variant="h6">Citizen View — Track Claim</Typography>
//         <TextField
//           label="Enter Claim ID"
//           variant="outlined"
//           size="small"
//           value={claimId}
//           onChange={(e) => setClaimId(e.target.value)}
//           sx={{ mr: 2 }}
//         />
//         <Button variant="contained" color="primary" onClick={handleClaimCheck}>
//           Check
//         </Button>
//         <Box sx={{ mt: 2 }}>
//           <Button variant="outlined" component="label">
//             Upload Land Papers
//             <input
//               type="file"
//               hidden
//               onChange={(e) => setUploadedFile(e.target.files[0])}
//             />
//           </Button>
//           {uploadedFile && (
//             <Typography variant="body2" sx={{ mt: 1 }}>
//               Uploaded: {uploadedFile.name}
//             </Typography>
//           )}
//         </Box>

//         {/* Claim Result */}
//         {claimResult && (
//           <Card sx={{ mt: 3, p: 2 }}>
//             <Typography variant="h6">{claimResult.status}</Typography>
//             <Typography sx={{ whiteSpace: "pre-line" }}>
//               {claimResult.message}
//             </Typography>
//             {claimResult.schemes && (
//               <Box sx={{ mt: 2 }}>
//                 <Typography variant="subtitle1">
//                   Suggested Schemes:
//                 </Typography>
//                 <ul>
//                   {claimResult.schemes.map((s, i) => (
//                     <li key={i}>{s}</li>
//                   ))}
//                 </ul>
//               </Box>
//             )}
//           </Card>
//         )}
//       </Box>
//     </Container>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import ClaimsPage from "./components/ClaimsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/claims" element={<ClaimsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
