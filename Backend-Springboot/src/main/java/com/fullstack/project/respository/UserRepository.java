package com.fullstack.project.respository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.fullstack.project.model.User; // Ensure you have a User model created

public interface UserRepository extends JpaRepository<User, Long> {
    // This allows the AuthController to find users by their username
    Optional<User> findByUsername(String username);
}