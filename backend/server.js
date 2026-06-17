const express=require('express');
const cors=require('cors');
const cookieParser=require('cookie-parser');
const dotenv=require('dotenv');
dotenv.config();

const connectDB=require('./config/db');
const authRoutes=require('./routes/authRoutes');

const app=express();
connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: (origin, callback) => {
    const frontendUrl = process.env.FRONTEND_URL;
    if (!origin || /^http:\/\/localhost(:\d+)?$/.test(origin) || (frontendUrl && origin === frontendUrl)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// Request logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  if (req.method === 'POST') {
    const bodyCopy = { ...req.body };
    if (bodyCopy.password) bodyCopy.password = '••••••••';
    console.log('Request Body:', bodyCopy);
  }
  next();
});

app.use('/api/auth',authRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({ message: 'Internal server error', error: err.message });
});

app.listen(process.env.PORT||5000,()=>console.log('Server running'));
