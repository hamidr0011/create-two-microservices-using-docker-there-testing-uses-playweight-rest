const express = require('express');
const proxy = require('express-http-proxy');
// const bodyParser = require('body-parser'); // Removed

const app = express();
const PORT = 3000;
const cors = require('cors');

app.use(cors()); // Enable CORS for all routes (Simplicity for demo)

app.use((req, res, next) => {
    // console.log(`Gateway received: ${req.method} ${req.url}`);
    next();
});

const proxyOptions = {
    parseReqBody: false, // Important: Do not parse body in gateway, let services handle it
    proxyReqPathResolver: function (req) {
        return req.originalUrl; // Pass the original URL to the service (e.g. /users/123)
    }
};

const userServiceUrl = process.env.USER_SERVICE_URL || 'http://user-service:3001';
const orderServiceUrl = process.env.ORDER_SERVICE_URL || 'http://order-service:3002';

// Route requests to User Service
app.use('/users', proxy(userServiceUrl, proxyOptions));

// Route requests to Order Service
app.use('/orders', proxy(orderServiceUrl, proxyOptions));

app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
    console.log(`Proxying /users to ${userServiceUrl}`);
    console.log(`Proxying /orders to ${orderServiceUrl}`);
});
