import dotenv from 'dotenv'
dotenv.config()

import connectDB from './src/config/db.js';
import { app } from './app.js';


connectDB()
.then(() => {
    app.on("error: ", ()=> {
        console.log("Error: ", error)
        throw error
    })

    app.listen(process.env.PORT, () => {
        console.log(`Server is listening on the http://localhost:${process.env.PORT}`)
    })
})
.catch((err) => {
    console.log("MONGODB connection failed !!!", err)
})


