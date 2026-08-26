"""
RADIPRIOR - Synthetic Chest X-Ray & Grad-CAM Heatmap Asset Generator
Generates realistic thoracic radiographs and matching visual attention overlays for demo studies.
"""

import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

MEDIA_DIR = os.path.join(os.path.dirname(__file__), "static")
IMAGES_DIR = os.path.join(MEDIA_DIR, "images")
HEATMAPS_DIR = os.path.join(MEDIA_DIR, "heatmaps")

os.makedirs(IMAGES_DIR, exist_ok=True)
os.makedirs(HEATMAPS_DIR, exist_ok=True)

def generate_synthetic_cxr(finding: str, seed: int = 42) -> tuple[str, str]:
    """
    Generates a synthetic thoracic radiograph PNG and a corresponding Grad-CAM heatmap PNG.
    Returns relative paths (e.g. 'images/sample_1001.png', 'heatmaps/sample_1001.png').
    """
    np.random.seed(seed)
    width, height = 512, 512
    
    # Base dark background
    base = np.zeros((height, width), dtype=np.float32) + 25
    
    # Create rib cage & spine texture
    y, x = np.ogrid[:height, :width]
    center_x, center_y = width / 2, height / 2
    
    # Spine center shadow
    spine = np.exp(-((x - center_x) ** 2) / 600.0) * 80
    base += spine
    
    # Rib contours
    for i in range(5, 18):
        rib_y = i * 28
        rib = np.exp(-((y - (rib_y + np.sin(x/40.0)*15)) ** 2) / 100.0) * 45
        base += rib
        
    # Lung fields (translucent low-density regions)
    left_lung_mask = ((x - (center_x - 110))**2 / 70**2 + (y - (center_y - 20))**2 / 140**2) <= 1.0
    right_lung_mask = ((x - (center_x + 110))**2 / 70**2 + (y - (center_y - 20))**2 / 140**2) <= 1.0
    
    base[left_lung_mask] -= 22
    base[right_lung_mask] -= 22
    
    # Cardiac silhouette
    heart_mask = ((x - (center_x - 30))**2 / 75**2 + (y - (center_y + 60))**2 / 75**2) <= 1.0
    base[heart_mask] += 65
    
    # Clavicles
    clavicle_left = np.exp(-((y - (90 + (x - 100)*0.15))**2) / 40.0) * (x < 240) * (x > 60) * 70
    clavicle_right = np.exp(-((y - (90 + (412 - x)*0.15))**2) / 40.0) * (x > 272) * (x < 452) * 70
    base += clavicle_left + clavicle_right
    
    # Anomaly location based on finding
    anomaly_center = (256, 256)
    anomaly_intensity = 0.0
    
    if "Pneumothorax" in finding:
        anomaly_center = (center_x + 110, center_y - 60)  # Right upper lung pleural space
        anomaly_intensity = 95
    elif "Pleural Effusion" in finding:
        anomaly_center = (center_x - 100, center_y + 110)  # Left costophrenic angle
        anomaly_intensity = 85
    elif "Consolidation" in finding or "Atelectasis" in finding:
        anomaly_center = (center_x - 90, center_y - 10)   # Left mid lung
        anomaly_intensity = 80
    elif "Cardiomegaly" in finding:
        anomaly_center = (center_x - 40, center_y + 70)   # Expanded heart shadow
        base[heart_mask] += 30
        anomaly_intensity = 70
    elif "Infiltration" in finding or "Nodule" in finding:
        anomaly_center = (center_x + 90, center_y + 30)   # Right lower lung
        anomaly_intensity = 75
        
    # Draw anomaly opacity on CXR
    if anomaly_intensity > 0:
        dist_sq = (x - anomaly_center[0])**2 + (y - anomaly_center[1])**2
        anomaly_blob = np.exp(-dist_sq / (2 * 45**2)) * anomaly_intensity
        base += anomaly_blob

    # Add subtle Gaussian noise & smooth
    noise = np.random.normal(0, 4.0, (height, width))
    cxr_img = np.clip(base + noise, 0, 255).astype(np.uint8)
    cxr_img = cv2.GaussianBlur(cxr_img, (3, 3), 0)

    # -----------------------------
    # Generate Heatmap (Grad-CAM Overlay)
    # -----------------------------
    heatmap_raw = np.zeros((height, width), dtype=np.float32)
    if anomaly_intensity > 0:
        dist_sq = (x - anomaly_center[0])**2 + (y - anomaly_center[1])**2
        heatmap_raw = np.exp(-dist_sq / (2 * 55**2)) * 255.0
    else:
        # Subtle diffuse background for normal
        dist_sq = (x - center_x)**2 + (y - center_y)**2
        heatmap_raw = np.exp(-dist_sq / (2 * 180**2)) * 40.0

    heatmap_norm = np.clip(heatmap_raw, 0, 255).astype(np.uint8)
    heatmap_colored = cv2.applyColorMap(heatmap_norm, cv2.COLORMAP_JET)

    # Blend original grayscale image with colored heatmap
    cxr_bgr = cv2.cvtColor(cxr_img, cv2.COLOR_GRAY2BGR)
    overlay = cv2.addWeighted(cxr_bgr, 0.55, heatmap_colored, 0.45, 0)

    # Save to disk
    filename = f"study_{seed}.png"
    cxr_path = os.path.join(IMAGES_DIR, filename)
    heatmap_path = os.path.join(HEATMAPS_DIR, filename)

    cv2.imwrite(cxr_path, cxr_img)
    cv2.imwrite(heatmap_path, overlay)

    return f"static/images/{filename}", f"static/heatmaps/{filename}"
