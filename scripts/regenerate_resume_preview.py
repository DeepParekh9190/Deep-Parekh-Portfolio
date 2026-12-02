"""Regenerate the CV preview images from public/DeepParekh_Resume_.pdf.

Requires: pip install pymupdf
"""
from pathlib import Path

import pymupdf

root = Path(__file__).resolve().parents[1]
pdf = root / "public" / "DeepParekh_Resume_.pdf"
out_dir = root / "public" / "assets"

with pymupdf.open(pdf) as doc:
    for i, page in enumerate(doc):
        page.get_pixmap(matrix=pymupdf.Matrix(3, 3), alpha=False).save(
            out_dir / f"resume_page_{i + 1}.jpg", jpg_quality=92
        )
        print(f"Wrote resume_page_{i + 1}.jpg")
