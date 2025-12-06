import express from 'express'
import mongoose from 'mongoose'
import './config/mongooseTransform'
import cors from 'cors'
import cardRoute from './routes/card.route'
import columnRoute from './routes/column.route'
import boardRoute from './routes/board.route'
import userRoute from './routes/user.route'
import { wrapData } from './middlewares/mongoose-json-binding'
import authRoute from './routes/auth.route'
import dotenv from 'dotenv'
import messageRoute from './routes/message.route'
dotenv.config();

const mongoUri = process.env.DATABASE_URI || 'mongodb://localhost:27017/utask'
mongoose.connect(mongoUri)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err))

const app = express()
const corsOptions = {
  origin: '*',
  methods: ['GET', 'PUT', 'POST', 'DELETE', 'PATCH'],
}

app.use(express.json())
app.use(wrapData)
app.use(express.urlencoded({ extended: false }))
app.use(cors(corsOptions))

app.use('/cards', cardRoute)
app.use('/columns', columnRoute)
app.use('/boards', boardRoute)
app.use('/users', userRoute)
app.use('/messages', messageRoute)
app.use('/', authRoute)

export default app
