const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// ১. মিডলওয়্যার (সবার আগে থাকবে)
app.use(express.json());
app.use(cors({
   origin: true, // এটি রিকোয়েস্টের অরিজিনকে অটোমেটিক অ্যালাউ করবে
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}));

// ২. রাউটস (এগুলো main() ফাংশনের বাইরে নিয়ে আসুন)
const blogRoutes = require('./src/routes/blog.routes');
app.use('/blogs', blogRoutes);

app.get('/', (req, res) => {
    res.send('Meta Blog App Server is running...!');
});

// ৩. ডাটাবেস কানেকশন এবং সার্ভার স্টার্ট
async function main() {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("MongoDB connected Successfully!");
    } catch (err) {
        console.error("MongoDB connection error:", err);
    }
}

main();

// ৪. সার্ভার লিসেন (এটি সবসময় বাইরে থাকবে)
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});

// Vercel-এর জন্য এক্সপোর্ট (খুবই জরুরি)
module.exports = app;