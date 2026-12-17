"""Run the offline 2D Design validate command with Node.js 22 or newer."""
import subprocess
import sys
from pathlib import Path

if __name__ == "__main__":
    raise SystemExit(subprocess.call(["node", str(Path(__file__).with_name("run.mjs")), "validate", *sys.argv[1:]]))
