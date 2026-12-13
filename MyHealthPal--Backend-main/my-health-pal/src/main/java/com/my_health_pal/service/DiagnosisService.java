package com.my_health_pal.service;

import com.my_health_pal.model.Diagnosis;
import com.my_health_pal.model.Session;
import com.my_health_pal.repository.DiagnosisRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DiagnosisService {

    private final DiagnosisRepository diagnosisRepository;
    private final GPTService gptService;

    public DiagnosisService(DiagnosisRepository diagnosisRepository, GPTService gptService) {
        this.diagnosisRepository = diagnosisRepository;
        this.gptService = gptService;
    }

    public List<Diagnosis> getAllDiagnoses() {
        return diagnosisRepository.findAll();
    }

    public Diagnosis getDiagnosisById(Long id) {
        return diagnosisRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Diagnosis not found with ID: " + id));
    }

    public Diagnosis createDiagnosis(Diagnosis diagnosis) {
        return diagnosisRepository.save(diagnosis);
    }

    public Diagnosis generateAndSaveDiagnosis(Session session, String symptoms) {
        String prompt = "The patient reports the following symptoms: " + symptoms +
                "\nProvide a diagnosis and suggested treatments.";
        String diagnosisText = gptService.getChatResponse(prompt);

        Diagnosis diagnosis = new Diagnosis();
        diagnosis.setSession(session);
        diagnosis.setDiagnosisText(diagnosisText);
        diagnosis.setCreatedAt(LocalDateTime.now());
        diagnosisRepository.save(diagnosis);

        return diagnosis;
    }
}
