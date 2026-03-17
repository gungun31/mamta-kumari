import React from 'react';
import { useSelector } from "react-redux";
import './Orders.css'; // Import the new CSS file

function Orders() {

    const orderDetails = useSelector((state) => state.orders);

    return (
        <div className="orders-container">
            <h2 className="orders-title">Your Orders 📦</h2>

            {orderDetails.length === 0 ? (
                <div className="no-orders-message">
                    <p>You haven't placed any orders yet.</p>
                    <p>Your order history will appear here once you make a purchase.</p>
                </div>
            ) : (
                <div className="orders-list">
                    {orderDetails.map((order) => (
                        <div key={order.id} className="order-card">
                            <div className="order-header">
                                <h3>Order #{order.id}</h3>
                                <span className="order-date">{order.date} {new Date(order.id).toLocaleTimeString()}</span>
                            </div>
                            <div className="order-body">
                                <h4>Items Purchased:</h4>
                                <ul className="order-items-list">
                                    {order.items.map((item) => (
                                        <li key={item.id} className="order-item">
                                            <span className="item-name">{item.name} (x{item.quantity})</span>
                                            <span className="item-price">₹{(item.price * item.quantity).toFixed(2)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="order-footer">
                                <span className="order-total">Total Paid: ₹{order.total.toFixed(2)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Orders;