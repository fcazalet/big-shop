package io.github.fcazalet.bigshop.catalog.service;

import io.github.fcazalet.bigshop.catalog.mapper.ProductMapper;
import io.github.fcazalet.bigshop.catalog.model.db.Product;
import io.github.fcazalet.bigshop.catalog.model.response.ProductResponse;
import io.github.fcazalet.bigshop.catalog.repository.ProductRepository;
import io.github.fcazalet.bigshop.catalog.repository.spec.ProductSpecifications;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public Page<ProductResponse> searchProducts(String q, String category, Pageable pageable) {
        Specification<Product> spec = Specification
                .where(ProductSpecifications.hasKeyword(q))
                .and(ProductSpecifications.hasCategory(category));

        // Exécution de la requête paginée + mapping vers DTO
        return productRepository.findAll(spec, pageable)
                .map(ProductMapper::toResponse);
    }

    public ProductResponse getProduct(Long id) {
        Optional<Product> oproduct = productRepository.findById(id);
        if (!oproduct.isPresent()) return null;

        return ProductMapper.toResponse(oproduct.get());
    }

    public ProductResponse getProductBySlug(String urlKey) {
        Optional<Product> oproduct = productRepository.findByUrlKey(urlKey);
        if (!oproduct.isPresent()) return null;

        return ProductMapper.toResponse(oproduct.get());
    }
}
