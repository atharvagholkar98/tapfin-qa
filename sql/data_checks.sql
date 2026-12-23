-- check: missing_telemetry
SELECT a.asset_id, a.org_id
FROM assets AS a
LEFT JOIN telemetry AS t
  ON t.asset_id = a.asset_id
  AND t.reading_ts >= $1::DATE
  AND t.reading_ts < $1::DATE + INTERVAL '1 day'
WHERE t.asset_id IS NULL
ORDER BY a.asset_id;

-- check: duplicate_readings
SELECT asset_id, TO_CHAR(reading_ts, 'YYYY-MM-DD HH24:MI:SS') AS reading_ts,
       COUNT(*)::INTEGER AS reading_count
FROM telemetry
GROUP BY asset_id, reading_ts
HAVING COUNT(*) > 1
ORDER BY asset_id, reading_ts;

-- check: backwards_readings
SELECT DISTINCT current_reading.asset_id,
       TO_CHAR(previous_reading.reading_ts, 'YYYY-MM-DD HH24:MI:SS') AS previous_time,
       previous_reading.odometer_km::TEXT AS previous_km,
       TO_CHAR(current_reading.reading_ts, 'YYYY-MM-DD HH24:MI:SS') AS current_time,
       current_reading.odometer_km::TEXT AS current_km
FROM telemetry AS previous_reading
JOIN telemetry AS current_reading
  ON current_reading.asset_id = previous_reading.asset_id
  AND current_reading.reading_ts > previous_reading.reading_ts
WHERE current_reading.odometer_km < previous_reading.odometer_km
  AND NOT EXISTS (
    SELECT 1
    FROM telemetry AS between_reading
    WHERE between_reading.asset_id = previous_reading.asset_id
      AND between_reading.reading_ts > previous_reading.reading_ts
      AND between_reading.reading_ts < current_reading.reading_ts
  )
ORDER BY current_reading.asset_id, previous_time, "current_time";

-- check: daily_distance
SELECT asset_id, TO_CHAR(reading_ts::DATE, 'YYYY-MM-DD') AS reading_date,
       (MAX(odometer_km) - MIN(odometer_km))::TEXT AS distance_km
FROM telemetry
GROUP BY asset_id, reading_ts::DATE
ORDER BY asset_id, reading_ts::DATE;

-- check: organisation_totals
SELECT COALESCE(a.org_id, report.org_id) AS org_id,
       TO_CHAR(COALESCE(distance.reading_date, report.report_date), 'YYYY-MM-DD') AS report_date,
       SUM(distance.distance_km)::TEXT AS computed_km,
       report.total_km::TEXT AS reported_km,
       (SUM(distance.distance_km) - report.total_km)::TEXT AS difference_km
FROM assets AS a
JOIN (
  SELECT asset_id, reading_ts::DATE AS reading_date,
         MAX(odometer_km) - MIN(odometer_km) AS distance_km
  FROM telemetry
  GROUP BY asset_id, reading_ts::DATE
) AS distance ON distance.asset_id = a.asset_id
FULL JOIN daily_report AS report
  ON report.org_id = a.org_id AND report.report_date = distance.reading_date
GROUP BY COALESCE(a.org_id, report.org_id),
         COALESCE(distance.reading_date, report.report_date), report.total_km
ORDER BY org_id, report_date;
