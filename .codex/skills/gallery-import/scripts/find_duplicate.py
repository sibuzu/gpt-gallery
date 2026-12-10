#!/usr/bin/env python3
"""Find byte-identical candidate images within one gallery."""
import argparse
from collections import defaultdict
import hashlib
import json
from pathlib import Path


def digest(path):
    value = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            value.update(chunk)
    return value.hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--gallery", type=Path, required=True)
    parser.add_argument("candidates", type=Path, nargs="+")
    args = parser.parse_args()
    if not args.gallery.is_dir():
        parser.error("gallery must be an existing image directory")
    for candidate in args.candidates:
        if not candidate.is_file():
            parser.error(f"candidate is not a file: {candidate}")
    by_size = defaultdict(list)
    for candidate in args.candidates:
        by_size[candidate.stat().st_size].append(candidate)
    candidate_hashes = {candidate: digest(candidate) for candidate in args.candidates}
    matches = defaultdict(list)
    for path in args.gallery.rglob("*"):
        if not path.is_file() or path.stat().st_size not in by_size:
            continue
        sha = digest(path)
        for candidate in by_size[path.stat().st_size]:
            if sha == candidate_hashes[candidate]:
                matches[candidate].append(str(path))
    for candidate in args.candidates:
        print(json.dumps({"candidate": str(candidate), "sha256": candidate_hashes[candidate],
                          "matches": sorted(matches[candidate])}, ensure_ascii=False))


if __name__ == "__main__":
    main()
