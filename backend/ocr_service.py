import os
import tempfile
from dataclasses import dataclass
from pathlib import Path
from threading import RLock

import pymupdf as fitz

os.environ.setdefault("OMP_NUM_THREADS", "1")
os.environ.setdefault("MKL_NUM_THREADS", "2")


_engine: object | None = None
_engine_lock = RLock()


@dataclass(frozen=True)
class OCRPageResult:
    text: str
    confidence: float | None


def _get_engine() -> object:
    global _engine
    if _engine is None:
        with _engine_lock:
            if _engine is None:
                from paddleocr import PaddleOCR

                _engine = PaddleOCR(
                    device="cpu",
                    cpu_threads=2,
                    use_doc_orientation_classify=False,
                    use_doc_unwarping=False,
                    use_textline_orientation=False,
                    engine="paddle",
                )
    return _engine


def recognize_page(page: object, dpi: int = 160) -> OCRPageResult:
    """Recognize printed text on one rendered PDF page without changing the source PDF."""
    rect = page.rect
    scale = min(dpi / 72, 2400 / max(rect.width, rect.height, 1))
    pixmap = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
    image_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(prefix="docintel-ocr-", suffix=".png", delete=False) as image_file:
            image_path = Path(image_file.name)
        pixmap.save(image_path)
        with _engine_lock:
            result = _get_engine().predict(str(image_path))[0].json["res"]
        lines = [str(line).strip() for line in result.get("rec_texts", []) if str(line).strip()]
        scores = [float(score) for score in result.get("rec_scores", [])]
        confidence = sum(scores) / len(scores) if scores else None
        return OCRPageResult("\n".join(lines), confidence)
    finally:
        if image_path is not None:
            image_path.unlink(missing_ok=True)
