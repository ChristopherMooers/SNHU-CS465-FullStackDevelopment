export interface Trip {
    _id: string, // Internal primary key in MongoDB
    code: string, // Unique code for the trip
    name: string, // Name of the trip
    length: string, // Length of the trip in days
    start: string, // Start date of the trip
    resort: string, // Resort associated with the trip
    perPerson: string, // Cost per person for the trip
    image: string, // URL to an image representing the trip
    description: string // Description of the trip
}