require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const Blog = require('./models/Blog');
const Contact = require('./models/Contact');
const Review = require('./models/Review');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB:', err.message));

// Seed data
const seedData = async () => {
    try {
        // Insert projects
        await Project.insertMany([
            {
                name: 'Skyline Tower Renovation',
                description: 'Lead engineer for the renovation of a 20-story commercial building.',
                images: ['image1.jpg', 'image2.jpg'],
            },
            {
                name: 'Rabuor-Nyang\'ande Road',
                description: 'Designed and supervised a 4200-meter sustainable access road.',
                images: ['road1.jpg', 'road2.jpg'],
            },
        ]);

        // Insert blogs
        await Blog.insertMany([
            {
                title: 'The Future of Structural Engineering',
                content: 'Exploring the latest trends in structural engineering.',
                author: 'Reagan Aulo',
                tags: ['engineering', 'future'],
            },
            {
                title: 'Sustainable Construction Practices',
                content: 'How to build sustainably in the modern era.',
                author: 'Reagan Aulo',
                tags: ['sustainability', 'construction'],
            },
        ]);

        // Insert contacts
        await Contact.insertMany([
            {
                name: 'John Doe',
                email: 'john.doe@example.com',
                message: 'I am interested in your services.',
            },
            {
                name: 'Jane Smith',
                email: 'jane.smith@example.com',
                message: 'Can we collaborate on a project?',
            },
        ]);

        // Insert reviews
        await Review.insertMany([
            {
                name: 'Alice Johnson',
                rating: 5,
                comment: 'Excellent work on the project!',
                product: '605c72ef4f1a2c23d8f8e9b1', 
                user: '605c72ef4f1a2c23d8f8e9b2',
            },
            {
                name: 'Bob Williams',
                rating: 4,
                comment: 'Great service, but there is room for improvement.',
                product: '605c72ef4f1a2c23d8f8e9b3', 
                user: '605c72ef4f1a2c23d8f8e9b4',
            },
        ]);

        console.log('Data seeded successfully!');
    } catch (err) {
        console.error('Error seeding data:', err.message);
    } finally {
        mongoose.connection.close(); // Close the connection after seeding
    }
};

seedData();