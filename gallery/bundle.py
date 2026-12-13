"""Create a personal offline copy from explicitly supplied, verified HTML files."""

from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NOTE = """PHJ2000 · 공개 프로젝트 모음 / Personal project catalog

압축을 전부 풀고 index.html을 엽니다. 설치 없이 쓰는 도구에서 앱을 선택한 뒤
앱 열기를 누르면 apps 폴더의 사본이 열립니다. 프로젝트별로 별도 파일입니다.
다른 프로젝트의 소스, PDF와 저장소 안내를 열 때에는 인터넷이 필요합니다.
실습 코드와 본인이 신뢰하는 파일만 실행하세요. 사용 기록을 백업한 후 폴더를 옮기세요.
원본과 구성 요소의 사용 조건은 프로젝트별 안내에 있습니다. 이 묶음은 개인 확인용입니다.

Extract the entire archive and open index.html. Choose EN and Single-file apps
to run an included app. Project guides, PDFs and source links need internet.
Only run trusted code and documents. Back up your work before moving the folder.
This copy is for personal review. Each project retains its own terms.
"""


def content(directory: Path):
    editions = json.loads((ROOT / "gallery/editions.json").read_text(encoding="utf-8"))
    yield "index.html", (ROOT / ".work/local.html").read_bytes()
    yield "README.txt", NOTE.encode("utf-8")
    for row in editions.values():
        if "html" not in row:
            continue
        spec = row["html"]
        name = spec["filename"]
        path = directory / name
        if (
            path.is_symlink()
            or not path.is_file()
            or path.stat().st_size != spec["size"]
        ):
            raise ValueError(f"Missing or incorrect app file {name}")
        data = path.read_bytes()
        if hashlib.sha256(data).hexdigest() != spec["digest"]:
            raise ValueError(f"Checksum mismatch {name}")
        yield f"apps/{name}", data


def make(directory: Path, output: Path):
    subprocess.run(
        ["node", "gallery/build.mjs", "--check", "--local"], cwd=ROOT, check=True
    )
    if output.exists():
        raise FileExistsError(output)
    with tempfile.TemporaryDirectory(dir=output.parent) as temp:
        tmp = Path(temp) / "local.zip"
        sums = []
        with zipfile.ZipFile(tmp, "w", compression=zipfile.ZIP_DEFLATED) as archive:
            for name, data in content(directory):
                archive.writestr(name, data)
                sums.append(f"{hashlib.sha256(data).hexdigest()}  {name}\n")
            archive.writestr("SHA256SUMS.txt", "".join(sums))
        with zipfile.ZipFile(tmp) as archive:
            if archive.testzip() is not None:
                raise ValueError("Archive integrity check failed")
        with output.open("xb") as dest, tmp.open("rb") as source:
            while block := source.read(1024 * 1024):
                dest.write(block)
    print(output, len(sums) - 2, "apps")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    make(args.directory, args.output)
