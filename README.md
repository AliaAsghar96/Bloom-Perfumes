
# 🌸 Bloom Perfumes

### Full-Stack E-Commerce Website

Bloom Perfumes is an e-commerce website developed for online perfume shopping. Customers can explore perfume products, filter categories, add products to their cart, and place orders online.

## ✨ Features

- Attractive and responsive website design
- Male and Female perfume categories
- Product images and details
- Product filtering by gender and price range
- Shopping cart with quantity controls
- Customer checkout form
- Cash on Delivery
- Product management API (CRUD)
- MongoDB database integration
- Automatic customer order confirmation emails
- New order notification emails for the store owner

## 🛠️ Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- Mongoose
- Nodemailer

### Database
- MongoDB Atlas

## 📁 Project Structure

```text
Server project/
│
├── Folder/
│   └── frontend/
│       ├── index.html
│       ├── images/
│       ├── css/
│       └── js/
│
├── models/
│   ├── Product.js
│   ├── Order.js
│   └── Newsletter.js
│
├── routes/
│   ├── productRoutes.js
│   └── orderRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation

1. Install Node.js.
2. Open the project folder in the terminal.
3. Install project dependencies:

```bash
npm install
```

4. Create a `.env` file in the main project folder.
5. Add your own configuration values:

```env
MONGO_URI=your_mongodb_connection_string
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
ADMIN_EMAIL=your_admin_email
```

**Important:** Never share your actual `.env` file or passwords publicly.

## ▶️ Run the Project

Start the backend server:

```bash
node server.js
```

Open the website in your browser:

```text
http://localhost:3000
```

## 📡 Main API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | Get all products |
| POST | /api/products | Add a product |
| GET | /api/products/:id | Get one product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |
| GET | /api/products/gender/:gender | Filter by gender |
| POST | /api/orders | Place a customer order |

## 📧 Order Email System

When a customer places an order:

1. Customer details and cart items are validated.
2. The order is saved in MongoDB.
3. A confirmation email is sent to the customer.
4. A new order notification is sent to the store email.

Email notifications are implemented using Nodemailer and Gmail SMTP.

## 💳 Payment Method

The current checkout system supports Cash on Delivery (COD).

## 🚀 Future Improvements

- Public website deployment
- Admin dashboard
- Customer order tracking
- Newsletter subscription improvements
- Online payment integration

## 👩‍💻 Project Information

**Project Name:** Bloom Perfumes

**Project Type:** Full-Stack E-Commerce Website

**Purpose:** Academic Learning Project

**Developed by:** Your Name

**Submitted to:** Your Teacher

---

Thank you for visiting Bloom Perfumes! 🌸
