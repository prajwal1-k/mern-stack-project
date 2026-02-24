const express = require('express');
const CORS = require('cors');


const dbConnect = require('./Database/dbConnection.js');

const app = express();

// Middleware
app.use(express.json()); 
app.use(CORS()); 

const CUSTOMER = require("./Models/customerModel.js")
const FOOD = require("./Models/foodModel.js")

app.get("/", function (request, response) {
    response.send("Welcome to BCAQuickBite Server");
});

app.post("/user/registerData", function (request, response) {
    console.log('Register Data: ', request.body);

    const { email } = request.body;

    CUSTOMER.findOne({ email: email })
        .then(function (userExists) {
            if (userExists) {
                return response.status(409).json({ message: "User Already Exists!" });
            }

            return CUSTOMER.create(request.body);
        })
        .then(function (result) {
            if (result && !response.headersSent) {
                console.log("Customer data inserted Successfully");
                response.status(201).json({ message: "Successfully Registered" });
            }
        })
        .catch(function (error) {
            console.error('Registration Error:', error);
            if (!response.headersSent) {
                response.status(500).json({ message: "Internal Server Error during registration" });
            }
        });
});

app.post("/user/logincredentials", function (request, response) {
    console.log("login data from frontend");
    const { email, password } = request.body;

    CUSTOMER.findOne({ email: email, password: password })
        .then(function (results) {
            if (results) {
                response.status(200).json({ message: "login successful" });
            } else {
                response.status(401).json({ message: "invalid credentials" });
            }
        })
        .catch(function (error) {
            console.error('Login Error:', error);
            response.status(500).json({ message: "Internal Server Error during login" });
        });
});

// Add new food item
app.post('/api/food/addFoodItem', function (request, response) {
    console.log('Add food item:', request.body);

    const { name, description, price, category, image } = request.body;

    FOOD.create({ name, description, price, category, image })
        .then(function (result) {
            console.log('Food item inserted:', result);
            response.status(201).json({ message: 'Inserted data successfully', data: result });
        })
        .catch(function (error) {
            console.error('Error inserting food item:', error);
            response.status(500).json({ message: 'Error inserting food item' });
        });
});

// Get food items (with optional filter and search)
app.get('/api/food', function (request, response) {
    const filterQuery = request.query.filterQuery || 'all';
    const searchQuery = (request.query.searchQuery || '').toLowerCase();

    let mongoQuery = {};
    if (filterQuery && filterQuery !== 'all') {
        mongoQuery.category = filterQuery;
    }

    FOOD.find(mongoQuery)
        .then(function (results) {
            if (searchQuery) {
                results = results.filter(item =>
                    (item.name || '').toLowerCase().includes(searchQuery) ||
                    (item.description || '').toLowerCase().includes(searchQuery)
                );
            }
            response.status(200).json(results);
        })
        .catch(function (error) {
            console.error('Error fetching food items:', error);
            response.status(500).json({ message: 'Error fetching food items' });
        });
});

// Delete food item
app.delete('/api/food/deleteFoodItem/:id', function (request, response) {
    const id = request.params.id;
    FOOD.findByIdAndDelete(id)
        .then(function (result) {
            if (result) {
                response.status(200).json({ message: 'deleted data successfully' });
            } else {
                response.status(404).json({ message: 'item not found' });
            }
        })
        .catch(function (error) {
            console.error('Error deleting food item:', error);
            response.status(500).json({ message: 'Error deleting food item' });
        });
});

const PORT = 9900;
app.listen(PORT, function () {
  
    console.log(`Your server is running at http://localhost:${PORT}`);
});

dbConnect()