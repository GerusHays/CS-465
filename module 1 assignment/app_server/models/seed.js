const mongoose = require('mongoose');
const Trip = require('./travlr');
const trips = require('../../data/trips.json');

const dbURI = 'mongodb://127.0.0.1:27017/travlr';

async function seedDB() {
  try {
    await mongoose.connect(dbURI);
    console.log('Connected to MongoDB');

    await Trip.deleteMany({});
    console.log('Existing trips removed');

    // Handles either a plain array or { "trips": [...] }
    const tripData = Array.isArray(trips) ? trips : trips.trips;

    if (!Array.isArray(tripData)) {
      throw new Error('trips.json does not contain a valid trips array');
    }

    await Trip.insertMany(tripData);

    console.log(`${tripData.length} trips inserted successfully`);
  } catch (error) {
    console.error('Unable to seed database:', error);
  } finally {
    await mongoose.connection.close();
  }
}

seedDB();