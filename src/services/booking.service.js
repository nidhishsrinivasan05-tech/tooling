const Booking = require('../models/booking.model');

async function createBooking(data) {
  return Booking.create(data);
}

async function getAllBookings() {
  return Booking.find().sort({ createdAt: -1 });
}

async function getBookingById(id) {
  return Booking.findById(id);
}

async function updateBooking(id, data) {
  return Booking.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
}

async function deleteBooking(id) {
  return Booking.findByIdAndDelete(id);
}

module.exports = {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
};
