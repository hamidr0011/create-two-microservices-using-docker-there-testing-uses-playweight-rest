const { test, expect } = require('@playwright/test');

const GATEWAY_URL = 'http://localhost:3000';

test.describe('Microservices E2E Tests', () => {

    test('GET /users should return list of users', async ({ request }) => {
        const response = await request.get(`${GATEWAY_URL}/users`);
        expect(response.ok()).toBeTruthy();
        const users = await response.json();
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length).toBeGreaterThan(0);
        expect(users[0]).toHaveProperty('id');
        expect(users[0]).toHaveProperty('name');
    });

    test('POST /users should create a new user', async ({ request }) => {
        const newUser = { name: "Charlie", email: "charlie@example.com" };
        const response = await request.post(`${GATEWAY_URL}/users`, {
            data: newUser
        });
        expect(response.ok()).toBeTruthy();
        const createdUser = await response.json();
        expect(createdUser.name).toBe(newUser.name);
        expect(createdUser.email).toBe(newUser.email);
        expect(createdUser).toHaveProperty('id');
    });

    test('GET /orders should return list of orders', async ({ request }) => {
        const response = await request.get(`${GATEWAY_URL}/orders`);
        expect(response.ok()).toBeTruthy();
        const orders = await response.json();
        expect(Array.isArray(orders)).toBeTruthy();
        expect(orders.length).toBeGreaterThan(0);
        expect(orders[0]).toHaveProperty('id');
        expect(orders[0]).toHaveProperty('product');
    });

    test('POST /orders should create a new order', async ({ request }) => {
        const newOrder = { userId: 1, product: "Tablet", amount: 300 };
        const response = await request.post(`${GATEWAY_URL}/orders`, {
            data: newOrder
        });
        expect(response.ok()).toBeTruthy();
        const createdOrder = await response.json();
        expect(createdOrder.product).toBe(newOrder.product);
        expect(createdOrder.amount).toBe(newOrder.amount);
        expect(createdOrder).toHaveProperty('id');
    });

    test('Frontend should load homepage', async ({ page }) => {
        await page.goto('http://localhost:5173');
        await expect(page).toHaveTitle(/frontend/);
    });

    test('Workflow: Create User then Create Order', async ({ request }) => {
        // 1. Create a new User
        const newUser = { name: "Integration User", email: "integration@example.com" };
        const userResponse = await request.post(`${GATEWAY_URL}/users`, { data: newUser });
        expect(userResponse.ok()).toBeTruthy();
        const createdUser = await userResponse.json();
        const userId = createdUser.id;

        // 2. Create an Order for this User
        const newOrder = { userId: userId, product: "Integration Product", amount: 500 };
        const orderResponse = await request.post(`${GATEWAY_URL}/orders`, { data: newOrder });
        expect(orderResponse.ok()).toBeTruthy();
        const createdOrder = await orderResponse.json();

        // 3. Verify Order details
        expect(createdOrder.userId).toBe(userId);
        expect(createdOrder.product).toBe("Integration Product");
    });
});
