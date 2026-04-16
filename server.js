const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname)));
app.use(express.json());

// Products Data Set
const products = [
    {
        id: 1,
        name: "Classic White Cotton",
        category: "shirts",
        categoryName: "Premium Shirts",
        price: "Starting at ₹499",
        image: "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        alt: "Classic White Shirt"
    },
    {
        id: 2,
        name: "Slim Fit Chinos",
        category: "pants",
        categoryName: "Pants",
        price: "3 for ₹999",
        image: "https://images.unsplash.com/photo-1624378439575-d1ead6bb3eb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        alt: "Casual Chinos"
    },
    {
        id: 3,
        name: "Casual Denim Shirt",
        category: "shirts",
        categoryName: "Shirts",
        price: "Starting at ₹399",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        alt: "Casual Denim Shirt"
    },
    {
        id: 4,
        name: "Classic Blue Jeans",
        category: "pants",
        categoryName: "Jeans & Pants",
        price: "3 for ₹999",
        image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        alt: "Dark Blue Jeans"
    },
    {
        id: 5,
        name: "Formal Checked Shirt",
        category: "shirts",
        categoryName: "Shirts",
        price: "Starting at ₹299",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        alt: "Formal Checked Shirt"
    },
    {
        id: 6,
        name: "Premium Formal Trousers",
        category: "pants",
        categoryName: "Pants",
        price: "3 for ₹999",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        alt: "Formal Trousers"
    }
];

// API endpoint to fetch products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
