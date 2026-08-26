# RADIPRIOR - Dataset Information & Instructions

## Data Sources & Supported Benchmarks
RADIPRIOR is compatible with standard open-access thoracic imaging datasets:
1. **NIH ChestX-ray14**: 112,120 frontal-view X-ray images from 30,805 unique patients.
2. **RSNA Pneumonia Detection Challenge**: Annotated chest radiographs with bounding boxes for opacity.
3. **MIMIC-CXR**: Large de-identified chest radiograph dataset provided by PhysioNet.

## Hackathon Demo Mode (Zero-Download Execution)
To ensure the application runs immediately without requiring gigabytes of dataset downloads, RADIPRIOR includes a **procedural synthetic radiograph & Grad-CAM heatmap generator**.

When starting the application or clicking **"Load Demo Data"**, RADIPRIOR automatically synthesizes 18 thoracic radiographs (`IMG-1001` through `IMG-1018`) with corresponding thermal visual attention maps (`static/heatmaps/`).

## Placing Custom Images
To test your own chest X-ray images:
1. Upload `.png` or `.jpg` files directly using the **"Analyze New Study"** button on the UI.
2. Alternatively, place images in `backend/static/images/` and register them via `POST /api/studies/analyze`.
