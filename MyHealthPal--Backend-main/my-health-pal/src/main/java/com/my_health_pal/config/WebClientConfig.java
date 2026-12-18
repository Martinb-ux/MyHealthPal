package com.my_health_pal.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class WebClientConfig {

    @Value("${flask.api.url}")
    private String flaskApiUrl;

    @Bean
    public WebClient webClient() {
        return WebClient.builder()
                .baseUrl(flaskApiUrl)
                .build();
    }
}
