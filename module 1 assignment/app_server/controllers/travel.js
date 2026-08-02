const apiOptions = {
  server: 'http://localhost:3000'
};

const travel = async (req, res) => {
  const path = '/api/trips';
  const url = `${apiOptions.server}${path}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).render('error', {
        message: `Unable to retrieve trip data. API returned status ${response.status}.`,
        error: {}
      });
    }

    const trips = await response.json();

    if (!Array.isArray(trips)) {
      return res.status(500).render('error', {
        message: 'The API did not return a valid collection of trips.',
        error: {}
      });
    }

    if (trips.length === 0) {
      return res.status(404).render('error', {
        message: 'No trips were found.',
        error: {}
      });
    }

    return res.render('travel', {
      title: 'Travel',
      travelActive: true,
      trips
    });
  } catch (error) {
    console.error('Unable to load trip data from API:', error);

    return res.status(500).render('error', {
      message: 'Unable to connect to the trip API.',
      error
    });
  }
};

module.exports = {
  travel
};