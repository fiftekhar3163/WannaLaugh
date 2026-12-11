# Wanna Laugh

A small web app that shows a random joke at the press of a button. It reads the setup first and lets you guess before you reveal the punchline.

## Live demo

[fiftekhar3163.github.io/WannaLaugh](https://fiftekhar3163.github.io/WannaLaugh/)

## Features

- **Random jokes:** each press of **Wanna laugh** fetches a new joke from the [Official Joke API](https://github.com/15Dkatz/official_joke_api).
- **Guess first:** the setup shows on its own, and **Show punchline** reveals the answer.
- **Loading spinner:** shows while a joke is on its way, and the button is disabled so it can't be pressed twice.
- **Works offline too:** if the API can't be reached, the app says so and shows a joke from its own small list instead.

## How the API call works

The app uses `fetch()` with `async`/`await`:

```javascript
const API_HOST = `https://official-joke-api.appspot.com/jokes/random`;

async function getJoke() {
  try {
    const res = await fetch(API_HOST);
    if (!res.ok) throw new Error(`Joke API answered ${res.status}`);
    const data = await res.json(); // { setup, punchline }
    showJoke(data);
  } catch (err) {
    showJoke(backupJoke()); // fall back to a built-in joke
  }
}
```

## Run it locally

No build step is needed. Clone the repo and open `index.html` in a browser, or serve the folder:

```bash
git clone https://github.com/fiftekhar3163/WannaLaugh.git
cd WannaLaugh
npx http-server .
```

## Built with

HTML, CSS and plain JavaScript, with Font Awesome icons and the Poppins font.
