import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import route from "./routes/courseRoutes.js";
import authRoutes from "./routes/authRouter.js";
const app=express();
dotenv.config();
const PORT=process.env.PORT || 4001;
const  DB_PATH =process.env.DB_PATH;
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
import session from "express-session";
import connectMongoDBSession from "connect-mongodb-session";

const MongoDBStore = connectMongoDBSession(session);
const store = new MongoDBStore({
  uri: process.env.DB_PATH,
  collection: "sessions",
});

app.use(session({
  secret: "supersecret", // change to env var in production
  resave: false,
  saveUninitialized: false,
  store: store, // use MongoDB session store
  cookie: {
    httpOnly: true,      // protects cookie
    secure: false,       // true only if using HTTPS
    sameSite: "lax"      // "none" if frontend/backend are on different domains with HTTPS
  }
}));

app.use('/book',route)
app.use('/auth',authRoutes)
mongoose.connect(DB_PATH).then((result)=>{
 console.log("mongoose is successfully connect");
app.listen(PORT,()=>{
    console.log(`Your currently running server is http://localhost:${PORT}`)
})
}).catch(err=>{
  console.log("mongoose is not connect",err);
})
