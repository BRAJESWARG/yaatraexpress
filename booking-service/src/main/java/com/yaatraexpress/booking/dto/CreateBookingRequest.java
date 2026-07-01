package com.yaatraexpress.booking.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateBookingRequest {

    @NotBlank
    private String userId;

    @Email
    @NotBlank
    private String userEmail;

    @NotBlank
    private String userName;

    @NotBlank
    private String experienceId;

    @NotBlank
    private String experienceTitle;

    @NotBlank
    private String experienceSlug;

    @NotNull
    private LocalDate travelDate;

    @Min(1)
    private int guests;

    @Min(0)
    private double pricePerPerson;

    @Min(0)
    private double totalAmount;

    @NotBlank
    private String contactPhone;

    private String notes;
}
