package com.LearnFinity.LearnFinity.models;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class OtpDetails {
    private String otp;
    private LocalDateTime expirationTime;
}
