# Quotes API notes

The app uses DummyJSON's random quote endpoint:

`GET https://dummyjson.com/quotes/random`

A successful response includes `quote` and `author` fields. Flask validates both fields and maps them to the application's `text` and `author` names.

## Why Flask calls the external API

- Timeout and error handling stay in one place.
- The browser only communicates with the local Flask endpoints.
- The upstream API can be changed through the `QUOTES_API` environment variable.

## Practice API

Run `python mock_quotes_api.py` from the repository root. It supports `--fail 1`, `--slow 8`, `--repeat`, and `--bad-json`. Point Flask to it with:

```powershell
$env:QUOTES_API = "http://127.0.0.1:5055/quotes/random"
```
