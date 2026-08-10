const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET: /api/trips
// Return every trip.
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();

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
// Return one trip by its code.
const tripsFindByCode = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      code: req.params.tripCode
    }).exec();

    if (!trip) {
      return res.status(404).json({
        message: `Trip with code ${req.params.tripCode} was not found.`
      });
    }

    return res.status(200).json(trip);
  } catch (error) {
    console.error('Error retrieving trip:', error);

    return res.status(500).json({
      message: 'Unable to retrieve the requested trip.',
      error: error.message
    });
  }
};

// POST: /api/trips
// Add a new trip.
const tripsAddTrip = async (req, res) => {
  try {
    const trip = await Trip.create({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });

    return res.status(201).json(trip);
  } catch (error) {
    console.error('Error adding trip:', error);

    return res.status(400).json({
      message: 'Unable to add the trip.',
      error: error.message
    });
  }
};

// PUT: /api/trips/:tripCode
// Update an existing trip.
const tripsUpdateTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
      },
      {
        new: true,
        runValidators: true
      }
    ).exec();

    if (!trip) {
      return res.status(404).json({
        message: `Trip with code ${req.params.tripCode} was not found.`
      });
    }

    return res.status(200).json(trip);
  } catch (error) {
    console.error('Error updating trip:', error);

    return res.status(400).json({
      message: 'Unable to update the trip.',
      error: error.message
    });
  }
};

// DELETE: /api/trips/:tripCode
// Delete one trip.
const tripsDeleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({
      code: req.params.tripCode
    }).exec();

    if (!trip) {
      return res.status(404).json({
        message: `Trip with code ${req.params.tripCode} was not found.`
      });
    }

    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting trip:', error);

    return res.status(500).json({
      message: 'Unable to delete the trip.',
      error: error.message
    });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};