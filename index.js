// const express = require('express');

// const app = express();
// const PORT = 3000;
// app.get('/users/:id', (req, res) => {
//     const userId = req.params.id;
//     res.send(`User ID: ${userId}`);
// });

// app.listen(PORT,() => {
//     console.log(`Server http://localhost:${PORT}`);
// });





// const express = require('express');
// const app = express();

// const PORT = 3000;
// app.get('/', (req,res)=>{
//     res.send("Server Working");
// });
// app.get('/users/:id/orders/:orderId', (req,res)=>{
//     res.send(`User ${req.params.id} Order ${req.params.orderId}`);
// });
// app.listen(PORT, ()=>{
//     console.log(`Server running at http://localhost:${PORT}`);
// });





// const express = require('express');
// const app = express();

// const PORT = 3000;
// app.get('/', (req, res) => {
//     res.send("Server Working");
// });

// app.get('/search', (req, res) => {
//     const query = req.query.q;
//     res.send(`Search query: ${query}`);
// });

// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });





// const express = require('express');
// const app = express();

// const PORT = 3000;
// app.get('/', (req,res)=>{
//     res.send("Server Working");
// });

// app.get('/products',(req,res)=>{
//    const {category,maxPrice} = req.query;
//    res.send(`Category: ${category}, Max Price: ${maxPrice}`);
// });
// app.listen(PORT, ()=>{
//     console.log(`Server running at http://localhost:${PORT}`);
// });





// const express = require('express');
// const app = express();

// const PORT = 3000;
// app.use(express.static('public'));

// app.listen(PORT, ()=>{
// console.log(`Server running at http://localhost:${PORT}`);
// });





// const express = require('express');
// const app = express();

// const PORT = 3000;
// const myLogger = (req, res, next) => {
//     console.log(`[${req.method}] ${req.url}`);
//     next();
// };
// app.use(myLogger);
// app.get('/', (req, res) => {
//     res.send('Hello, World!');
// });
// app.get('/about', (req, res) => {
//     res.send('About Us');
// });
// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });





// const express = require('express');
// const app = express();

// const PORT = 3000;

// const loggerMiddleware = (req, res, next) => {
//     console.log(`[${req.method}] ${req.url}`);
//     next();
// };
// const authMiddleware = (req, res, next) => {
//     const isAuthenticated = true;
//     if (isAuthenticated) {
//         next();
//     } else {
//         res.status(401).send('Unauthorized');
//     }
// };
// app.use(loggerMiddleware);
// app.use(authMiddleware);

// app.get('/', (req, res) => {
//     res.send('Hello, World!');
// });
// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });





// const express = require('express');
// const bodyParser = require('body-parser');
// const express = require('express');
// const bodyParser = require('body-parser');
// const path = require('path');

// const app = express();
// const PORT = 3000;

// app.use(express.static('public'));

// app.use(bodyParser.urlencoded({ extended: false }));

// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'form.html'));
// });

// app.post('/submit-form', (req, res) => {
//     const name = req.body.name;
//     const email = req.body.email;
//     res.send(`Name: ${name}, Email: ${email}`);
// });

// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });




// const express = require('express');
// const bodyParser = require('body-parser');

// const app = express();
// const PORT = 3000;

// app.use(bodyParser.json());

// app.post('/submit-json', (req, res) => {
//     const data = req.body;
//     console.log(data);
//     res.json({ message: 'JSON data received', data: data });
// });

// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });



// const express = require('express');
// const cookieParser = require('cookie-parser');

// const app = express();
// const PORT = 3000;

// app.use(cookieParser());

// app.get('/set-cookie', (req, res) => {
//     res.cookie('myCookie', 'hello', { maxAge: 900000, httpOnly: true });
//     res.send('Cookie has been set');
// });

// app.get('/read-cookie', (req, res) => {
//     const myCookieValue = req.cookies.myCookie;

//     if (myCookieValue) {
//         res.send(`Cookie value: ${myCookieValue}`);
//     } else {
//         res.send('Cookie not found');
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });




// Graded LAb task 1:

// const express = require('express');
// const fs = require('fs');

// const app = express();
// const PORT = 3000;
// const loggerMiddleware = (req, res, next) => {
//     const timestamp = new Date().toISOString();
//     const log = `${timestamp} - ${req.method} - ${req.url}\n`;
//     fs.appendFile('logs.txt', log, (err) => {
//         if (err) {
//             console.error('Error writing log');
//         }
//     });
//     console.log(log);
//     next();
// };
// app.use(loggerMiddleware);
// app.get('/', (req, res) => {
//     res.send('Home Page');
// });
// app.get('/about', (req, res) => {
//     res.send('About Page');
// });
// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });




// Grade Lab task 2:



const express = require('express');

const app = express();
const PORT = 3000;
app.use(express.json());
app.use((req, res, next) => {
    console.log(`${req.method} - ${req.path}`);
    next();
});

let products = [
    { id: 1, name: "Laptop", price: 1200, category: "electronics", inStock: true },
    { id: 2, name: "Headphones", price: 150, category: "electronics", inStock: true },
    { id: 3, name: "Shoes", price: 80, category: "fashion", inStock: false },
    { id: 4, name: "Watch", price: 200, category: "fashion", inStock: true },
    { id: 5, name: "Book", price: 20, category: "books", inStock: true }
];
app.get('/products', (req, res) => {
    let result = [...products];

    const { category, maxPrice, inStock } = req.query;

    if (category) {
        result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (maxPrice) {
        const priceNum = parseFloat(maxPrice);
        if (isNaN(priceNum)) {
            return res.status(400).json({ error: "Invalid maxPrice query" });
        }
        result = result.filter(p => p.price <= priceNum);
    }

    if (inStock !== undefined) {
        if (inStock !== "true" && inStock !== "false") {
            return res.status(400).json({ error: "Invalid inStock query (use true or false)" });
        }
        const stockBool = inStock === "true";
        result = result.filter(p => p.inStock === stockBool);
    }

    res.json(result);
});
app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid product id" });
    }

    const product = products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
});
app.post('/products', (req, res) => {
    const { name, price, category, inStock } = req.body;
    if (!name || price === undefined || !category || inStock === undefined) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    if (typeof name !== "string" || typeof category !== "string") {
        return res.status(400).json({ error: "Name and category must be strings" });
    }
    if (typeof price !== "number" || typeof inStock !== "boolean") {
        return res.status(400).json({ error: "Price must be a number and inStock must be boolean" });
    }

    const newId = products.length ? products[products.length - 1].id + 1 : 1;
    const newProduct = { id: newId, name, price, category, inStock };
    products.push(newProduct);

    res.status(201).json({ message: "Product added successfully", product: newProduct });
});
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Internal server error" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});