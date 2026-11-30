const bookingService = require('../services/booking.service');

async function create(req, res, next) {
  try {
    const booking = await bookingService.createBooking(req.body);
    return res.status(201).json(booking);
  } catch (err) {
    return next(err);
  }
}

async function getAll(_req, res, next) {
  try {
    const bookings = await bookingService.getAllBookings();
    return res.status(200).json(bookings);
  } catch (err) {
    return next(err);
  }
}

async function getOne(req, res, next) {
  try {
    const booking = await bookingService.getBookingById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    return res.status(200).json(booking);
  } catch (err) {
    return next(err);
  }
}

async function update(req, res, next) {
  try {
    const booking = await bookingService.updateBooking(req.params.id, req.body);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    return res.status(200).json(booking);
  } catch (err) {
    return next(err);
  }
}

async function remove(req, res, next) {
  try {
    const booking = await bookingService.deleteBooking(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
}

module.exports = { create, getAll, getOne, update, remove };
