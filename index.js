import 'dotenv/config.js'
import express from 'express'
import { PostgresHelper } from './src/db/postgres/helper.js'

console.log('POSTGRES_USER:', process.env.POSTGRES_USER)

const app = express()

app.get('/', async (req, res) => {
    const results = await PostgresHelper.query('SELECT * FROM users')
    return res.send(JSON.stringify(results))
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})
