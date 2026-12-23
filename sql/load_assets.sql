INSERT INTO assets (asset_id, org_id, vehicle_type, financed_by)
VALUES ($1, $2, $3, $4)
ON CONFLICT (asset_id) DO UPDATE SET
  org_id = EXCLUDED.org_id,
  vehicle_type = EXCLUDED.vehicle_type,
  financed_by = EXCLUDED.financed_by;
