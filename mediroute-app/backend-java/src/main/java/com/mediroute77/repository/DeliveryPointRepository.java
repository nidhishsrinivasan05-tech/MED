package com.mediroute77.repository;

import com.mediroute77.model.DeliveryPoint;
import com.mediroute77.model.Priority;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeliveryPointRepository extends JpaRepository<DeliveryPoint, String> {
    List<DeliveryPoint> findByPriority(Priority priority);
    List<DeliveryPoint> findByNameContainingIgnoreCase(String name);
}
