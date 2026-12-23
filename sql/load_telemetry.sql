INSERT INTO telemetry (source_row, asset_id, reading_ts, odometer_km, battery_soc)
VALUES ($1, $2, $3, $4, $5)
ON CONFLICT (source_row) DO UPDATE SET
  asset_id = EXCLUDED.asset_id,
  reading_ts = EXCLUDED.reading_ts,
  odometer_km = EXCLUDED.odometer_km,
  battery_soc = EXCLUDED.battery_soc;
