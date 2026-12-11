const API_HOST = `https://official-joke-api.appspot.com/jokes/random`;

// A few jokes to fall back on if the joke API can't be reached.
const BACKUP_JOKES = [
  { setup: "Why do programmers prefer dark mode?", punchline: "Because light attracts bugs." },
  { setup: "Why did the scarecrow win an award?", punchline: "He was outstanding in his field." },
  { setup: "What do you call a fake noodle?", punchline: "An impasta." },
  { setup: "Why don't skeletons fight each other?", punchline: "They don't have the guts." },
  { setup: "How does a computer get drunk?", punchline: "It takes screenshots." },
  { setup: "Why was the math book sad?", punchline: "It had too many problems." },
];

let spinner = document.querySelector(".loader-container");
let jokeQ = document.querySelector(".joke-question");
let jokeA = document.querySelector(".joke-answer");
let jokeError = document.querySelector(".joke-error");
let getButton = document.getElementById("btn-get-jokes");
let revealButton = document.getElementById("btn-reveal");

function showJoke(joke) {
  jokeQ.textContent = joke.setup;
  jokeA.textContent = "";
  // Let the reader guess first, then reveal the punchline.
  revealButton.hidden = false;
  revealButton.onclick = () => {
    jokeA.textContent = joke.punchline;
    revealButton.hidden = true;
    getButton.focus();
  };
  getButton.textContent = "Another one";
  revealButton.focus();
}

async function getJoke() {
  spinner.classList.add("show-spinner");
  getButton.disabled = true;
  revealButton.hidden = true;
  jokeQ.textContent = "";
  jokeA.textContent = "";
  jokeError.textContent = "";

  try {
    const res = await fetch(API_HOST);
    if (!res.ok) throw new Error(`Joke API answered ${res.status}`);
    const data = await res.json();
    if (!data.setup || !data.punchline) throw new Error("Joke API sent an empty joke");
    showJoke(data);
  } catch (err) {
    console.error(err);
    const backup = BACKUP_JOKES[Math.floor(Math.random() * BACKUP_JOKES.length)];
    jokeError.textContent = "Couldn't reach the joke server, so here's one of ours.";
    showJoke(backup);
  } finally {
    spinner.classList.remove("show-spinner");
    getButton.disabled = false;
  }
}

getButton.addEventListener("click", getJoke);
