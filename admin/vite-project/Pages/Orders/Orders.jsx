import React from "react";

const Orders = () => {
  const orders = [
    { id: 101, customer: "Alice", total: 50 },
    { id: 102, customer: "Bob", total: 30 },
  ];

  return (
    <div>
      <h2>Orders</h2>
      <ul>
        {orders.map((order) => (
          <li key={order.id}>
            Order #{order.id} - {order.customer} - ${order.total}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Orders;
