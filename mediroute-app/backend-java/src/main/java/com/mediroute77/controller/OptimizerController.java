package com.mediroute77.controller;

import com.mediroute77.dto.OptimizeResponse;
import com.mediroute77.service.OptimizerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class OptimizerController {

    private final OptimizerService optimizerService;

    public OptimizerController(OptimizerService optimizerService) {
        this.optimizerService = optimizerService;
    }

    @PostMapping("/optimize")
    public ResponseEntity<OptimizeResponse> optimize(@RequestBody Map<String, String> request) {
        String mode = request.getOrDefault("mode", "both");
        OptimizeResponse response = optimizerService.optimize(mode);
        return ResponseEntity.ok(response);
    }
}
