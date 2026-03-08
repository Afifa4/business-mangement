/**
 * Database connection - MongoDB
 * The connection URI is read from the .env file (MONGODB_URI).
 * Make sure you have a .env file in the backend folder with MONGODB_URI set.
 */
import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error('Error: MONGODB_URI is not set in your .env file.');
    console.error('Add MONGODB_URI=your-mongodb-connection-string to backend/.env');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB successfully.');
}
