const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('Trip');

// GET: /trips - list all the trips
// Reguadrdless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsList = async (req, res) => {
    const q = await Model
        .find({}) // No filter, return all records
        .exec();

        // Uncomment the following line to show results of the query 
        // on the console
        // console.log(q);

    if (!q) 
    { // Database returned no data
        return res 
            .status(404) // Not found
            .json(err);
    } else { // Return resulting trip list
        return res
            .status(200) // OK
            .json(q);
    }
};

// GET: /trips/:tripCode - lists a single trip
// Reguadrdless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsFindByCode = async (req, res) => {
    const q = await Model
        .findOne({ 'code' : req.params.tripCode }) // Return single record 
        .exec();

        // Uncomment the following line to show results of the query
        // on the console
        // console.log(q);

    if (!q) 
    { // Database returned no data
        return res
            .status(404) // Not found
            .json({ message: 'Trip not found' });
    } else { // Return resulting trip list
        return res
            .status(200) // OK
            .json(q);
    }
};
module.exports = {
    tripsList,
    tripsFindByCode
};