# Backend Overview for LuxeCart

Your backend is built using **Node.js** and **Express**. It acts as the "brain" of your application, handling data and business logic.

## 1. The Server File (`server.js`)
This single file contains all the backend logic. It starts a server on port **3000**.

### Key Responsibilities:
- **Serving Data**: It holds the product list and sends it to the frontend.
- **Processing Orders**: It receives order details from the checkout form.
- **Tracking**: It allows users to search for their order status.

## 2. API Endpoints
The frontend talks to the backend using these URL routes:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/api/products` | Returns the list of all products. |
| `POST` | `/api/order` | Receives new order data (name, mobile, items) and saves it. |
| `GET`  | `/api/track/:mobile` | Searches for orders associated with a specific mobile number. |
| `POST` | `/api/admin/update-status` | (Internal) Updates an order's status (e.g., to "Shipped"). |

## 3. Data Storage
Currently, data is stored in **memory** using variables:
```javascript
const products = [ ... ]; // Your list of items
let orders = [];          // Where placed orders are saved
```
*Note: Since there is no database (like MongoDB or SQL), if you restart the server, the list of `orders` will be wiped clean. The `products` list is hardcoded so it remains.*

## 4. SMS Functionality
Real SMS sending requires a paid service provider like **Twilio** or **Vonage**.
- The current code **simulates** this by printing a message to the terminal console.
- To make it real, you would need to:
    1. Sign up for Twilio.
    2. Get an Account SID and Auth Token.
    3. Install the library: `npm install twilio`
    4. Replace the `console.log` with the actual Twilio sending code.
