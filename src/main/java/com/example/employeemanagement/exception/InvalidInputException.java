package com.example.employeemanagement.exception;

/** Thrown when a request parameter is invalid (for example a bad report value). Becomes HTTP 400. */
public class InvalidInputException extends RuntimeException {

    public InvalidInputException(String message) {
        super(message);
    }
}
