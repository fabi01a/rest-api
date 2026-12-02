"use strict";

const { parse } = require("basic-auth");
const bcrypt = require("bcryptjs");
const { User } = require("../models");
const asyncHandler = require("../utils/asyncHandler");

// Middleware to authenticate the request using Basic Authentication.
exports.authenticateUser = asyncHandler(async (req, res, next) => {
    
    // Store the message to display.
    let message;

    // Parse the user's credentials from the Authorization header.
    const credentials = parse(req.headers.authorization || "");

    // If the user's credentials are available...
    if (credentials) {
        
        // Attempt to retrieve the user from the data store by their username.
        const user = await User.findOne({
            where: { emailAddress: credentials.name } 
        });

        // If a user was successfully retrieved from the data store...
        if (user) {
        
        // Compare the password from the Authorization header
        // to the hashed password retrieved from the data store.
            const authenticated = await bcrypt.compare(
                credentials.pass,
                user.password,
            );

            // If the passwords match...
            if (authenticated) {
                console.log(`Authentication successful for email: ${user.emailAddress}`);

                // Store the user on the Request object.
                req.currentUser = user;
            } else {
                message = `Authentication failure for email: ${user.emailAddress}`;
            }
        } else {
            message = `User not found for email: ${credentials.name}`;
        }
    } else {
    message = "Auth header not found";
    }

    // If user authentication failed...
    if (message) {
        console.warn(message);
        res.status(401).json({ message: "Access Denied" });
    } else {
        // Or if user authentication succeeded...
        next();
    }
});