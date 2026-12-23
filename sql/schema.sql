CREATE TABLE IF NOT EXISTS assets (
  asset_id TEXT PRIMARY KEY,
  org_id TEXT NOT NULL,
  vehicle_type TEXT NOT NULL,
  financed_by TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS telemetry (
  source_row INTEGER PRIMARY KEY,
  asset_id TEXT NOT NULL REFERENCES assets(asset_id),
  reading_ts TIMESTAMP WITHOUT TIME ZONE NOT NULL,
  odometer_km NUMERIC NOT NULL,
  battery_soc NUMERIC NOT NULL CHECK (battery_soc BETWEEN 0 AND 100)
);

CREATE TABLE IF NOT EXISTS daily_report (
  report_date DATE NOT NULL,
  org_id TEXT NOT NULL,
  total_km NUMERIC NOT NULL,
  PRIMARY KEY (report_date, org_id)
);
