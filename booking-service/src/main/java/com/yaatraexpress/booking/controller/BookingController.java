package com.yaatraexpress.booking.controller;

import com.yaatraexpress.booking.dto.CreateBookingRequest;
import com.yaatraexpress.booking.dto.UpdateStatusRequest;
import com.yaatraexpress.booking.model.Booking;
import com.yaatraexpress.booking.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/bookings")
public class BookingController {

    private final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Booking create(@Valid @RequestBody CreateBookingRequest request) {
        return service.create(request);
    }

    @GetMapping
    public List<Booking> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Booking findById(@PathVariable String id) {
        return service.findById(id);
    }

    @GetMapping("/user/{userId}")
    public List<Booking> findByUser(@PathVariable String userId) {
        return service.findByUser(userId);
    }

    @PutMapping("/{id}/status")
    public Booking updateStatus(@PathVariable String id, @Valid @RequestBody UpdateStatusRequest request) {
        return service.updateStatus(id, request.getStatus());
    }

    @GetMapping("/health")
    public ResponseEntity<?> health() {
        return ResponseEntity.ok(java.util.Map.of("status", "ok", "service", "booking-service"));
    }
}
