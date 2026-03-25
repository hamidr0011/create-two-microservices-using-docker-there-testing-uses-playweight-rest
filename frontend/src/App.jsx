import { useState } from 'react'
import { getUsers, getOrders } from './services/api'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [orders, setOrders] = useState([])
  const [error, setError] = useState(null)

  const handleFetchUsers = async () => {
    try {
      const data = await getUsers()
      setUsers(data)
      setError(null)
    } catch (err) {
      setError("Failed to load users. Is the backend running?")
    }
  }

  const handleFetchOrders = async () => {
    try {
      const data = await getOrders()
      setOrders(data)
      setError(null)
    } catch (err) {
      setError("Failed to load orders. Is the backend running?")
    }
  }

  return (
    <div className="container">
      <h1>Microservices Demo Frontend</h1>

      {error && <div className="error">{error}</div>}

      <div className="card">
        <h2>User Service</h2>
        <button onClick={handleFetchUsers}>View Users</button>
        {users.length > 0 && (
          <ul>
            {users.map(user => (
              <li key={user.id}>
                <strong>{user.name}</strong> ({user.email})
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="card">
        <h2>Order Service</h2>
        <button onClick={handleFetchOrders}>View Orders</button>
        {orders.length > 0 && (
          <ul>
            {orders.map(order => (
              <li key={order.id}>
                {order.product} - ${order.amount} (User ID: {order.userId})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
