"""
RADIPRIOR - Urgency Engine
Computes transparent priority scores for radiology imaging studies.

Formula:
urgency_score = (0.70 * AI_confidence) + (0.20 * finding_priority) + (0.10 * waiting_time_factor)

Priority Tiers:
- 80 - 100 : HIGH (Red)
- 50 - 79  : MEDIUM (Amber)
- 0  - 49  : LOW (Green)
"""

# Base priority score mapping for chest X-ray findings (0 - 100)
FINDING_PRIORITY_MAP = {
    "Pneumothorax suspected": 100.0,
    "Pneumothorax": 100.0,
    "Pleural Effusion": 75.0,
    "Consolidation": 70.0,
    "Atelectasis": 60.0,
    "Cardiomegaly": 55.0,
    "Infiltration": 50.0,
    "Nodule": 40.0,
    "No urgent finding": 10.0,
    "Normal": 10.0
}

def calculate_urgency_score(confidence: float, finding: str, waiting_time_min: int) -> dict:
    """
    Computes urgency score and returns detailed components for transparent UI display.
    
    :param confidence: AI prediction confidence percentage (0.0 to 100.0)
    :param finding: Identified clinical finding string
    :param waiting_time_min: Queue waiting time in minutes
    :return: dict with score, tier, and breakdown factors
    """
    # 1. AI Confidence Factor (0 - 100)
    conf_factor = max(0.0, min(100.0, float(confidence)))
    
    # 2. Finding Priority Factor (0 - 100)
    finding_priority = FINDING_PRIORITY_MAP.get(finding, 30.0)
    
    # 3. Waiting Time Factor (capped at 100, ~30 mins = 100%)
    waiting_factor = min(100.0, float(waiting_time_min) * 3.33)
    
    # Calculate weighted urgency score
    raw_score = (0.70 * conf_factor) + (0.20 * finding_priority) + (0.10 * waiting_factor)
    urgency_score = round(max(0.0, min(100.0, raw_score)), 1)
    
    # Classify priority tier
    if urgency_score >= 80.0:
        priority = "HIGH"
    elif urgency_score >= 50.0:
        priority = "MEDIUM"
    else:
        priority = "LOW"
        
    return {
        "urgency_score": int(round(urgency_score)),
        "urgency_score_raw": urgency_score,
        "priority": priority,
        "factors": {
            "ai_confidence_contrib": round(0.70 * conf_factor, 1),
            "finding_priority_contrib": round(0.20 * finding_priority, 1),
            "waiting_time_contrib": round(0.10 * waiting_factor, 1),
            "ai_confidence_pct": round(conf_factor, 1),
            "finding_priority_score": round(finding_priority, 1),
            "waiting_time_min": waiting_time_min
        }
    }
