import React, { useState } from 'react';
import './kitchenstaffdash.css';

const KitchenStaffDash = () => {
  // Mock data for orders
  const [orders, setOrders] = useState([
    {
      id: 1,
      userEmail: 'user1@example.com',
      orderId: 'ORD001',
      tableNumber: 5,
      menu: 'Burger, Fries, Coke',
      details: 'Extra cheese on burger',
      paid: true,
      status: 'pending'
    },
    {
      id: 2,
      userEmail: 'user2@example.com',
      orderId: 'ORD002',
      tableNumber: 3,
      menu: 'Pizza, Salad',
      details: 'No onions on pizza',
      paid: false,
      status: 'preparing'
    },
    {
      id: 3,
      userEmail: 'user3@example.com',
      orderId: 'ORD003',
      tableNumber: 7,
      menu: 'Pasta, Wine',
      details: 'Gluten-free pasta',
      paid: true,
      status: 'ready'
    }
  ]);

  // Function to update order status
  const updateStatus = (orderId, newStatus) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="kitchen-dashboard">
      <h1>Kitchen Staff Dashboard</h1>
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User Email</th>
            <th>Table Number</th>
            <th>Menu</th>
            <th>Details</th>
            <th>Paid</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.orderId}</td>
              <td>{order.userEmail}</td>
              <td>{order.tableNumber}</td>
              <td>{order.menu}</td>
              <td>{order.details}</td>
              <td>{order.paid ? 'Yes' : 'No'}</td>
              <td className={`status ${order.status}`}>{order.status}</td>
              <td>
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="preparing">Preparing</option>
                  <option value="ready">Ready</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default KitchenStaffDash;
