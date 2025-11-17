package com.project.tripsuggestions.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

/**
 * {@code ActivitySuggestionDTO} represents a single suggested activity recommended
 * by the Trip Suggestions microservice.
 *
 * <p>This DTO is part of the suggestion response returned to the caller
 * (typically the Travel Planner backend). It describes a recommended activity
 * including details such as title, description, location, suggested date,
 * optional time range, and estimated cost.</p>
 *
 * <h2>Purpose:</h2>
 * <ul>
 *   <li>Transfer activity suggestion data between service layers</li>
 *   <li>Serve as an individual activity element inside {@link SuggestionDTO}</li>
 *   <li>Provide structured, non-entity data for lightweight communication
 *       across microservices</li>
 * </ul>
 *
 * <h2>Fields:</h2>
 * <ul>
 *   <li>{@code title} – summary/name of the activity</li>
 *   <li>{@code description} – details of the recommended activity</li>
 *   <li>{@code location} – place where the activity is carried out</li>
 *   <li>{@code suggestedDate} – date the activity is recommended for</li>
 *   <li>{@code startTime}/{@code endTime} – optional time window</li>
 *   <li>{@code estimatedCost} – approximate expense for the activity</li>
 * </ul>
 *
 * <p>This DTO only contains fields, constructors, and accessor methods.
 * It does not contain logic.</p>
 */
public class ActivitySuggestionDTO {

    private String title;
    private String description;
    private String location;
    private LocalDate suggestedDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private BigDecimal estimatedCost;

    /**
     * Default no-arguments constructor.
     */
    public ActivitySuggestionDTO() {}

    /** @return the recommended activity title */
    public String getTitle() { return title; }

    /** @param title the short name of the suggested activity */
    public void setTitle(String title) { this.title = title; }

    /** @return a detailed explanation of the activity */
    public String getDescription() { return description; }

    /** @param description descriptive information about the activity */
    public void setDescription(String description) { this.description = description; }

    /** @return the physical or notable location for the activity */
    public String getLocation() { return location; }

    /** @param location suggested location where the activity occurs */
    public void setLocation(String location) { this.location = location; }

    /** @return the date the activity is suggested for */
    public LocalDate getSuggestedDate() { return suggestedDate; }

    /** @param suggestedDate recommended date for scheduling the activity */
    public void setSuggestedDate(LocalDate suggestedDate) { this.suggestedDate = suggestedDate; }

    /** @return the recommended starting time of the activity */
    public LocalTime getStartTime() { return startTime; }

    /** @param startTime optional start time for the activity */
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }

    /** @return the recommended ending time of the activity */
    public LocalTime getEndTime() { return endTime; }

    /** @param endTime optional end time for the activity */
    public void setEndTime(LocalTime endTime) { this.endTime = endTime; }

    /** @return the approximate estimated cost of the activity */
    public BigDecimal getEstimatedCost() { return estimatedCost; }

    /** @param estimatedCost estimated cost associated with the activity */
    public void setEstimatedCost(BigDecimal estimatedCost) { this.estimatedCost = estimatedCost; }
}
