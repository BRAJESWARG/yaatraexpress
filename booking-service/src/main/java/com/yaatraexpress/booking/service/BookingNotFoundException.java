package com.yaatraexpress.booking.service;

public class BookingNotFoundException extends RuntimeException {
    public BookingNotFoundException(String id) {
        super("Booking not found: " + id);
    }
}
