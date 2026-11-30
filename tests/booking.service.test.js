const Booking = require('../src/models/booking.model');
const bookingService = require('../src/services/booking.service');

jest.mock('../src/models/booking.model');

describe('Booking CRUD service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('creates a booking', async () => {
    const payload = {
      guestName: 'Alice',
      email: 'alice@example.com',
      checkInDate: '2026-12-01',
    };
    const created = { _id: '1', ...payload, status: 'pending' };
    Booking.create.mockResolvedValue(created);

    const result = await bookingService.createBooking(payload);
    expect(Booking.create).toHaveBeenCalledWith(payload);
    expect(result).toEqual(created);
  });

  it('retrieves all bookings sorted by createdAt descending', async () => {
    const list = [{ _id: '1', guestName: 'Alice' }];
    const sortMock = jest.fn().mockResolvedValue(list);
    Booking.find.mockReturnValue({ sort: sortMock });

    const result = await bookingService.getAllBookings();
    expect(Booking.find).toHaveBeenCalledTimes(1);
    expect(sortMock).toHaveBeenCalledWith({ createdAt: -1 });
    expect(result).toEqual(list);
  });

  it('retrieves a booking by id', async () => {
    const item = { _id: '1', guestName: 'Alice' };
    Booking.findById.mockResolvedValue(item);

    const result = await bookingService.getBookingById('1');
    expect(Booking.findById).toHaveBeenCalledWith('1');
    expect(result).toEqual(item);
  });

  it('updates a booking by id', async () => {
    const updated = { _id: '1', status: 'confirmed' };
    Booking.findByIdAndUpdate.mockResolvedValue(updated);

    const result = await bookingService.updateBooking('1', {
      status: 'confirmed',
    });
    expect(Booking.findByIdAndUpdate).toHaveBeenCalledWith(
      '1',
      { status: 'confirmed' },
      { new: true, runValidators: true }
    );
    expect(result).toEqual(updated);
  });

  it('deletes a booking by id', async () => {
    const deleted = { _id: '1', guestName: 'Alice' };
    Booking.findByIdAndDelete.mockResolvedValue(deleted);

    const result = await bookingService.deleteBooking('1');
    expect(Booking.findByIdAndDelete).toHaveBeenCalledWith('1');
    expect(result).toEqual(deleted);
  });
});
