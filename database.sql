CREATE DATABASE IF NOT EXISTS biodata_mikail;

USE biodata_mikail;


CREATE TABLE IF NOT EXISTS messages (

    id INT AUTO_INCREMENT PRIMARY KEY,

    nama VARCHAR(100) NOT NULL,

    pesan TEXT NOT NULL,

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP

);


-- Contoh data

INSERT INTO messages
(nama, pesan)
VALUES
(
    'Mikail',
    'Website biodata saya sudah dibuat!'
);


-- Melihat data

SELECT *
FROM messages
ORDER BY created_at DESC;