package com.LearnFinity.LearnFinity.controllers;

import com.LearnFinity.LearnFinity.models.Student;
import com.LearnFinity.LearnFinity.services.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.LearnFinity.LearnFinity.models.OtpDetails;
import com.LearnFinity.LearnFinity.services.EmailService;
import com.LearnFinity.LearnFinity.util.OtpUtil;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/student")
public class OtpController {

    @Autowired
    private EmailService emailService;

    @Autowired
    private StudentService studentService;

    private final Map<String, OtpDetails> otpStorage = new HashMap<>();
    private static final int OTP_EXPIRATION_MINUTES = 2000;

    @PostMapping("/register")
    public ResponseEntity<?> generateOtp(@RequestBody Student student) {

        String userEmail = student.getEmail();
        Student existingUserEmail = studentService.findByEmail(userEmail);
        Student existingUserName= studentService.findByUsername(student.getUsername());
        if(existingUserEmail != null || existingUserName!=null){
            return new ResponseEntity<>("User Already Exists", HttpStatus.NOT_ACCEPTABLE);
        }
        String otp = OtpUtil.generateOtp();
        LocalDateTime expirationTime = LocalDateTime.now().plusSeconds(OTP_EXPIRATION_MINUTES);
        otpStorage.put(userEmail, new OtpDetails(otp, expirationTime));
        emailService.sendOtpEmail(userEmail, otp);
        return ResponseEntity.status(HttpStatus.OK).body(Map.of("message", "OTP sent to your email."));
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyOtp(@RequestBody Student student, @RequestParam String otp) {
        String userEmail = student.getEmail();
        if (otpStorage.containsKey(userEmail)) {
            OtpDetails otpDetails = otpStorage.get(userEmail);
            System.out.println(otpDetails.getOtp());
            if (otpDetails.getOtp().equals(otp)) {
                if (LocalDateTime.now().isBefore(otpDetails.getExpirationTime())) {
                    otpStorage.remove(userEmail);
                    studentService.handleRegister(student);
                    return ResponseEntity.ok(Map.of("message", "Registered Successfully"));
                } else {
                    otpStorage.remove(userEmail);
                    return ResponseEntity.status(400).body(Map.of("message", "OTP has expired."));
                }
            } else
                return ResponseEntity.status(400).body(Map.of("message", "Invalid OTP or email."));
        }

        return ResponseEntity.status(401)
                .body(Map.of(
                        "message", "No OTP request found. Please register first.",
                        "redirect", "/user/register"));
    }

    @PostMapping("/deleteOtp")
    public ResponseEntity<?> deleteOtp(@RequestBody Map<String, String> request){
        System.out.println("hello");
        String email = request.get("email");
        System.out.println(email);
        otpStorage.remove(email);
        return ResponseEntity.status(HttpStatus.OK).body(Map.of("message", "User not registered"));
    }
}
