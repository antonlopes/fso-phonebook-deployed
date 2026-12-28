require('dotenv').config()
const mongoose = require('mongoose')
const Person = require('./models/person')

const personsToSeed = [
  { name: 'Arto Hellas', number: '040-123456' },
  { name: 'Ada Lovelace', number: '39-44-5323523' },
  { name: 'Dan Abramov', number: '12-43-234345' },
  { name: 'Mary Poppendieck', number: '39-23-6423122' },
  { name: 'Alan Turing', number: '040-100005' },
  { name: 'Grace Hopper', number: '040-100006' },
  { name: 'Linus Torvalds', number: '040-100007' },
  { name: 'Dennis Ritchie', number: '040-100008' },
  { name: 'Ken Thompson', number: '040-100009' },
  { name: 'James Gosling', number: '040-100010' },
  { name: 'Guido van Rossum', number: '040-100011' },
  { name: 'Brendan Eich', number: '040-100012' },
  { name: 'Tim Berners-Lee', number: '040-100013' },
  { name: 'Margaret Hamilton', number: '040-100014' },
  { name: 'Barbara Liskov', number: '040-100015' },
  { name: 'Donald Knuth', number: '040-100016' },
  { name: 'Robert Martin', number: '040-100017' },
  { name: 'Martin Fowler', number: '040-100018' },
  { name: 'Kent Beck', number: '040-100019' },
  { name: 'John Carmack', number: '040-100020' }
]

Promise.all(personsToSeed.map((person) => new Person(person).save()))
  .then(() => {
    console.log('All persons saved!')
  })
  .catch((error) => {
    console.log(error)
  })
  .finally(() => {
    mongoose.connection.close()
  })
