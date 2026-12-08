package com.budiluhur.spring.catalog.api.config;

import org.junit.jupiter.api.Test;

import java.util.Base64;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class JwtUtilsTest {
    private final JwtUtils jwtUtils = new JwtUtils(
            Base64.getEncoder().encodeToString(new byte[32]));

    @Test
    void generatedTokenIsValidAndContainsUsername() {
        String token = jwtUtils.generateToken("admin");

        assertTrue(jwtUtils.isTokenValid(token));
        assertEquals("admin", jwtUtils.extractUsername(token));
    }

    @Test
    void malformedTokenIsRejected() {
        assertFalse(jwtUtils.isTokenValid("not-a-jwt"));
    }
}
