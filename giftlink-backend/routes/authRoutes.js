const express = require('express');
const app = express();
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const connectToDatabase = require('../models/db');
const router = express.Router();
const dotenv = require('dotenv');
const pino = require('pino');  // Import Pino logger


const logger = pino();  // Create a Pino logger instance

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

router.post('/register', async (req, res) => {
    try {
        // Task 1: Connect to `giftsdb` in MongoDB through `connectToDatabase` in `db.js`
        const db = await connectToDatabase();

        // Task 2: Access MongoDB collection
        const collection = db.collection("users");

        //Task 3: Check for existing email
        const existingEmail = await collection.findOne({ email: req.body.email });

        const salt = await bcryptjs.genSalt(10);
        const hash = await bcryptjs.hash(req.body.password, salt);
        const email = req.body.email;

        //Task 4: Save user details in database
        const newUser = await collection.insertOne({
            email: req.body.email,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            password: hash,
            createdAt: new Date(),
        });

        const payload = {
            user: {
                id: newUser.insertedId,
            },
        };

        const authtoken = jwt.sign(payload, JWT_SECRET);
        logger.info('User registered successfully');
        res.json({authtoken,email});
    } catch (e) {
         return res.status(500).send('Internal server error');
    }
});


router.post('/login', async (req, res) => {
    try {
        // Task 1: Connect to `giftsdb` in MongoDB through `connectToDatabase` in `db.js`.
        const db = await connectToDatabase();
        console.log('connected to db');
        // Task 2: Access MongoDB `users` collection
        const collection = db.collection('users');
        console.log('connected to collection');
        // Task 3: Check for user credentials in database
        const theUser = await collection.findOne({ email: req.body.email});
        console.log('user portion found');

        // Task 4: Task 4: Check if the password matches the encrypyted password and send appropriate message on mismatch
        if (theUser){
            let result = await bcryptjs.compare(req.body.password, theUser.password);
            console.log('existing user');
            if (!result){
                logger.error('Password Inccorect');
                return res.status(401).json({ error: 'Wrong Password'});
            }

            // Task 5: Fetch user details from database
            const userName =  theUser.firstName;
            const userEmail =  theUser.email;
    
            // Task 6: Create JWT authentication if passwords match with user._id as payload
            const payload = {
                user: {
                    id: theUser._id,
                },
            };
            jwt.sign(user._id, JWT_SECRET);
            logger.info('Signed in successfully');

            res.json({authtoken, userName, userEmail });

        } else {
            logger.error('User Not Found');
            return res.status(404).json({error: 'User Not Found'});
        }
  
    } catch (e) {
         return res.status(500).send('Internal server error');
    }
});

router.put('/update', async (req, res) => {
        // Task 2: Validate the input using `validationResult` and return approiate message if there is an error.
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        logger.error('Validation Errors in update request', errors.array());
        return res.status(400).json({ errors: errors.array() });
    }


    try {
        // Task 3: Check if `email` is present in the header and throw an appropriate error message if not present.
        const email = req.headers.email;
        if (!email){
            logger.error('No Email present in the headers');
            return res.status(400).json({ errors: 'Missing Email in headers'});
        }
        // Task 4: Connect to MongoDB
        const db = await connectToDatabase();
        
        // Task 5: find user credentials in database
        const collection = db.collection('users');
        const existingUser = await collection.findOne({ email: req.body.email});

        existingUser.updatedAt = new Date();

        // Task 6: update user credentials in database
        const updatedUser = await collection.findOneAndUpdate(
            {email},
            { $set: existingUser},
            { returnDocument: 'after'}
        );

        const payload = {
            user: {
                id: updatedUser._id.toString(),
            },
        };
        jwt.sign(updatedUser._id, JWT_SECRET);
        logger.info('User Updated successfully');
        
        // Task 7: create JWT authentication using secret key from .env file
        res.json({authtoken});
    } catch (e) {
         return res.status(500).send('Internal server error');
    }
});


module.exports = router;