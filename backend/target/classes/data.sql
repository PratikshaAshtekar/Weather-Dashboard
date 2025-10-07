-- Sample data for development
INSERT INTO users (username, email, password, created_at, updated_at) VALUES 
('admin', 'admin@example.com', 'password', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('user1', 'user1@example.com', 'password', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

INSERT INTO locations (name, latitude, longitude, country, state, is_default, created_at, updated_at, user_id) VALUES 
('New York', 40.7128, -74.0060, 'US', 'NY', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1),
('London', 51.5074, -0.1278, 'UK', 'England', false, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1),
('Tokyo', 35.6762, 139.6503, 'JP', 'Tokyo', false, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1);

INSERT INTO alerts (name, condition, threshold, is_active, created_at, updated_at, user_id, location_id) VALUES 
('High Temperature Alert', 'temperature_above', 30.0, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1, 1),
('Low Humidity Alert', 'humidity_below', 30.0, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1, 1);
