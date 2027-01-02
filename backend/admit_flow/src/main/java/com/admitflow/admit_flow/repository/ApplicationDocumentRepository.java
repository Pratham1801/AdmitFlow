
package com.admitflow.admit_flow.repository;

import com.admitflow.admit_flow.entity.ApplicationDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationDocumentRepository
        extends JpaRepository<ApplicationDocument, Long> {

    List<ApplicationDocument> findByApplicationId(Long applicationId);

    Optional<ApplicationDocument> findByIdAndApplicationId(
            Long id,
            Long applicationId
    );

    long countByApplicationId(Long applicationId);
}
