# TypeMood AI

TypeMood AI predicts your emotional state by extracting behavioral patterns from your typing style. Speed, rhythm, and errors reveal more than you think.

## Features
- **Keystroke Dynamics**: Measure speed (WPM/KPM), inter-key delays, and backspaces.
- **Cognitive-Affective Logic**: Live pattern recognition mapping your rhythm to 5 emotional states (HAPPY, EXCITED, SAD, STRESSED, NEUTRAL).
- **Offline ML Pipeline**: A pure-Python neural classifier (`ml.py` and `add.py`) trained on simulated dynamics.
- **Web Interface**: A premium React/Vite web application using Framer Motion animations.

## Getting Started

### Prerequisites
- Node.js (v18+)
- Python 3

### Running the Web Application
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up your Gemini API Key in `.env.local`:
   ```env
   GEMINI_API_KEY="your-gemini-api-key"
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Running the Python CLI Classifier
1. Run the classifier terminal:
   ```bash
   python add.py
   ```
