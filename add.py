"""
Interactive Live Keystroke Dynamics Collector & Predictor
==========================================================
Filename: add.py (TypeMood ML Command-Line App)

This script:
1. Loads or trains the TypeMood Neural Classifier (ML model).
2. Records real-time keystroke timing dynamics from user input in the console.
3. Quantifies speed (WPM/KPM), rhythm (inter-key latency), corrections (backspaces), emojis, and sentiment.
4. Passes these live features to the ML classifier to perform real-time mood prediction.
"""

import sys
import time
import json
from ml import TypeMoodMLPipeline, MOODS

# Try importing simple non-blocking character reading depending on OS
try:
    import tty
    import termios
    IS_UNIX = True
except ImportError:
    try:
        import msvcrt
        IS_UNIX = False
    except ImportError:
        # Fallback to standard blocking input if no keyboard modules are targetable
        IS_UNIX = None


def get_single_char() -> str:
    """Reads a single keypress from standard input without requiring Enter (Cross-platform)."""
    if IS_UNIX:
        fd = sys.stdin.fileno()
        old_settings = termios.tcgetattr(fd)
        try:
            tty.setraw(sys.stdin.fileno())
            ch = sys.stdin.read(1)
        finally:
            termios.tcsetattr(fd, termios.TCSADRAIN, old_settings)
        return ch
    elif IS_UNIX is False:
        # Windows platform
        ch_bytes = msvcrt.getch()
        try:
            return ch_bytes.decode('utf-8')
        except UnicodeDecodeError:
            return ""
    else:
        # Piped/fallback mode
        return sys.stdin.read(1)


def capture_keystroke_dynamics() -> tuple:
    """
    Prompts the user to type a sentence and live-records keystroke timing.
    Returns: (wpm, kpm, avg_delay_ms, backspaces, emoji_count, typed_text)
    """
    print("\n" + "="*70)
    print("                TypeMood AI Live Keystroke Capture                 ")
    print("="*70)
    print("Instructions:")
    print("1. Type your sentence below. Feel free to type naturally.")
    print("2. Emojis, backspaces, pauses, and pacing will affect the prediction.")
    print("3. Press [ENTER] when you are finished.")
    print("="*70 + "\n")
    print("Start typing now:\n> ", end="", flush=True)

    char_times = []
    text_buffer = []
    backspace_count = 0
    start_time = None

    while True:
        char_raw = get_single_char()
        press_time = time.time()

        if not char_raw:
            continue

        # Handle Enter key (Finished typing)
        if char_raw in ('\r', '\n'):
            sys.stdout.write('\n')
            sys.stdout.flush()
            break

        # Handle Backspace/Delete (ASCII 8, 127)
        if char_raw in ('\x7f', '\x08', '\b'):
            backspace_count += 1
            if text_buffer:
                text_buffer.pop()
                # Clear last character from terminal screen visually
                sys.stdout.write('\b \b')
                sys.stdout.flush()
            continue

        # Initialize timer on the very first typed visual keypress
        if start_time is None:
            start_time = press_time

        # Append key press timing log
        char_times.append(press_time)
        text_buffer.append(char_raw)
        
        # Output character to the terminal visually
        sys.stdout.write(char_raw)
        sys.stdout.flush()

    total_time = (time.time() - start_time) if start_time else 0
    typed_text = "".join(text_buffer)
    total_characters = len(typed_text) + backspace_count

    # Calculate metrics
    if total_time <= 0 or total_characters == 0:
        print("\n[Warning] No sufficient keystrokes detected. Setting default metrics.")
        return 40.0, 200.0, 250.0, 0, 0, ""

    # 1. Keys Per Minute (KPM)
    kpm = (total_characters / total_time) * 60.0

    # 2. Words Per Minute (WPM): Standard definition is (total characters / 5) / minutes
    wpm = (total_characters / 5.0) / (total_time / 60.0)

    # 3. Inter-key latency (avg delay between keystrokes in ms)
    delays = []
    for idx in range(1, len(char_times)):
        delays.append((char_times[idx] - char_times[idx - 1]) * 1000.0)
    
    avg_delay_ms = sum(delays) / len(delays) if delays else (total_time / total_characters) * 1000.0

    # 4. Emoji / exclamation points count
    emojis_and_exclamations = sum(typed_text.count(char) for char in ["!", "🎉", "🔥", "❤️", "😊", "😀", "🙁", "😢"])

    return wpm, kpm, avg_delay_ms, backspace_count, emojis_and_exclamations, typed_text


def save_summary_metadata():
    """Compiles local app metadata describing the python integration."""
    integrations = {
        "status": "ready",
        "primary_file": "/ml.py",
        "interface_file": "/add.py",
        "description": "Cross-platform neural classification pipeline predicting user mood from keystroke telemetry."
    }
    with open("typemood_meta.json", "w") as f:
        json.dump(integrations, f, indent=2)


def main():
    print("="*60)
    print("            TypeMood AI Classifier System - Launching             ")
    print("="*60)
    
    pipeline = TypeMoodMLPipeline("typemood_model.json")
    
    # Check if a model is pre-trained, otherwise train dynamically
    if not pipeline.load_coefficients():
        print("[Status] Pre-trained classifier weights not found. Initiating training sequence...")
        pipeline.train_and_save(sample_size=600)
    else:
        print("[Status] Existing neural MLP weights loaded successfully from typemood_model.json")
        
    print("[Status] Ready for live estimation model calculations!\n")
    
    # Save the deployment metadata file
    save_summary_metadata()

    # Capture live input
    wpm, kpm, delay, backspaces, emojis, text = capture_keystroke_dynamics()
    
    # Inference
    prediction = pipeline.predict_mood(
        wpm=wpm,
        kpm=kpm,
        avg_delay=delay,
        backspaces=backspaces,
        emoji_count=emojis,
        text=text
    )
    
    # Output beautiful results
    print("\n" + "="*70)
    print(f"            PREDICTED MOOD STATE: {prediction['mood']}             ")
    print("="*70)
    print(f"Confidence Level  : {prediction['confidence_percent']}%")
    print(f"Motivational Pulse: {prediction['motivation']}")
    print("-"*70)
    print("Acquired Keystroke Metrics:")
    print(f"  - Words Per Minute (WPM) : {prediction['analysis_details']['wpm_input']}")
    print(f"  - Keys Per Minute (KPM)  : {prediction['analysis_details']['kpm_input']}")
    print(f"  - Correction key count   : {prediction['analysis_details']['backspaces']}")
    print(f"  - Key Latency delay      : {prediction['analysis_details']['delay_ms_per_key']} ms")
    print(f"  - Sentiment Estimate     : {prediction['analysis_details']['sentiment_score']}")
    print(f"  - Emotive punctuations   : {prediction['analysis_details']['emoji_count']}")
    print("\nProbability Distribution across targets:")
    for mood, prob in prediction['analysis_details']['probabilities_distribution'].items():
        bar = "█" * int(prob / 5)
        print(f"  {mood:<10}: {prob:>6}% {bar}")
    print("="*70 + "\n")


if __name__ == "__main__":
    main()
