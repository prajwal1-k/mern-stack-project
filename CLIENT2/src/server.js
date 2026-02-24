const express = require('express');
const CORS = require('cors');


const CUSTOMER = require("./Database/dbConnection.js");

const app = express();

// Middleware
app.use(express.json()); 
app.use(CORS()); 


app.get("/", function (request, response) {
    response.send("Welcome to BCAQuickBite Server");
});

app.post("/user/registerData", function (request, response) {
    console.log('Register Data: ', request.body);

    const { email } = request.body;
app.post("/user/logincredentials",function(request,response){
    console.log("login data from frontend")
CUSTOMER.findOne(request.body)
.then(function(results){
    if(results){
        response.status(201).json({message:"login successfull"})
    }
    else{
        response.json({message:"invalid credentials"})
    }
})
    response.send("login route is working")
})
    
    CUSTOMER.findOne({ email: email })
        .then(function (userExists) {
            if (userExists) {
              
                return response.status(409).json({ message: "User Already Exists!" });
            }

            return CUSTOMER.insertOne(request.body);
        })
        .then(function (result) {
            if (result) {
                console.log("Customer data inserted Successfully");
                response.status(201).json({ message: "Successfully Registered" });
            }
        })
        .catch(function (error) {
            console.error('Registration Error:', error);
           
            response.status(500).json({ message: "Internal Server Error during registration" });
        });
});

const PORT = 9900;
app.listen(PORT, function () {
  
    console.log(`Your server is running at http://localhost:${PORT}`);
});