import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/givadb';
    console.log(`Attempting to connect to MongoDB: ${mongoURI.replace(/\/\/.*@/, '//***@')}`);
    
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`✅ Database: ${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error(`\n⚠️  Please ensure MongoDB is running:`);
    console.error(`   - Windows: net start MongoDB`);
    console.error(`   - macOS: brew services start mongodb-community`);
    console.error(`   - Linux: sudo systemctl start mongod`);
    console.error(`\n   Or use MongoDB Atlas connection string in .env file`);
    console.error(`\n⚠️  Server will continue but database operations will fail.\n`);
    // Don't exit - allow server to start even without DB for testing
    // process.exit(1);
    return null;
  }
};

export default connectDB;

