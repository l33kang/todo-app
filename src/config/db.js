import mongoose from 'mongoose'

const dbConnect = async () => {
    try {
        const connect = await mongoose.connect(process.env.CONNECTION_STRING) 
        console.log('Database connected successfully: ', connect.connection.host)
    } catch (err) {
        console.log('Error connecting to the database:', err);
        exit(1)
    }
}

export default dbConnect