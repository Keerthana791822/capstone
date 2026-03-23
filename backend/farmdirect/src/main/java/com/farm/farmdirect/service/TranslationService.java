package com.farm.farmdirect.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class TranslationService {
    
    @Value("${google.translate.api.key:}")
    private String translateApiKey;
    
    private final RestTemplate restTemplate = new RestTemplate();
    
    public String translate(String text, String targetLanguage) {
        if (translateApiKey == null || translateApiKey.isEmpty()) {
            return text;
        }
        
        try {
            String apiUrl = "https://translation.googleapis.com/language/translate/v2?key=" + translateApiKey;
            
            Map<String, Object> request = Map.of(
                "q", text,
                "target", targetLanguage,
                "format", "text"
            );
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);
            
            ResponseEntity<Map> response = restTemplate.exchange(apiUrl, HttpMethod.POST, entity, Map.class);
            
            Map<String, Object> data = (Map<String, Object>) response.getBody().get("data");
            List<Map<String, Object>> translations = (List<Map<String, Object>>) data.get("translations");
            
            return (String) translations.get(0).get("translatedText");
            
        } catch (Exception e) {
            return text;
        }
    }
    
    public Map<String, String> translateBatch(List<String> texts, String targetLanguage) {
        Map<String, String> translations = new HashMap<>();
        for (String text : texts) {
            translations.put(text, translate(text, targetLanguage));
        }
        return translations;
    }
}
