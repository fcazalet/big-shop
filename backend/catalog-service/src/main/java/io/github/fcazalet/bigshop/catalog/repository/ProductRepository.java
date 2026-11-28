package io.github.fcazalet.bigshop.catalog.repository;

import io.github.fcazalet.bigshop.catalog.model.db.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
    Optional<Product> findByUrlKey(String urlKey);
}
