# Timeouts and errors

The upstream request always uses a five-second timeout:

```python
response = requests.get(QUOTES_API, timeout=5)
response.raise_for_status()
data = response.json()
```

Network errors, unsuccessful HTTP responses, invalid JSON, and missing quote fields are handled by Flask. The server logs diagnostic details and returns a friendly 502 response with the saved history, so an API outage does not erase the page's history.
