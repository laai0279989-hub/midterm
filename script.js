// Grab page elements
const letter = document.getElementById("letter");
const count = document.getElementById("count");
const sendBtn = document.getElementById("sendBtn");
const friends = document.getElementById("friends");
const crow = document.getElementById("crow");
const statusText = document.getElementById("status");
const bell = document.getElementById("bell");
const badge = document.getElementById("badge");
const inbox = document.getElementById("inbox");
const inboxList = document.getElementById("inboxList");
const closeInbox = document.getElementById("closeInbox");

let unread = 0;

// Update character count while typing
letter.addEventListener("input", () => {
  count.textContent = letter.value.length;
});

// SEND: shake if empty, otherwise pop out the three birds
sendBtn.addEventListener("click", () => {
  if (letter.value.trim() === "") {
    letter.parentElement.classList.add("shake");
    statusText.textContent = "Write something in the bubble first!";
    setTimeout(() => letter.parentElement.classList.remove("shake"), 400);
    return;
  }
  friends.classList.toggle("show");
  statusText.textContent = friends.classList.contains("show") ? "Who should it go to?" : "";
});

// Click a bird: the crow flies off, a reply arrives a few seconds later
document.querySelectorAll(".friend").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const reply = btn.dataset.reply;
    const message = letter.value.trim();

    friends.classList.remove("show");
    crow.classList.remove("fly");
    void crow.offsetWidth; // restart the animation
    crow.classList.add("fly");
    statusText.textContent = `The crow is delivering your letter to ${name}...`;

    setTimeout(() => {
      statusText.textContent = `✉ Delivered to ${name}!`;
      letter.value = "";
      count.textContent = 0;
    }, 1400);

    // Reply arrives after 3 seconds
    setTimeout(() => receiveMail(name, reply, message), 3000);
  });
});

function receiveMail(name, reply, original) {
  const empty = inboxList.querySelector(".empty");
  if (empty) empty.remove();

  const li = document.createElement("li");
  li.innerHTML = `<b>${name}</b>: ${reply}<br><small>(re: "${escapeHTML(original)}")</small>`;
  inboxList.prepend(li);

  unread++;
  badge.textContent = unread;
  badge.classList.remove("hidden");
  bell.classList.remove("ring");
  void bell.offsetWidth;
  bell.classList.add("ring");
  statusText.textContent = `🔔 ${name} wrote back! Tap the bell on the left`;
}

// Click the bell to open the inbox
bell.addEventListener("click", () => {
  inbox.classList.toggle("hidden");
  unread = 0;
  badge.classList.add("hidden");
});
closeInbox.addEventListener("click", () => inbox.classList.add("hidden"));

// Keep user text from being treated as HTML
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
