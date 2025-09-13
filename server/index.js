import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import http from 'http'
import mongoose from 'mongoose'
import morgan from 'morgan'
import catRouter from './router/catRoutes.js'
import dogRouter from './router/dogRoutes.js'


dotenv.config()

mongoose
	.connect(process.env.MONGO_URI)
	.then(() => {
		console.log('Connected to MongoDB')
	})
	.catch(err => {
		console.log(err)
	})

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))
app.use(morgan('dev'))
app.use(express.json())

app.use('/cats', catRouter)
app.use('/dogs', dogRouter)

const port = process.env.PORT || 3000
const server = http.createServer(app)


server.listen(port, () => {
	console.log(`Server is running on port ${port}`)
})