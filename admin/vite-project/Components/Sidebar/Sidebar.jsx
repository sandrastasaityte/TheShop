import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <ul>
        <li><Link to="/add">Add Item</Link></li>
        <li><Link to="/list">List Items</Link></li>
        <li><Link to="/orders">Orders</Link></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
