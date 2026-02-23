package com.fullstack.project.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fullstack.project.model.User;
import com.fullstack.project.respository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepo; // Create this interface similar to VulnerabilityRepository
    @Autowired
    private BCryptPasswordEncoder encoder;

	/*
	 * @PostMapping("/login") public ResponseEntity<?> login(@RequestBody User
	 * loginUser) { Optional<User> user =
	 * userRepo.findByUsername(loginUser.getUsername());
	 * 
	 * if (user.isPresent() &&
	 * user.get().getPassword().equals(loginUser.getPassword())) { return
	 * ResponseEntity.ok(user.get()); } return
	 * ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Credentials"); }
	 */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginUser) {
        return userRepo.findByUsername(loginUser.getUsername())
            .map(user -> {
                // IMPORTANT: This compares raw password from React to the hash in MySQL
                if (encoder.matches(loginUser.getPassword(), user.getPassword())) {
                    return ResponseEntity.ok(user);
                }
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Password");
            })
            .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not found"));
    }
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepo.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Username already exists");
        }
        return ResponseEntity.ok(userRepo.save(user));
    }
}