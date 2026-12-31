// The browser only talks to Flask. Flask is the only component that calls the quotes API.
async function api(url) {
  try {
    const response = await fetch(url);
    const data = await response.json().catch(() => null);
    return { ok: response.ok, status: response.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

const nextButton = document.getElementById("next");
const message = document.getElementById("message");
const historyList = document.getElementById("history");
const quotePanel = document.getElementById("quote");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const welcome = document.getElementById("welcome");
const count = document.getElementById("count");
const year = document.getElementById("year");

function showQuote(quote) {
  quoteText.textContent = quote.text;
  quoteAuthor.textContent = quote.author;
  quotePanel.hidden = false;
  welcome.hidden = true;
}

function showHistory(quotes) {
  historyList.replaceChildren();
  count.textContent = `${quotes.length} / 10`;
  if (!quotes.length) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "Your saved quotes will appear here.";
    historyList.append(empty);
    return;
  }
  quotes.forEach((quote, index) => {
    const item = document.createElement("li");
    item.className = "history-item";
    const number = document.createElement("span");
    number.className = "history-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const content = document.createElement("div");
    content.className = "history-content";
    const text = document.createElement("p");
    text.textContent = quote.text;
    const author = document.createElement("small");
    author.textContent = quote.author;
    content.append(text, author);
    item.append(number, content);
    historyList.append(item);
  });
}

async function loadHistory() {
  const result = await api("/api/history");
  if (result.ok && Array.isArray(result.data)) showHistory(result.data);
}

async function getQuote() {
  nextButton.disabled = true;
  nextButton.innerHTML = '<span class="spinner" aria-hidden="true"></span> Finding a quote';
  message.textContent = "";
  message.className = "message";
  const result = await api("/api/quote");
  if (result.ok && result.data?.quote) {
    showQuote(result.data.quote);
    showHistory(result.data.history || []);
    message.textContent = "A little inspiration, saved for later.";
    message.classList.add("success");
  } else {
    message.textContent = result.data?.error || "Something went wrong. Please try again.";
    message.classList.add("error");
    if (Array.isArray(result.data?.history)) showHistory(result.data.history);
  }
  nextButton.disabled = false;
  nextButton.innerHTML = '<span aria-hidden="true">↗</span> New quote';
}

nextButton.addEventListener("click", getQuote);
year.textContent = new Date().getFullYear();
loadHistory();
