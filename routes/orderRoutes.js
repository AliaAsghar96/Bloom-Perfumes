
const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

const Order = require("../models/Order");
const Product = require("../models/Product");

// Gmail email transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Place a new order
router.post("/", async (req, res) => {
  try {
    const { customer, items } = req.body;

    // Check customer details
    if (
      !customer ||
      !customer.name ||
      !customer.email ||
      !customer.phone ||
      !customer.address ||
      !customer.city ||
      !customer.area
    ) {
      return res.status(400).json({
        message: "Please provide all required customer details."
      });
    }

    // Check cart items
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty."
      });
    }

    const orderItems = [];
    let totalAmount = 0;

    // Get product prices and details from MongoDB
    for (const item of items) {
      if (
        !item.productId ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid product or quantity."
        });
      }

      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          message: "A product in your cart was not found."
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `${product.name} does not have enough stock.`
        });
      }

      orderItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity
      });

      totalAmount += product.price * item.quantity;
    }

    // Save order in MongoDB
    const newOrder = new Order({
      customer,
      items: orderItems,
      totalAmount,
      paymentMethod: "Cash on Delivery"
    });

    await newOrder.save();

    // Prepare order details for emails
    const orderDetails = orderItems
      .map((item, index) =>
        `${index + 1}. ${item.name} | Quantity: ${item.quantity} | Price: RS ${item.price} | Subtotal: RS ${item.price * item.quantity}`
      )
      .join("\n");

    const deliveryDetails = `
Name: ${customer.name}
Email: ${customer.email}
Phone: ${customer.phone}
WhatsApp: ${customer.whatsapp || "Not provided"}
Address: ${customer.address}
Area: ${customer.area}
City: ${customer.city}
`;

    const orderInfo = `
Order ID: ${newOrder._id}

Products:
${orderDetails}

Total Amount: RS ${totalAmount}
Payment Method: Cash on Delivery

Delivery Details:
${deliveryDetails}
`;

    // Send confirmation email to customer and notification to admin
    try {
      await Promise.all([
        transporter.sendMail({
          from: `"Bloom Perfumes" <${process.env.EMAIL_USER}>`,
          to: customer.email,
          subject: "Your Bloom Perfumes Order is Confirmed!",
          text: `Dear ${customer.name},

Thank you for shopping with Bloom Perfumes!

Your order has been placed successfully.

${orderInfo}

Your order status is: Pending

We will contact you regarding your delivery.

Thank you,
Bloom Perfumes`
        }),

        transporter.sendMail({
          from: `"Bloom Perfumes Orders" <${process.env.EMAIL_USER}>`,
          to: process.env.ADMIN_EMAIL,
          subject: "New Order Received - Bloom Perfumes",
          text: `A new order has been received!

${orderInfo}

Please check your MongoDB database for the order.`
        })
      ]);

      console.log("Customer and admin emails sent successfully.");

    } catch (emailError) {
      // Order is already saved, so email failure must not cancel it
      console.log("Email sending error:", emailError.message);
    }

    res.status(201).json({
      message: "Your order has been placed successfully!",
      order: newOrder
    });

  } catch (error) {
    console.log("Order Error:", error.message);

    res.status(500).json({
      message: "Unable to place order.",
      error: error.message
    });
  }
});

module.exports = router;
