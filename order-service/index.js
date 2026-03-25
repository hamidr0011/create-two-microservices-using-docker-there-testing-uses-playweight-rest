const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3002;

app.use(bodyParser.json());

// In-memory database
let orders = [
    { id: 101, userId: 1, product: "Laptop", amount: 1200 },
    { id: 102, userId: 2, product: "Phone", amount: 800 }
];

// GET all orders
// Returns the list of all orders
app.get('/orders', (req, res) => {
    console.log(`[Orders] GET /orders - Returning ${orders.length} orders`);
    res.json(orders);
});

// GET order by ID
// Fetches a single order by its numeric ID
app.get('/orders/:id', (req, res) => {
    const orderId = parseInt(req.params.id);
    console.log(`[Orders] GET /orders/${orderId}`);
    const order = orders.find(o => o.id === orderId);

    if (!order) {
        console.warn(`[Orders] Order ${orderId} not found`);
        return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
});

// POST create order
// Creates a new order. Expects: { "userId": 1, "product": "...", "amount": 100 }
app.post('/orders', (req, res) => {
    console.log("[Orders] POST /orders - Received request body:", req.body);
    const { userId, product, amount } = req.body;

    // Validation
    if (!userId || !product || !amount) {
        console.error("[Orders] POST /orders - Missing required fields");
        return res.status(400).json({ message: "UserId, product, and amount are required" });
    }

    const newOrder = {
        id: orders.length + 101, // Simple ID generation starting from 101
        userId,
        product,
        amount
    };
    orders.push(newOrder);
    console.log(`[Orders] Created order ${newOrder.id}`);
    res.status(201).json(newOrder);
});

app.listen(PORT, () => {
    console.log(`Order Service running on port ${PORT}`);
});
