# Gym log

A phone-first checklist for machine workouts, made to replace a note in the iPhone Notes app.

- One list of machines, grouped by muscle group, with the current weight and reps for each.
- Tick a machine when it's done today. Next time it moves a step: 3 sets of 10, then 3 sets of 11.
- Tap **Go up** on a machine when you're ready for more weight. Next time it's 2.5 lb heavier (5 lb for leg machines) and back to 3 sets of 10.
- Past gym days are listed by month, and each machine has a weight chart.
- A rest timer in 15-second steps up to 2 minutes.

## Where the data lives

The log is saved only in the browser on the phone that uses it. There is no account and no server.
Use **Progress → Backup** to save a copy to a file, and to restore it on another phone.

## Using it on an iPhone

Open the page in Safari, tap Share, then **Add to Home Screen**. It then opens like an app,
works without signal, and Safari won't clear the saved log.

## Files

- `index.html`: the whole app (markup, styles and script).
- `sw.js`: keeps a copy of the app for offline use.
- `manifest.webmanifest` and `icon-*.png`: the Home Screen name and icon.

There is no build step. To try it locally: `python3 -m http.server` and open `http://localhost:8000`.
