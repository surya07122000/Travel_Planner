package com.project.tripsuggestions;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

/**
 * {@code TripSuggestionsServiceApplication} serves as the main entry point for the
 * Trip Suggestions microservice within the Travel Planner system.
 *
 * <p>This Spring Boot application is responsible for generating travel-related
 * suggestions such as recommended activities, itinerary ideas, and estimated costs
 * based on user-selected destinations and trip duration.</p>
 *
 * <h2>Purpose and Functionality:</h2>
 * <ul>
 *   <li>Bootstraps and initializes the Trip Suggestions microservice.</li>
 *   <li>Registers the service with a discovery server (e.g., Eureka) for
 *       automatic service discovery by other microservices.</li>
 *   <li>Serves as a backend computation engine for providing destination-based suggestions.</li>
 * </ul>
 *
 * <h2>Key Annotations:</h2>
 * <ul>
 *   <li>{@link SpringBootApplication} — Indicates that this class is the main Spring Boot
 *       configuration class and triggers component scanning, auto-configuration, and bootstrapping.</li>
 *
 *   <li>{@link EnableDiscoveryClient} — Enables Spring Cloud Discovery Client functionality,
 *       allowing this microservice to register with a service registry (such as Eureka Server)
 *       so that other services can find and communicate with it.</li>
 * </ul>
 *
 * <h2>Service Registration:</h2>
 * <p>Once started, this microservice registers itself with the discovery server and becomes
 * available to other components such as the Travel Planner backend, which communicates with
 * it via Feign clients.</p>
 *
 * <h2>Execution:</h2>
 * <p>The {@code main()} method invokes {@code SpringApplication.run()}, which initializes
 * the Spring application context, sets up all beans, registers the microservice, and
 * starts the embedded server.</p>
 *
 * <h2>Console Output:</h2>
 * <p>On successful startup, the message
 * {@code "trip suggestion service started"} is printed to the system output for confirmation.</p>
 *
 * @author
 *   Travel Planner Team
 * @version 1.0
 * @since 2025-11-13
 *
 * @see org.springframework.boot.SpringApplication
 * @see org.springframework.cloud.client.discovery.EnableDiscoveryClient
 */
@SpringBootApplication
@EnableDiscoveryClient
public class TripSuggestionsServiceApplication {

    /**
     * The main method that bootstraps the Trip Suggestions microservice.
     *
     * <p>Executes the Spring Boot application and triggers application initialization,
     * auto-configuration, and service registration with the service discovery server.</p>
     *
     * @param args optional runtime arguments passed to the application
     */
    public static void main(String[] args) {
        SpringApplication.run(TripSuggestionsServiceApplication.class, args);
        System.out.println("trip suggestion service started");
    }
}
