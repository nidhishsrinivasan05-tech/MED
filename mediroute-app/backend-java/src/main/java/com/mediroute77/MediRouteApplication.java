package com.mediroute77;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class MediRouteApplication {
    public static void main(String[] args) {
        SpringApplication.run(MediRouteApplication.class, args);
    }
}
