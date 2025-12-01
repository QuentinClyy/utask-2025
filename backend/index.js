import express from 'express'
import mongoose from 'mongoose'

const mongoUri = process.env.DATABASE_URI || 'mongodb://localhost:27017/api'
const app = express()
