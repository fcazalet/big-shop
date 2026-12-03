package io.github.fcazalet.bigshop.catalog.controller;

import io.github.fcazalet.bigshop.catalog.model.response.PageResponse;
import io.github.fcazalet.bigshop.catalog.model.response.ProductResponse;
import io.github.fcazalet.bigshop.catalog.service.ProductService;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/products")
public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public PageResponse<ProductResponse> getProducts(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String category,
            @PageableDefault(size = 12, sort = "id", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        return PageResponse.from(productService.searchProducts(q, category, pageable));
    }

    @GetMapping("/{productId}")
    public ProductResponse getProduct(@PathVariable Long productId) {
        return productService.getProduct(productId);
    }

    @GetMapping("/slug/{urlKey}")
    public ProductResponse getProductBySlug(@PathVariable String urlKey) {
        return productService.getProductBySlug(urlKey);
    }
}
