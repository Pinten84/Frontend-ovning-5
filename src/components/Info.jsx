import React from "react";

export default function Info({ items }) {
  return (
    <div className="info">
      {items.map((item, i) => (
        <div className="info-item" key={i}>
          <span className="info-label">{item.label}</span>
          <span className="info-value">{item.value}</span>
        </div>
      ))}
    </div>
  );
}
