INSERT INTO daily_report (report_date, org_id, total_km)
VALUES ($1, $2, $3)
ON CONFLICT (report_date, org_id) DO UPDATE SET
  total_km = EXCLUDED.total_km;
