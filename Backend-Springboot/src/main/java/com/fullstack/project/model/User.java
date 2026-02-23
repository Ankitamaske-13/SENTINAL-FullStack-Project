package com.fullstack.project.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "user") // Good practice to name the table
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true)
    private String username;
    private String password;
}