// import express from 'express';
// import { connectDB} from './db/connectDB.js';
// import dotenv from 'dotenv';
// import authRoutes from './routes/auth.route.js';
// import cookieParser from 'cookie-parser';
// import cors from 'cors';

// dotenv.config();
// const app = express();
// const PORT = process.env.PORT || 5000;

// app.use(cors({
//     origin: '*',
//     credentials: false,
// })); // Enable CORS for the client URL

// app.use(express.json());// Middleware to parse JSON request body
// app.use(cookieParser());
// app.use("/api/auth/",authRoutes)


// app.listen(PORT, () =>{
//     connectDB();
//     console.log(`Server is running on port ${PORT}`);
// });
import express from 'express';
import { connectDB } from './db/connectDB.js';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.route.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// 1. Define your allowed origins
const allowedOrigins = [
    'http://localhost:5173', // Local Vite development
    'https://geo-survey-website-be.vercel.app/' // REPLACE with your actual frontend Vercel URL
];

// 2. Configure CORS with specific origin and credentials
app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or Postman)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true, // Crucial for cookies/sessions
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Cookie']
}));

// 3. Handle Preflight requests
app.options('*', cors()); 

app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth/", authRoutes);

// Simple health check for Vercel
app.get("/", (req, res) => {
    res.send("API is running...");
});

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});


