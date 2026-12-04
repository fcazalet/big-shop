package io.github.fcazalet.bigshop.catalog.model.response;

import org.springframework.data.domain.Page;

import java.util.List;

/**
 * Stable pagination envelope returned by list endpoints, instead of a raw
 * Spring Data {@link Page} whose serialization is not API-stable.
 */
public record PageResponse<T>(List<T> items, int page, int size, long total) {

    public static <T> PageResponse<T> from(Page<T> page) {
        return new PageResponse<>(page.getContent(), page.getNumber(), page.getSize(), page.getTotalElements());
    }
}
