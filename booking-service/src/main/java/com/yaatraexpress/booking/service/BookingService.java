package com.yaatraexpress.booking.service;

import com.yaatraexpress.booking.dto.CreateBookingRequest;
import com.yaatraexpress.booking.model.Booking;
import com.yaatraexpress.booking.model.BookingStatus;
import com.yaatraexpress.booking.model.PaymentStatus;
import com.yaatraexpress.booking.repository.BookingRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class BookingService {

    private final BookingRepository repository;

    public BookingService(BookingRepository repository) {
        this.repository = repository;
    }

    public Booking create(CreateBookingRequest req) {
        Instant now = Instant.now();
        Booking booking = Booking.builder()
                .reference(generateReference())
                .userId(req.getUserId())
                .userEmail(req.getUserEmail())
                .userName(req.getUserName())
                .experienceId(req.getExperienceId())
                .experienceTitle(req.getExperienceTitle())
                .experienceSlug(req.getExperienceSlug())
                .travelDate(req.getTravelDate())
                .guests(req.getGuests())
                .pricePerPerson(req.getPricePerPerson())
                .totalAmount(req.getTotalAmount())
                .contactPhone(req.getContactPhone())
                .notes(req.getNotes())
                .status(BookingStatus.PENDING)
                .paymentStatus(PaymentStatus.UNPAID)
                .createdAt(now)
                .updatedAt(now)
                .build();
        return repository.save(booking);
    }

    public List<Booking> findByUser(String userId) {
        return repository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Booking> findAll() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    public Booking findById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new BookingNotFoundException(id));
    }

    public Booking updateStatus(String id, BookingStatus status) {
        Booking booking = findById(id);
        booking.setStatus(status);
        if (status == BookingStatus.CONFIRMED) {
            booking.setPaymentStatus(PaymentStatus.PAID);
        } else if (status == BookingStatus.CANCELLED && booking.getPaymentStatus() == PaymentStatus.PAID) {
            booking.setPaymentStatus(PaymentStatus.REFUNDED);
        }
        booking.setUpdatedAt(Instant.now());
        return repository.save(booking);
    }

    private String generateReference() {
        int n = ThreadLocalRandom.current().nextInt(0, 1_000_000);
        return String.format("YX-%06d", n);
    }
}
