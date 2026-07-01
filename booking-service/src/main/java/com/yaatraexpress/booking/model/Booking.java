package com.yaatraexpress.booking.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "bookings")
public class Booking {

    @Id
    private String id;

    @Indexed(unique = true)
    private String reference;

    @Indexed
    private String userId;
    private String userEmail;
    private String userName;

    private String experienceId;
    private String experienceTitle;
    private String experienceSlug;

    private LocalDate travelDate;
    private int guests;
    private double pricePerPerson;
    private double totalAmount;

    private String contactPhone;
    private String notes;

    private BookingStatus status;
    private PaymentStatus paymentStatus;

    private Instant createdAt;
    private Instant updatedAt;
}
