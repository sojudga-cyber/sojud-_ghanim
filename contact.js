let messages = JSON.parse(localStorage.getItem('messages')) || [];
let editIndex = null;

const submitBtn = document.getElementById('submitBtn');

function saveMessage() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields");
    return;
  }

  if (editIndex === null) {
    messages.push({ name, email, message });
  } else {
    messages[editIndex] = { name, email, message };
    editIndex = null;
    submitBtn.textContent = "➕ Add";
    submitBtn.classList.remove("update");
  }

  localStorage.setItem('messages', JSON.stringify(messages));
  clearForm();
  renderMessages();
}

function renderMessages() {
  const container = document.getElementById('messages');
  const search = document.getElementById('search').value.toLowerCase();
  container.innerHTML = '';

  messages.forEach((m, index) => {
    if (
      !m.name.toLowerCase().includes(search) &&
      !m.email.toLowerCase().includes(search)
    ) return;

    const div = document.createElement('div');
    div.className = 'message-item';
    div.innerHTML = `
      <strong>${m.name}</strong>
      ${m.email}<br>
      ${m.message}

      <div class="actions">
        <button class="edit" onclick="editMessage(${index})">Edit</button>
        <button class="delete" onclick="deleteMessage(${index})">Delete</button>
      </div>
    `;
    container.appendChild(div);
  });
}

function editMessage(index) {
  document.getElementById('name').value = messages[index].name;
  document.getElementById('email').value = messages[index].email;
  document.getElementById('message').value = messages[index].message;

  editIndex = index;
  submitBtn.textContent = "🔄 Update";
  submitBtn.classList.add("update");
}

function deleteMessage(index) {
  messages.splice(index, 1);
  localStorage.setItem('messages', JSON.stringify(messages));
  renderMessages();
}

function clearForm() {
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('message').value = '';
}

renderMessages();
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  // تغيير الأيقونة بين ☰ و ✖
  if (navLinks.classList.contains("active")) {
    menuToggle.textContent = "✖";
  } else {
    menuToggle.textContent = "☰";
  }
});
