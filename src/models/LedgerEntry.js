// src/models/LedgerEntry.js
const { Schema, model, Types } = require('mongoose');
const { toDecimal } = require('../utils/money');
 
const TYPES = [
  // Capital
  'CAPITAL_IN', 'CAPITAL_OUT',
  'PLATFORM_CAPITAL_IN', 'PLATFORM_CAPITAL_OUT',
  // EMI lifecycle
  'EMI_FUNDED',              // capital locked when EMI is created
  'PRINCIPAL_RETURNED',       // installment principal back to investor pool
  // Profit
  'PROFIT_REALIZED',          // profit earned when installment paid
  'PROFIT_WITHDRAWN',         // investor withdraws profit
  'PLATFORM_PROFIT_WITHDRAWN',
  // Expenses
  'EXPENSE_FROM_PROFIT',      // expense deducted from profit
  'EXPENSE_FROM_POOL',        // expense deducted from capital pool
];
 
const ledgerSchema = new Schema({
  type:       { type: String, enum: TYPES, required: true },
  amount:     { type: Types.Decimal128, required: true },
  date:       { type: Date, default: Date.now },
  investorId: { type: Schema.Types.ObjectId, ref: 'Investor' },
  purchaseId: { type: Schema.Types.ObjectId, ref: 'EMIPurchase' },
  expenseId:  { type: Schema.Types.ObjectId, ref: 'Expense' },
  meta: {
    principalShare: Types.Decimal128,
    profitShare:    Types.Decimal128,
    installmentNo:  Number,
    note:           String,
  },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });
 
// ✅ IMMUTABLE — never allow updates or deletes
ledgerSchema.pre(['updateOne','findOneAndUpdate'], function() {
  throw new Error('LedgerEntry is immutable. Use a correcting entry.');
});
ledgerSchema.pre('deleteOne', function() {
  throw new Error('LedgerEntry cannot be deleted.');
});
 
module.exports = model('LedgerEntry', ledgerSchema);