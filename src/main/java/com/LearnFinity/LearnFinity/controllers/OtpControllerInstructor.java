package com.LearnFinity.LearnFinity.controllers;

import com.LearnFinity.LearnFinity.models.Instructor;
import com.LearnFinity.LearnFinity.models.OtpDetails;
import com.LearnFinity.LearnFinity.services.EmailService;
import com.LearnFinity.LearnFinity.services.InstructorService;
import com.LearnFinity.LearnFinity.util.OtpUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/instructor")
public class OtpControllerInstructor {
    @Autowired
    private EmailService emailService;

    @Autowired
    private InstructorService instructorService;

    private final Map<String, OtpDetails> otpStorage = new HashMap<>();
    private static final int OTP_EXPIRATION_MINUTES = 2000;

    @PostMapping("/register")
    public ResponseEntity<?> generateOtp(@RequestBody Instructor instructor) {
        System.out.println(instructor.toString());
        String userEmail = instructor.getEmail();
        Instructor existingUserEmail = instructorService.findByEmail(userEmail);
        Instructor existingUserName= instructorService.findByUsername(instructor.getUsername());
        if(existingUserEmail != null || existingUserName!=null){
            return ResponseEntity.status(400).body(Map.of("message", "User Already Exists"));
        }

        String otp = OtpUtil.generateOtp();
        LocalDateTime expirationTime = LocalDateTime.now().plusSeconds(OTP_EXPIRATION_MINUTES);
        otpStorage.put(userEmail, new OtpDetails(otp, expirationTime));
        emailService.sendOtpEmail(userEmail, otp);
        return ResponseEntity.status(HttpStatus.OK).body(Map.of("message", "OTP sent to your email."));
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyOtp(@RequestBody Instructor instructor, @RequestParam String otp) {
        String userEmail = instructor.getEmail();
        if (otpStorage.containsKey(userEmail)) {
            OtpDetails otpDetails = otpStorage.get(userEmail);
            if (otpDetails.getOtp().equals(otp)) {
                if (LocalDateTime.now().isBefore(otpDetails.getExpirationTime())) {
                    otpStorage.remove(userEmail);
                    instructorService.handleRegister(instructor);
                    return ResponseEntity.ok(Map.of("message", "Registered Successfully"));
                } else {
                    otpStorage.remove(userEmail);
                    return ResponseEntity.status(400).body(Map.of("message", "OTP has expired."));
                }
            }
            else
                return ResponseEntity.status(400).body(Map.of("message", "Invalid OTP or email."));
        }

        return ResponseEntity.status(400)
                .body(Map.of(
                        "message", "No OTP request found. Please register first.",
                        "redirect", "/instructor/register"
                ));
    }

    @PostMapping("/deleteOtp")
    public ResponseEntity<?> deleteOtp(@RequestBody Map<String, String> request){
        String email = request.get("email");
        if(otpStorage.containsKey(email)){
            otpStorage.remove(email);
        }
        return ResponseEntity.ok().body(Map.of("message", "Done"));
    }
}
