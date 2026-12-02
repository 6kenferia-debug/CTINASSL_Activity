const express = require('express');
const connectDB = require('./components/config/dbConnect');
const userRoutes = require('./components/routes/userRoutes');

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/users', userRoutes);
app.get('/', (request, response) => {
	response.status(200).send("Hello World!");
});

app.post('/greetings', (request, response) => {
    const { name, course, section } = request.body;

    response.status(200).json({
        name: name,
        course: course,
        section: section,
        message: `Hello ${name}, welcome to ${course} ${section}!`
    });
});

app.post('/login', (request, response) => {
    const { username, password } = request.body;
    
    if (username === "admin" && password === "1234") {
        response.status(200).json({
            message: "Login successful!"
        });
    } else {
        response.status(401).json({
            message: "Invalid username or password."
        });
    } 
})

app.listen(8000, error => {
    if (error) {
        console.error("error starting server:", error);
        process.exit(1);
    }
    console.log("Server running port: 8000");
});