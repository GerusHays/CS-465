const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET: /api/trips
// Returns all trips in the database.
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();

    if (!trips || trips.length === 0) {
      return res.status(404).json({
        message: 'No trips were found.'
      });
    }

    return res.status(200).json(trips);
  } catch (error) {
    console.error('Error retrieving trips:', error);

    return res.status(500).json({
      message: 'Unable to retrieve trips.',
      error: error.message
    });
  }
};

// GET: /api/trips/:tripCode
// Returns the trip matching the supplied trip code.
const tripsFindByCode = async (req, res) => {
  try {
    const trips = await Trip.find({
      code: req.params.tripCode
    }).exec();

    if (!trips || trips.length === 0) {
      return res.status(404).json({
        message: `Trip with code ${req.params.tripCode} was not found.`
      });
    }

    return res.status(200).json(trips);
  } catch (error) {
    console.error('Error retrieving trip:', error);

    return res.status(500).json({
      message: 'Unable to retrieve the requested trip.',
      error: error.message
    });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode
};