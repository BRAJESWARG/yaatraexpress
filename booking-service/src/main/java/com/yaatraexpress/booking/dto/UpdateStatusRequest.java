package com.yaatraexpress.booking.dto;

import com.yaatraexpress.booking.model.BookingStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UpdateStatusRequest {
    @NotNull
    private BookingStatus status;
}
