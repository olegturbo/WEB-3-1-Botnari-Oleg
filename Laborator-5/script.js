// SARcina 1: tabloul initial de obiecte (fiecare obiect reprezinta un student).
const students = [
  {
    id: 1,
    name: "Ana Popescu",
    group: "DAW-241",
    age: 19,
    specialty: "Dezvoltare Web",
    avatar: "https://i.pravatar.cc/150?img=47"
  },
  {
    id: 2,
    name: "Mihai Rusu",
    group: "DAW-241",
    age: 20,
    specialty: "Programare și software",
    avatar: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 3,
    name: "Elena Ciobanu",
    group: " informatică-231",
    age: 18,
    specialty: "Tehnologii informaționale",
    avatar: "https://i.pravatar.cc/150?img=32"
  },
  // Student adăugat în tabloul inițial pentru Sarcina 1.
  {
    id: 4,
    name: "Andrei Munteanu",
    group: "DAW-241",
    age: 21,
    specialty: "Dezvoltare aplicații web",
    avatar: "https://i.pravatar.cc/150?img=11"
  }
];

const studentsContainer = document.getElementById("students-container");
const studentCount = document.getElementById("student-count");
const studentForm = document.getElementById("student-form");
const formMessage = document.getElementById("form-message");

// Afișează din nou toate cardurile și actualizează numărul de studenți.
function renderStudents() {
  studentsContainer.innerHTML = "";
  studentCount.textContent = students.length;

  if (students.length === 0) {
    studentsContainer.innerHTML = '<p class="empty-message">Nu există studenți în listă. Adaugă un student folosind formularul de mai sus.</p>';
    return;
  }

  students.forEach((student) => {
    const card = document.createElement("article");
    card.className = "student-card";

    const avatar = document.createElement("img");
    avatar.className = "student-avatar";
    avatar.src = student.avatar || makeAvatar(student.name);
    avatar.alt = `Avatar ${student.name}`;
    avatar.onerror = () => {
      avatar.src = makeAvatar(student.name);
    };

    const info = document.createElement("div");
    info.className = "student-info";

    const name = document.createElement("h3");
    name.textContent = student.name;

    const id = document.createElement("p");
    id.className = "student-id";
    id.textContent = `ID: ${student.id}`;

    const group = document.createElement("p");
    group.textContent = `Grupa: ${student.group}`;

    const age = document.createElement("p");
    age.textContent = `Vârsta: ${student.age}`;

    const specialty = document.createElement("p");
    specialty.textContent = `Specialitatea: ${student.specialty}`;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Șterge";
    deleteButton.addEventListener("click", () => deleteStudent(student.id));

    info.append(name, id, group, age, specialty, deleteButton);
    card.append(avatar, info);
    studentsContainer.appendChild(card);
  });
}

// Creează un avatar simplu cu inițialele studentului dacă URL-ul lipsește.
function makeAvatar(name) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150">
    <rect width="100%" height="100%" rx="75" fill="#dbeafe"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
      font-family="Arial" font-size="48" font-weight="bold" fill="#1d4ed8">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Generează un ID unic: cel mai mare ID existent + 1.
function generateId() {
  return students.length === 0 ? 1 : Math.max(...students.map((student) => student.id)) + 1;
}

// SARCINA 2: validarea și adăugarea unui student prin formular.
studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const group = document.getElementById("group").value.trim();
  const ageText = document.getElementById("age").value.trim();
  const specialty = document.getElementById("specialty").value.trim();
  const avatarInput = document.getElementById("avatar").value.trim();
  const age = Number(ageText);

  if (!name || !group || !ageText || !specialty) {
    showMessage("Completează toate câmpurile obligatorii.", "error");
    return;
  }

  if (!Number.isInteger(age) || age < 14 || age > 100) {
    showMessage("Vârsta trebuie să fie un număr întreg între 14 și 100.", "error");
    return;
  }

  const newStudent = {
    id: generateId(),
    name,
    group,
    age,
    specialty,
    avatar: avatarInput || makeAvatar(name)
  };

  students.push(newStudent);
  renderStudents();
  studentForm.reset();
  showMessage("Studentul a fost adăugat cu succes.", "success");
});

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}

// SARCINA 3: șterge exact studentul identificat prin ID.
function deleteStudent(id) {
  const index = students.findIndex((student) => student.id === id);

  if (index !== -1) {
    students.splice(index, 1);
    renderStudents();
  }
}

// SARCINA 4: controale pentru proprietățile Flexbox.
const justifyControl = document.getElementById("justify-control");
const alignControl = document.getElementById("align-control");
const wrapControl = document.getElementById("wrap-control");
const gapControl = document.getElementById("gap-control");
const gapValue = document.getElementById("gap-value");

justifyControl.addEventListener("change", () => {
  studentsContainer.style.justifyContent = justifyControl.value;
});

alignControl.addEventListener("change", () => {
  studentsContainer.style.alignItems = alignControl.value;
});

wrapControl.addEventListener("change", () => {
  studentsContainer.style.flexWrap = wrapControl.value;
});

gapControl.addEventListener("input", () => {
  studentsContainer.style.gap = `${gapControl.value}px`;
  gapValue.textContent = gapControl.value;
});

// Afișarea inițială a studenților la încărcarea paginii.
renderStudents();
