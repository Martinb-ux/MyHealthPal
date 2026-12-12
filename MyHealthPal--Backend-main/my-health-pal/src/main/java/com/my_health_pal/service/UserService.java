package com.my_health_pal.service;

import com.my_health_pal.model.User;
import com.my_health_pal.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User getUserById(Long id) {
        return userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found with ID: " + id));
    }

    public User createUser(User user) {
        return userRepository.save(user);
    }

    public User updateMedicalHistory(Long id, String medicalHistory) {
        medicalHistory = medicalHistory.replace("\\n", "").replace("\\\"", "\"").trim();

        if (medicalHistory.startsWith("\"") && medicalHistory.endsWith("\"")) {
            medicalHistory = medicalHistory.substring(1, medicalHistory.length() - 1);
        }
        User user = getUserById(id);
        user.setMedicalHistory(medicalHistory);

        return userRepository.save(user);
    }
}
