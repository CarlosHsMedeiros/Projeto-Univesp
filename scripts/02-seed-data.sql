-- Insert sample neighborhoods
INSERT INTO neighborhoods (name) VALUES
  ('Centro'),
  ('Jardim das Flores'),
  ('Vila Nova'),
  ('Parque Industrial'),
  ('Bela Vista')
ON CONFLICT (name) DO NOTHING;

-- Insert sample residences
INSERT INTO residences (address, neighborhood_id, type, area_sqm, status) VALUES
  ('Rua das Acácias, 123', 1, 'Apartamento', 85.50, 'active'),
  ('Av. Principal, 456', 2, 'Casa', 150.00, 'active'),
  ('Rua dos Lírios, 789', 3, 'Apartamento', 65.00, 'active'),
  ('Rua Industrial, 321', 4, 'Galpão', 500.00, 'active'),
  ('Av. Bela Vista, 654', 5, 'Casa', 200.00, 'active');
