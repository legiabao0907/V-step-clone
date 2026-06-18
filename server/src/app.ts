// app.ts
import express, { Request, Response } from 'express'; 
import dotenv from 'dotenv';
import userRouter from './routes/user.route'; 
import connectDB from './db'
import cors from 'cors';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();

// Middlewares
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"], 
  credentials: true,                
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: "16kb" })); 
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static('public'));
app.use(cookieParser());
app.use('/api/v1/users', userRouter);

// Error handling middleware (đặt ở cuối)
app.use((err: any, req: Request, res: Response, next: any) => {
    console.error("DEBUG ERROR:", err);
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    
    res.status(statusCode).json({
        success: false,
        message,
        errors: err.errors || []
    });
});

app.get('/', (req: Request, res: Response) => {
  res.send('Server is running!');
});

const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`⚙️ Server is running at port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection failed !!! ", err);
  });