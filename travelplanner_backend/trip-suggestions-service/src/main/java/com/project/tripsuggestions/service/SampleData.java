package com.project.tripsuggestions.service;

import java.math.BigDecimal;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

import com.project.tripsuggestions.dto.ActivitySuggestionDTO;
import com.project.tripsuggestions.dto.SuggestionDTO;

/**
 * {@code SampleData} provides an in-memory mock dataset containing predefined
 * travel suggestion records for multiple destinations.
 *
 * <p>This utility-style class is used as a lightweight data provider for the
 * Trip Suggestions microservice, especially useful during development,
 * prototyping, or testing environments where no external database or
 * API integration is configured.</p>
 *
 * <h2>Purpose:</h2>
 * <ul>
 *   <li>Simulate realistic travel recommendation data</li>
 *   <li>Serve as a static lookup source for {@link SuggestionServiceImpl}</li>
 *   <li>Allow predictable, code-driven suggestion behavior</li>
 * </ul>
 *
 * <h2>Dataset Contents:</h2>
 * <p>Each predefined {@link SuggestionDTO} includes:</p>
 * <ul>
 *   <li>Destination name (e.g., "Paris, France")</li>
 *   <li>Suggested number of days</li>
 *   <li>An optional note or travel tip</li>
 *   <li>A list of {@link ActivitySuggestionDTO} items describing activity details</li>
 * </ul>
 *
 * <p>Each activity entry typically includes:</p>
 * <ul>
 *   <li>Title and description</li>
 *   <li>Optional location</li>
 *   <li>Optional start and end times for scheduling</li>
 *   <li>Estimated cost</li>
 * </ul>
 *
 * <p>This class is not intended for production and does not perform any I/O
 * operations. All values are hardcoded and stored only in memory.</p>
 */
public class SampleData {

    /**
     * A public, statically initialized list of predefined suggestions.
     *
     * <p>This list is populated once at class load time and reused throughout
     * the application's lifecycle. It acts as the authoritative mock dataset
     * for the suggestions service.</p>
     */
    public static final List<SuggestionDTO> DATASET = create();

    /**
     * Constructs and returns the complete mock dataset of {@link SuggestionDTO}
     * objects, each containing embedded activity suggestions.
     *
     * <p>This method is invoked once to initialize the {@link #DATASET}.
     * All data is fully hardcoded.</p>
     *
     * @return a populated list of sample {@link SuggestionDTO} entries
     */
    private static List<SuggestionDTO> create() {
        List<SuggestionDTO> list = new ArrayList<>();

        // Paris sample entry
        SuggestionDTO paris = new SuggestionDTO();
        paris.setDestination("Paris, France");
        paris.setDays(3);
        paris.setNote("Buy museum passes in advance; metro is convenient.");
        List<ActivitySuggestionDTO> pActs = new ArrayList<>();

        ActivitySuggestionDTO a1 = new ActivitySuggestionDTO();
        a1.setTitle("Eiffel Tower visit");
        a1.setDescription("Morning visit to Eiffel Tower and photo ops.");
        a1.setLocation("Eiffel Tower");
        a1.setStartTime(LocalTime.of(9,0));
        a1.setEndTime(LocalTime.of(11,0));
        a1.setEstimatedCost(new BigDecimal("25.00"));
        pActs.add(a1);

        ActivitySuggestionDTO a2 = new ActivitySuggestionDTO();
        a2.setTitle("Louvre Museum");
        a2.setDescription("Visit the Louvre - reserve time slot.");
        a2.setLocation("Louvre");
        a2.setStartTime(LocalTime.of(11,30));
        a2.setEndTime(LocalTime.of(14,0));
        a2.setEstimatedCost(new BigDecimal("20.00"));
        pActs.add(a2);

        ActivitySuggestionDTO a3 = new ActivitySuggestionDTO();
        a3.setTitle("Seine Evening Cruise");
        a3.setDescription("Relaxing cruise with city views at sunset.");
        a3.setLocation("Seine");
        a3.setStartTime(LocalTime.of(19,0));
        a3.setEndTime(LocalTime.of(20,30));
        a3.setEstimatedCost(new BigDecimal("35.00"));
        pActs.add(a3);

        paris.setActivities(pActs);
        list.add(paris);

        // Goa sample entry
        SuggestionDTO goa = new SuggestionDTO();
        goa.setDestination("Goa, India");
        goa.setDays(2);
        goa.setNote("Best for beaches and seafood.");
        List<ActivitySuggestionDTO> gActs = new ArrayList<>();

        ActivitySuggestionDTO g1 = new ActivitySuggestionDTO();
        g1.setTitle("Baga Beach watersports");
        g1.setDescription("Try jet ski or parasailing.");
        g1.setEstimatedCost(new BigDecimal("30.00"));
        gActs.add(g1);

        ActivitySuggestionDTO g2 = new ActivitySuggestionDTO();
        g2.setTitle("Local seafood dinner");
        g2.setDescription("Dine at a beach shack for fresh seafood.");
        g2.setEstimatedCost(new BigDecimal("15.00"));
        gActs.add(g2);

        goa.setActivities(gActs);
        list.add(goa);

        // Tokyo sample entry
        SuggestionDTO tokyo = new SuggestionDTO();
        tokyo.setDestination("Tokyo, Japan");
        tokyo.setDays(3);
        tokyo.setNote("Public transport is excellent; get a prepaid card.");
        List<ActivitySuggestionDTO> tActs = new ArrayList<>();

        ActivitySuggestionDTO t1 = new ActivitySuggestionDTO();
        t1.setTitle("Akihabara electronics & anime walk");
        t1.setDescription("Explore shops and arcades in Akihabara.");
        t1.setEstimatedCost(new BigDecimal("10.00"));
        tActs.add(t1);

        ActivitySuggestionDTO t2 = new ActivitySuggestionDTO();
        t2.setTitle("Shinjuku Gyoen park visit");
        t2.setDescription("Relax in a large, well-kept garden.");
        t2.setEstimatedCost(new BigDecimal("5.00"));
        tActs.add(t2);

        tokyo.setActivities(tActs);
        list.add(tokyo);

        return list;
    }
}
