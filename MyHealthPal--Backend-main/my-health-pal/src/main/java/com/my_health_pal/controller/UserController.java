package com.my_health_pal.controller;

import com.my_health_pal.model.User;
import com.my_health_pal.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user) {
        return ResponseEntity.ok(userService.createUser(user));
    }

    @PatchMapping("/{id}/medical-history")
    public ResponseEntity<User> updateMedicalHistory(@PathVariable Long id, @RequestBody String medicalHistory) {
        User updatedUser = userService.updateMedicalHistory(id, medicalHistory);
        return ResponseEntity.ok(updatedUser);
    }
}
