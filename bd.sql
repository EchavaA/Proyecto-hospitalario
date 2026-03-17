-- Crear base de datos
CREATE DATABASE hospital_db;

-- Conectarse a la base
\c hospital_db

-- Tabla principal de usuarios
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL
);

-- Tabla principal de datos hospitalarios
CREATE TABLE hospital_data (
    id SERIAL PRIMARY KEY,
    patient_id VARCHAR(50),
    admissions INT,
    discharges INT,
    avg_los FLOAT,
    bed_days INT,
    bed_capacity INT,
    readmit_prob FLOAT,
    date DATE,
    hour INT,
    specialty VARCHAR(100),
    age INT,
    gender VARCHAR(10),
    region VARCHAR(100),
    site_id VARCHAR(50),
    service_line VARCHAR(100),
    occupied_beds INT
);

-- Tabla para mapeo dinámico de columnas
CREATE TABLE column_mapping (
    id SERIAL PRIMARY KEY,
    source_col VARCHAR(100),
    target_col VARCHAR(100)
);

-- Tabla de auditoría
CREATE TABLE audit_log (
    id SERIAL PRIMARY KEY,
    action VARCHAR(100),
    username VARCHAR(50),
    details TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);