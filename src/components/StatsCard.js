import React from "react";

export default function StatsCard({ title, value, subtitle }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h6 className="card-title">{title}</h6>
        <h3>{value}</h3>
        {subtitle && <small className="text-muted">{subtitle}</small>}
      </div>
    </div>
  );
}
