// import express from 'express';
// import { connectDB} from './db/connectDB.js';
// import dotenv from 'dotenv';
// import authRoutes from './routes/auth.route.js';
// import cookieParser from 'cookie-parser';
// import cors from 'cors';

// dotenv.config();
// const app = express();
// const PORT = process.env.PORT || 5000;

// // app.use(cors({
// //     origin: process.env.CLIENT_URL,
// //     credentials: true,               // This is the missing piece
// //     methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
// //     allowedHeaders: ['Content-Type', 'Authorization']
// // })); // Enable CORS for the client URL

// const allowedOrigins = [
//   'https://geo-survey-website-fe.vercel.app', // Production
//   'http://localhost:5173'                      // Local Development
// ];

// app.use(cors({
//   origin: function (origin, callback) {
//     // Allow requests with no origin (like mobile apps or curl requests)
//     if (!origin) return callback(null, true);
    
//     // Check if the origin is in our list OR if it's a Vercel preview URL
//     if (allowedOrigins.indexOf(origin) !== -1 || origin.endsWith('.vercel.app')) {
//       callback(null, true);
//     } else {
//       callback(new Error('Not allowed by CORS'));
//     }
//   },
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"]
// }));

// app.use(express.json());// Middleware to parse JSON request body
// app.use(cookieParser());
// app.use("/api/auth/",authRoutes)


// app.listen(PORT, () =>{
//     connectDB();
//     console.log(`Server is running on port ${PORT}`);
//     console.log(process.env.CLIENT_URL);
// });

import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { connectDB } from './db/connectDB.js';
import authRoutes from './routes/auth.route.js';

dotenv.config();

const app = express();

// 1. CORS Configuration
const allowedOrigins = [
  'https://geo-survey-website-fe.vercel.app', // Your production frontend
  'http://localhost:5173'                      // Your local development
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);
    
    // Check if the origin is in our list OR is a Vercel preview URL
    if (allowedOrigins.indexOf(origin) !== -1 || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// 2. Middlewares
app.use(express.json());
app.use(cookieParser());

// 3. Database Connection (Executed for every "cold start")
connectDB();

// 4. Routes
app.use("/api/auth", authRoutes);

// Root route for health check
// app.get("/", (req, res) => {
//   res.send("Geo Survey API is running...");
// });

// 5. Port Listening (Only for local development)
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

// 6. Export for Vercel
export default app;