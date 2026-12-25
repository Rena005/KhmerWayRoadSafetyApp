-- Idempotent seed data for Phnom Penh road hazards
INSERT INTO hazards (code, title, location, category, distance, severity, confirmations, status, x, y, description, notes, accessible)
VALUES
  ('KW-2041', 'Flooded road', 'Street 163, Russian Market', 0, '0.8 km', 'High', 12, 'Confirmed', 44, 70, 'Standing rainwater covering both lanes after afternoon rain.', 'Avoid low-clearance vehicles near the intersection.', 'Yes, with caution'),
  ('KW-2040', 'Road damage ahead', 'Street 289, Toul Kork', 1, '1.2 km', 'Medium', 8, 'Confirmed', 28, 39, 'Deep potholes along the right lane approaching the school zone.', 'Slow down, especially for motorcycles.', 'Yes, with caution'),
  ('KW-2039', 'Poor street lighting', 'Chbar Ampov, National Road 1', 2, '2.4 km', 'Low', 5, 'Pending', 72, 76, 'Several consecutive street lamps are currently out after sunset.', 'Keep headlights on and stay alert for pedestrians.', 'Yes'),
  ('KW-2038', 'Road construction', 'Monivong Boulevard', 5, '1.6 km', 'Medium', 4, 'Pending', 52, 35, 'Partial lane closure for drainage upgrade works.', 'Expect slow-moving traffic during peak hours.', 'Yes, with caution')
ON CONFLICT (code) DO NOTHING;
