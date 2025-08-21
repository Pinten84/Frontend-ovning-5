import React from "react";

export default function Menu({ items }) {
  return (
    <div className="menu">
      {items.map((item, i) => (
        <div className="menu-item" key={i}>
          <span className="item-name">{item.name}</span>
          <span className="item-price">{item.price}</span>
        </div>
      ))}
    </div>
  );
}
