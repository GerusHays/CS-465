const Trip = require('../models/travlr');

const travel = async (req, res) => {
    try {
        const trips = await Trip.find().lean();

        res.render('travel', {
            title: 'Travel',
            travelActive: true,
            trips
        });
    } catch (error) {
        console.error('Unable to load trip data:', error);

        res.status(500).render('error', {
            message: 'Unable to load trip data.',
            error
        });
    }
};

module.exports = {
    travel
};