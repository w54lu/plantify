#!/bin/bash

# Exit immediately if a command exits with a non-zero status
set -e

# Activate the virtual environment
source ./venv/bin/activate

# Add the project root to PYTHONPATH
export PYTHONPATH=$(pwd)

# Make sure pip is up-to-date and install dependencies
python3 -m pip install --upgrade pip
pip3 install -r requirements.txt

# Run the FastAPI app using uvicorn
python3 -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
