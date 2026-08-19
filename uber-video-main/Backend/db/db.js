const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

async function connectToDb() {
    try {
        const mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();

        await mongoose.connect(mongoUri);
        console.log('Connected to In-Memory DB');
    } catch (err) {
        console.error('Error connecting to In-Memory DB:', err);
        // Fallback to local process.env.DB_CONNECT if memory server fails
        mongoose.connect(process.env.DB_CONNECT).then(() => {
            console.log('Connected to Local DB Error Fallback');
        }).catch(err => console.log(err));
    }
}

module.exports = connectToDb;