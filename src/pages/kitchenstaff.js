import React, { useState, useEffect } from 'react';
import './kitchenstaff.css';

const KitchenStaff = () => {
  const [orders, setOrders] = useState([]);

  // Mock data for orders - replace with API call
  useEffect(() => {
    const mockOrders = [
      {
        id: 1,
        userEmail: 'user1@example.com',
        tableNumber: 5,
        menu: 'Burger, Fries, Coke',
        details: 'Extra cheese on burger',
        paid: true,
        status: 'pending'
      },
      {
        id: 2,
        userEmail: 'user2@example.com',
        tableNumber: 3,
        menu: 'Pizza, Salad',
        details: 'No onions on pizza',
        paid: false,
        status: 'prepare'
      },
      {
        id: 3,
        userEmail: 'user3@example.com',
        tableNumber: 7,
        menu: 'Pasta, Wine',
        details: 'Gluten-free pasta',
        paid: true,
        status: 'ready'
      }
    ];
    setOrders(mockOrders);
  }, []);

  const updateStatus = (orderId, newStatus) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="kitchen-dashboard">
      <h1>Kitchen Staff Dashboard</h1>
      <div className="orders-container">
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
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>{order.id}</td>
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
                    className="status-select"
                  >
                    <option value="pending">Pending</option>
                    <option value="prepare">Prepare</option>
                    <option value="ready">Ready</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KitchenStaff;
