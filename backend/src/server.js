import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import { apiLimiter } from './middleware/rateLimiter.js'

dotenv.config()

const app = express();
const port=process.env.PORT

app.use(helmet())
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())
app.use(cors())
app.use(morgan("dev"))
app.use(apiLimiter)
app.use("/uploads", express.static("uploads"));

app.listen(port,()=>{
    console.log(`API running on http://localhost:${port}`)
})