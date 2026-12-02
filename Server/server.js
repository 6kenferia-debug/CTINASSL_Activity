const express = require('express');
const connectDB = require('./components/config/dbConnect');
const userRoutes = require('./components/routes/userRoutes');
const authRoutes = require('./components/controllers/authController');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/users', userRoutes);
app.use('/auth', authRoutes);
app.use(authRoutes);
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

const port = process.env.PORT || 8000;

connectDB()
    .then(() => {
        const server = app.listen(port, () => {
            console.log(`Server running on port: ${port}`);
        });
        server.on('error', error => {
            console.error("Error starting server:", error);
            process.exit(1);
        });
    })
    .catch(error => {
        console.error("Unable to connect to MongoDB:", error);
        process.exitCode = 1;
    });