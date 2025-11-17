package com.project.tripsuggestions.controller;

import com.project.tripsuggestions.dto.SuggestionDTO;
import com.project.tripsuggestions.service.SuggestionService;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

/**
 * {@code SuggestionController} is a REST controller that exposes public API endpoints
 * used to fetch travel suggestions based on a destination and trip duration.
 *
 * <p>This controller acts as the presentation/API layer for the Trip Suggestions
 * microservice. It receives incoming HTTP requests from external clients or other
 * microservices (such as the main Travel Planner backend) and delegates the
 * business logic to {@link SuggestionService}.</p>
 *
 * <h2>Primary Responsibilities:</h2>
 * <ul>
 *   <li>Accept destination-based suggestion queries</li>
 *   <li>Validate request parameters (e.g., non-empty destination, non-negative duration)</li>
 *   <li>Invoke the service layer to generate recommendation data</li>
 *   <li>Return structured JSON responses using {@link SuggestionDTO}</li>
 * </ul>
 *
 * <h2>Request Validation:</h2>
 * <p>This controller uses Bean Validation annotations such as
 * {@link NotBlank} and {@link Min} to ensure that incoming parameters are
 * valid before passing them to the service layer.</p>
 *
 * <h2>Endpoint Structure:</h2>
 * <pre>
 * GET /api/suggestions/{destination}?days=2
 * </pre>
 *
 * <h2>Example Usage:</h2>
 * <pre>{@code
 * GET /api/suggestions/London?days=4
 * }</pre>
 *
 * <p>If suggestions are not available for the provided destination,
 * a 404 (Not Found) response is returned.</p>
 *
 * @see com.project.tripsuggestions.service.SuggestionService
 * @see com.project.tripsuggestions.dto.SuggestionDTO
 */
@RestController
@RequestMapping("/api/suggestions")
@Validated
public class SuggestionController {

    private final SuggestionService suggestionService;

    /**
     * Constructor for injecting the {@link SuggestionService} dependency.
     *
     * @param suggestionService the service responsible for generating travel suggestions
     */
    @Autowired
    public SuggestionController(SuggestionService suggestionService) {
        this.suggestionService = suggestionService;
    }

    /**
     * Generates travel suggestions for a given destination and optional number of days.
     *
     * <p>This endpoint accepts the destination name as a path variable and the
     * number of days as an optional query parameter. If {@code days} is not
     * provided, it defaults to {@code 0}.</p>
     *
     * <h3>Validation Rules:</h3>
     * <ul>
     *   <li>{@code destination} must not be blank</li>
     *   <li>{@code days} must be a non-negative integer</li>
     * </ul>
     *
     * <h3>Example Request:</h3>
     * <pre>
     * GET /api/suggestions/Tokyo?days=5
     * </pre>
     *
     * <h3>Response Behavior:</h3>
     * <ul>
     *   <li>Returns {@code 200 OK} with a {@link SuggestionDTO} body if suggestions exist</li>
     *   <li>Returns {@code 404 Not Found} if no suggestions can be generated</li>
     * </ul>
     *
     * @param destination the destination for which recommendations should be generated
     * @param days        optional number of days for the trip (defaults to 0)
     * @return a {@link ResponseEntity} containing a {@link SuggestionDTO} or {@code 404 Not Found}
     */
    @GetMapping("/{destination}")
    public ResponseEntity<SuggestionDTO> getSuggestions(
            @PathVariable("destination") @NotBlank String destination,
            @RequestParam(name = "days", required = false, defaultValue = "0") @Min(0) int days) {

        SuggestionDTO result = suggestionService.getSuggestions(destination, days);

        if (result == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(result);
    }
}
