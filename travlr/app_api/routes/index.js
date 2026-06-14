const express = require('express'); // Express app
const router = express.Router(); // Router logic

// This is where we import the controllers we will route
const tripsController = require('../controllers/trips');

// define route for our trip endpoints
router
    .route('/trips')
    .get(tripsController.tripsList) // GET method for routes tripList
    .post(tripsController.tripsAddTrips); // POST method Adds a trip to the database
    
// GET Method routes tripsFindByCode - requires parameter 
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip);  

module.exports = router;