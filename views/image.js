const express = require('express');
const app = express();
const port = 3000;
const multer = require('multer');
const MongoClient = require('mongodb').MongoClient;
const ObjectID = require('mongodb').ObjectID;
const path = require('path');

// Configure Multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Connection URL and database name
const url = 'mongodb://localhost:27017';
const dbName = 'your_database_name'; // Replace with your database name

// Create a MongoDB client
const client = new MongoClient(url, { useNewUrlParser: true, useUnifiedTopology: true });

// Serve static files (including images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Handle form submission for customer details
app.post('/add-customer', upload.single('customerImage'), (req, res) => {
    const formData = req.body;
    const customerImage = req.file;

    // Connect to the database
    client.connect(async (err) => {
        if (err) {
            console.error('Error connecting to MongoDB:', err);
            res.status(500).send('Error connecting to the database.');
            return;
        }

        const db = client.db(dbName);
        const collection = db.collection('customers');

        try {
            // Encode the image to base64
            const imageBuffer = customerImage.buffer.toString('base64');

            // Create a new customer document
            const newCustomer = {
                name: formData.name,
                email: formData.email,
                image: imageBuffer, // Save the image as base64 string
            };

            // Insert the customer document into the collection
            const result = await collection.insertOne(newCustomer);

            console.log('Customer added:', result.ops[0]);

            res.redirect('/'); // Redirect to the home page or a success page
        } catch (err) {
            console.error('Error adding customer:', err);
            res.status(500).send('Error adding customer to the database.');
        } finally {
            // Close the MongoDB connection
            client.close();
        }
    });
});

// HTML form for adding a customer
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/customer-form.html');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});












const fs = require('fs');

// Read the image file
const imagePath = 'path_to_your_image.jpg'; // Replace with the path to your image file
fs.readFile(imagePath, (err, data) => {
    if (err) {
        console.error('Error reading the image:', err);
    } else {
        // Encode the image data as Base64
        const base64Image = Buffer.from(data).toString('base64');
        
        // Print or use the Base64 string as needed
        console.log('Base64 Image:', base64Image);
    }
});
