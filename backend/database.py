"""
RADIPRIOR // INTELLIGENCE COMMAND - Database Engine
Handles storage and retrieval of 30 realistic radiology imaging studies and live activity feed.
"""

import os
import sqlite3
import json
from datetime import datetime, timedelta
from sample_generator import generate_synthetic_cxr
from urgency_engine import calculate_urgency_score

DB_PATH = os.path.join(os.path.dirname(__file__), "radiprior.db")

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS studies (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        study_id TEXT UNIQUE NOT NULL,
        case_id TEXT NOT NULL,
        modality TEXT NOT NULL,
        finding TEXT NOT NULL,
        confidence REAL NOT NULL,
        urgency_score INTEGER NOT NULL,
        priority TEXT NOT NULL,
        status TEXT NOT NULL,
        waiting_time INTEGER NOT NULL,
        timestamp TEXT NOT NULL,
        image_url TEXT NOT NULL,
        heatmap_url TEXT NOT NULL,
        factors TEXT NOT NULL
    )
    """)
    
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS activity_log (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp TEXT NOT NULL,
        event TEXT NOT NULL,
        study_id TEXT,
        level TEXT NOT NULL
    )
    """)
    
    conn.commit()
    conn.close()

def seed_sample_data(force: bool = False):
    """
    Populates 30 realistic radiology studies with clinical distributions:
    - ~10% HIGH Priority (3 studies)
    - ~23% MEDIUM Priority (7 studies)
    - ~67% LOW Priority (20 studies)
    """
    init_db()
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("SELECT COUNT(*) FROM studies")
    count = cursor.fetchone()[0]
    
    if count >= 30 and not force:
        conn.close()
        return

    if force:
        cursor.execute("DELETE FROM studies")
        cursor.execute("DELETE FROM activity_log")
        conn.commit()

    # 30 Realistic Clinical Studies
    sample_cases = [
        # HIGH PRIORITY (3 studies)
        {"id": "RAD-2026-08142", "case": "CASE-08142", "finding": "Pneumothorax suspected", "conf": 96.4, "wait": 14, "status": "Awaiting Review"},
        {"id": "RAD-2026-08143", "case": "CASE-08143", "finding": "Pneumothorax suspected", "conf": 92.1, "wait": 18, "status": "Awaiting Review"},
        {"id": "RAD-2026-08144", "case": "CASE-08144", "finding": "Pulmonary edema suspected", "conf": 89.5, "wait": 22, "status": "Awaiting Review"},
        
        # MEDIUM PRIORITY (7 studies)
        {"id": "RAD-2026-08145", "case": "CASE-08145", "finding": "Pleural effusion suspected", "conf": 78.2, "wait": 11, "status": "Awaiting Review"},
        {"id": "RAD-2026-08146", "case": "CASE-08146", "finding": "Pneumonia suspected", "conf": 76.8, "wait": 16, "status": "Awaiting Review"},
        {"id": "RAD-2026-08147", "case": "CASE-08147", "finding": "Consolidation suspected", "conf": 74.0, "wait": 9, "status": "Awaiting Review"},
        {"id": "RAD-2026-08148", "case": "CASE-08148", "finding": "Pleural effusion suspected", "conf": 72.5, "wait": 24, "status": "Awaiting Review"},
        {"id": "RAD-2026-08149", "case": "CASE-08149", "finding": "Atelectasis suspected", "conf": 68.9, "wait": 13, "status": "Awaiting Review"},
        {"id": "RAD-2026-08150", "case": "CASE-08150", "finding": "Cardiomegaly suspected", "conf": 65.4, "wait": 8, "status": "Awaiting Review"},
        {"id": "RAD-2026-08151", "case": "CASE-08151", "finding": "Pneumonia suspected", "conf": 62.0, "wait": 29, "status": "Awaiting Review"},
        
        # LOW PRIORITY (20 studies)
        {"id": "RAD-2026-08152", "case": "CASE-08152", "finding": "No urgent finding", "conf": 12.3, "wait": 4, "status": "Routine"},
        {"id": "RAD-2026-08153", "case": "CASE-08153", "finding": "No urgent finding", "conf": 15.0, "wait": 6, "status": "Routine"},
        {"id": "RAD-2026-08154", "case": "CASE-08154", "finding": "No urgent finding", "conf": 18.2, "wait": 12, "status": "Routine"},
        {"id": "RAD-2026-08155", "case": "CASE-08155", "finding": "No urgent finding", "conf": 8.4, "wait": 19, "status": "Routine"},
        {"id": "RAD-2026-08156", "case": "CASE-08156", "finding": "No urgent finding", "conf": 14.1, "wait": 25, "status": "Routine"},
        {"id": "RAD-2026-08157", "case": "CASE-08157", "finding": "No urgent finding", "conf": 22.8, "wait": 31, "status": "Routine"},
        {"id": "RAD-2026-08158", "case": "CASE-08158", "finding": "No urgent finding", "conf": 11.0, "wait": 5, "status": "Routine"},
        {"id": "RAD-2026-08159", "case": "CASE-08159", "finding": "No urgent finding", "conf": 9.5, "wait": 17, "status": "Routine"},
        {"id": "RAD-2026-08160", "case": "CASE-08160", "finding": "No urgent finding", "conf": 16.4, "wait": 28, "status": "Routine"},
        {"id": "RAD-2026-08161", "case": "CASE-08161", "finding": "No urgent finding", "conf": 19.0, "wait": 36, "status": "Routine"},
        {"id": "RAD-2026-08162", "case": "CASE-08162", "finding": "No urgent finding", "conf": 10.2, "wait": 8, "status": "Routine"},
        {"id": "RAD-2026-08163", "case": "CASE-08163", "finding": "No urgent finding", "conf": 7.8, "wait": 15, "status": "Routine"},
        {"id": "RAD-2026-08164", "case": "CASE-08164", "finding": "No urgent finding", "conf": 13.6, "wait": 22, "status": "Routine"},
        {"id": "RAD-2026-08165", "case": "CASE-08165", "finding": "No urgent finding", "conf": 21.0, "wait": 40, "status": "Routine"},
        {"id": "RAD-2026-08166", "case": "CASE-08166", "finding": "No urgent finding", "conf": 12.9, "wait": 45, "status": "Routine"},
        {"id": "RAD-2026-08167", "case": "CASE-08167", "finding": "No urgent finding", "conf": 17.5, "wait": 50, "status": "Routine"},
        {"id": "RAD-2026-08168", "case": "CASE-08168", "finding": "No urgent finding", "conf": 14.8, "wait": 55, "status": "Routine"},
        {"id": "RAD-2026-08169", "case": "CASE-08169", "finding": "No urgent finding", "conf": 8.9, "wait": 60, "status": "Routine"},
        {"id": "RAD-2026-08170", "case": "CASE-08170", "finding": "No urgent finding", "conf": 19.8, "wait": 68, "status": "Routine"},
        {"id": "RAD-2026-08171", "case": "CASE-08171", "finding": "No urgent finding", "conf": 24.2, "wait": 75, "status": "Routine"},
    ]

    now = datetime.now()

    for idx, c in enumerate(sample_cases):
        img_url, heatmap_url = generate_synthetic_cxr(c["finding"], seed=2000 + idx)
        urg_res = calculate_urgency_score(c["conf"], c["finding"], c["wait"])
        ts_str = (now - timedelta(minutes=c["wait"])).strftime("%Y-%m-%d %H:%M:%S")

        cursor.execute("""
        INSERT OR REPLACE INTO studies 
        (study_id, case_id, modality, finding, confidence, urgency_score, priority, status, waiting_time, timestamp, image_url, heatmap_url, factors)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            c["id"],
            c["case"],
            "Portable AP Chest X-Ray",
            c["finding"],
            c["conf"],
            urg_res["urgency_score"],
            urg_res["priority"],
            c["status"],
            c["wait"],
            ts_str,
            img_url,
            heatmap_url,
            json.dumps(urg_res["factors"])
        ))

    # Initial Activity Log Seed
    initial_activities = [
        {"ts": (now - timedelta(seconds=12)).strftime("%H:%M:%S"), "event": "Priority queue optimization complete", "study": "RAD-2026-08142", "level": "HIGH"},
        {"ts": (now - timedelta(seconds=25)).strftime("%H:%M:%S"), "event": "High priority pneumothorax suspected", "study": "RAD-2026-08142", "level": "HIGH"},
        {"ts": (now - timedelta(seconds=45)).strftime("%H:%M:%S"), "event": "PyTorch Grad-CAM heatmap synthesized", "study": "RAD-2026-08143", "level": "MEDIUM"},
        {"ts": (now - timedelta(seconds=90)).strftime("%H:%M:%S"), "event": "New portable AP chest radiograph ingested", "study": "RAD-2026-08144", "level": "INFO"},
        {"ts": (now - timedelta(seconds=140)).strftime("%H:%M:%S"), "event": "AI neural engine batch inference active", "study": "SYSTEM", "level": "INFO"},
    ]

    for act in initial_activities:
        cursor.execute("""
        INSERT INTO activity_log (timestamp, event, study_id, level)
        VALUES (?, ?, ?, ?)
        """, (act["ts"], act["event"], act["study"], act["level"]))

    conn.commit()
    conn.close()
    print(f"[RADIPRIOR // INTELLIGENCE COMMAND] Successfully seeded {len(sample_cases)} clinical radiology studies.")

if __name__ == "__main__":
    init_db()
    seed_sample_data(force=True)
