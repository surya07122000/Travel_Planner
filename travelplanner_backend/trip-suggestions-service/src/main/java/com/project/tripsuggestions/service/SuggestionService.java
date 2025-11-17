package com.project.tripsuggestions.service;

import com.project.tripsuggestions.dto.SuggestionDTO;

/**
 * {@code SuggestionService} defines the service contract for generating or retrieving
 * travel suggestions based on a destination name and an optional duration in days.
 *
 * <p>Implementations of this interface may retrieve suggestions from:</p>
 * <ul>
 *   <li>Static mock data (e.g., {@link SampleData})</li>
 *   <li>External APIs</li>
 *   <li>Databases</li>
 *   <li>AI/ML recommendation engines</li>
 * </ul>
 *
 * <p>This abstraction allows the Trip Suggestions microservice to evolve independently
 * of the data source or recommendation logic.</p>
 */
public interface SuggestionService {

    /**
     * Retrieves suggestion data for a given destination, optionally tailoring
     * the results based on the number of trip days desired.
     *
     * @param destination the destination name (must not be null or blank)
     * @param days optional trip duration in days; may be zero to ignore filtering
     * @return a fully populated {@link SuggestionDTO}, or {@code null} if the
     *         destination does not match any known suggestion record
     */
    SuggestionDTO getSuggestions(String destination, int days);
}
