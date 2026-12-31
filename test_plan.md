# Test plan

Use the practice API to check the failure cases without depending on the public API.

| # | Practice API command | Action | Expected result |
|---|---|---|---|
| 1 | `python mock_quotes_api.py` | Click New quote 5 times | Quotes display; history grows newest-first. |
| 2 | `python mock_quotes_api.py --fail 1` | Click New quote | Friendly error; existing history remains. |
| 3 | `python mock_quotes_api.py --slow 8` | Click New quote | Request times out after about five seconds. |
| 4 | `python mock_quotes_api.py --repeat` | Click New quote 10 times | No duplicate quote/author rows; at most three saved. |
| 5 | `python mock_quotes_api.py --bad-json` | Click New quote | Friendly error; no error page. |
| 6 | Any mode | Restart Flask and reload | SQLite history persists. |
| 7 | Normal mode | Click New quote 15 times | Only the latest ten unique quotes appear. |

Run these checks locally and record the observed result before marking them passed.
