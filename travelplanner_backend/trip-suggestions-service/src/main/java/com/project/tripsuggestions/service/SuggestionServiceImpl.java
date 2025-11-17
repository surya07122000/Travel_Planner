package com.project.tripsuggestions.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.project.tripsuggestions.dto.ActivitySuggestionDTO;
import com.project.tripsuggestions.dto.SuggestionDTO;

/**
 * Implementation of {@link SuggestionService} that retrieves suggestion data
 * from the static dataset located in {@link SampleData}.
 *
 * <p>This class performs lightweight matching and constructs a response
 * that may adjust the number of recommended activities based on the
 * requested number of trip days.</p>
 *
 * <h2>Features:</h2>
 * <ul>
 *   <li>Case-insensitive destination matching</li>
 *   <li>Day-based activity limiting (approx. 3 per day)</li>
 *   <li>Fallback suggestion when a destination is not found</li>
 * </ul>
 *
 * <p>This implementation is simple and suitable for testing or early development.</p>
 */
@Service
public class SuggestionServiceImpl implements SuggestionService {

    /**
     * Internal reference to the static mock dataset provided by {@link SampleData}.
     */
    private final List<SuggestionDTO> dataset = SampleData.DATASET;

    /**
     * {@inheritDoc}
     *
     * <p>If the requested destination matches a predefined suggestion entry,
     * a shallow copy is created and populated with:</p>
     * <ul>
     *   <li>Destination</li>
     *   <li>Calculated days</li>
     *   <li>Subset of activities</li>
     *   <li>Note</li>
     * </ul>
     *
     * <p>If no match is found, a fallback suggestion with a generic activity is returned.</p>
     */
    @Override
    public SuggestionDTO getSuggestions(String destination, int days) {
        if (destination == null) return null;

        for (SuggestionDTO s : dataset) {
            if (s.getDestination().equalsIgnoreCase(destination.trim())) {

                SuggestionDTO copy = new SuggestionDTO();
                copy.setDestination(s.getDestination());
                copy.setNote(s.getNote());

                int useDays = days > 0 ? Math.min(days, s.getDays()) : s.getDays();
                copy.setDays(useDays);

                List<ActivitySuggestionDTO> activities = new ArrayList<>();
                for (ActivitySuggestionDTO a : s.getActivities()) {
                    activities.add(a);
                    if (activities.size() >= useDays * 3) break;
                }

                copy.setActivities(activities);
                return copy;
            }
        }

        // Fallback suggestion when destination is unknown
        SuggestionDTO fallback = new SuggestionDTO();
        fallback.setDestination(destination);
        fallback.setDays(days > 0 ? days : 1);

        ActivitySuggestionDTO a = new ActivitySuggestionDTO();
        a.setTitle("Local highlights walking tour");
        a.setDescription("Simple walking tour to see main highlights.");
        a.setEstimatedCost(new BigDecimal("10.00"));

        fallback.setActivities(List.of(a));
        fallback.setNote("No curated suggestions found; fallback generic plan.");
        return fallback;
    }
}
