# Daily Lines — Quote Generator with History

A responsive quote generator built with **Python, Flask, SQLite, HTML, CSS and JavaScript**. It fetches a random quote from DummyJSON, saves unique quotes locally and displays the latest ten entries.

![Daily Lines interface preview](screenshot/quote-generator-preview.svg)

> The image is a designed interface preview, not a screenshot captured from a running browser session.

## Features

- Fetches a random quote from the DummyJSON Quotes API.
- Keeps third-party API requests on the Flask server.
- Stores quote text, author and fetch time in SQLite.
- Prevents duplicate quote/author pairs using a database UNIQUE constraint.
- Displays the latest ten saved quotes, newest first.
- Preserves history after the Flask server restarts.
- Uses a five-second API timeout and handles HTTP failures, invalid JSON and missing fields.
- Keeps the page usable and displays saved history when the quote API is unavailable.
- Responsive layout with accessible status messages.

## Project structure

```text
virtualworks-Quote-Generator/
├── README.md
├── api_notes.md
├── mock_quotes_api.py
├── no_duplicates.md
├── test_plan.md
├── timeouts_and_errors.md
├── screenshot/
│   └── quote-generator-preview.svg
└── starter/
    ├── app.py
    ├── requirements.txt
    ├── .gitignore
    └── static/
        ├── index.html
        ├── app.js
        └── style.css
```

## Run on Windows (PowerShell)

Open PowerShell in the cloned repository folder:

```powershell
cd virtualworks-Quote-Generator

cd starter

python -m venv .venv

.venv\Scripts\activate

python -m pip install -r requirements.txt

python app.py
```

Open **http://127.0.0.1:5000** in your browser. Stop the server with `Ctrl+C`.

## Run on macOS / Linux

```bash
cd virtualworks-Quote-Generator/starter
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py
```

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Serves the quote generator page. |
| GET | `/api/quote` | Fetches and saves a quote, then returns it with history. |
| GET | `/api/history` | Returns the latest ten saved quotes. |

## Failure testing

A local practice API is included at the repository root. Open a terminal in the repository root and run one of these:

```powershell
python mock_quotes_api.py
python mock_quotes_api.py --fail 1
python mock_quotes_api.py --slow 8
python mock_quotes_api.py --repeat
python mock_quotes_api.py --bad-json
```

In a second PowerShell terminal, run Flask from the `starter` folder with the practice API selected:

```powershell
cd starter
$env:QUOTES_API = "http://127.0.0.1:5055/quotes/random"
.venv\Scripts\python app.py
```

| Mode | Expected behavior |
|---|---|
| Normal | A practice quote is returned. |
| `--fail 1` | Flask shows a friendly error; saved history remains. |
| `--slow 8` | Flask times out after five seconds and responds with a friendly error. |
| `--repeat` | Repeated quotes do not create duplicate history rows. |
| `--bad-json` | Invalid JSON is handled without crashing the page. |

To return to the public API, remove the environment variable in that terminal:

```powershell
Remove-Item Env:QUOTES_API
```

Then restart Flask.

## Test plan

See [test_plan.md](test_plan.md) for the seven requested checks, including normal requests, API failures, timeout, duplicate prevention, restart persistence and the ten-item history limit.

**Test status:** Source files have been prepared and syntax-reviewed. Runtime tests still need to be executed on a machine with Flask installed; they are not claimed as passed.

## Learning outcomes

- Calling a third-party API securely through a backend.
- Handling request timeouts, HTTP errors and malformed JSON.
- Persisting data with SQLite.
- Enforcing uniqueness at the database level.
- Updating a frontend asynchronously with JavaScript Fetch.
- Designing an interface that remains useful when an external API fails.

## Credits

- Quote API: [DummyJSON Quotes API](https://dummyjson.com/docs/quotes).
- Practice API: included in this repository for local testing.
