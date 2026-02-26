// src/utils/money.js
// All Decimal128 conversion and rounding lives here only.
// Import this in every model and service that touches money.
 
const mongoose = require('mongoose');
const { Decimal128 } = mongoose.Types;
 
// Convert any number to Mongoose Decimal128 for storage
const toDecimal = (n) => Decimal128.fromString(String(Math.round(n)));
 
// Convert Decimal128 back to a plain JS number
const toNumber = (d) => d ? parseFloat(d.toString()) : 0;

// Round to whole rupees (no paise in this system)
const round = (n) => Math.round(n);
 
// Format for API response (never expose Decimal128 raw objects)
const formatPKR = (d) => `PKR ${toNumber(d).toLocaleString("en-PK")}`;
 
module.exports = { toDecimal, toNumber, round, formatPKR };