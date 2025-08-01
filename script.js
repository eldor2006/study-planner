const form = document.getElementById("task-form");
const tasksList = document.getElementById("tasks");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const subject = document.getElementById("subject").value;
  const task = document.getElementById("task").value;
  const time = document.getElementById("time").value;
  const day = document.getElementById("day").value;

  const taskText = `${time} - ${subject}: ${task}`;
  addTaskToList(taskText);
  addTaskToWeek(taskText, day);

  form.reset();
});

function addTaskToList(text) {
  const li = createTaskElement(text);
  tasksList.appendChild(li);
}

function addTaskToWeek(text, day) {
  if (!day) return;
  const li = createTaskElement(text);
  document.querySelector(`#${day} ul`).appendChild(li);
}

function createTaskElement(text) {
  const li = document.createElement("li");
  li.textContent = text;

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "✅";
  doneBtn.onclick = () => li.classList.toggle("done");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.onclick = () => li.remove();

  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);

  return li;
}

// .txt yuklab olish
function downloadTxt() {
  let text = "📆 Haftalik vazifalar:\n";

  const days = ["dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba", "yakshanba"];
  const dayNames = {
    dushanba: "Dushanba",
    seshanba: "Seshanba",
    chorshanba: "Chorshanba",
    payshanba: "Payshanba",
    juma: "Juma",
    shanba: "Shanba",
    yakshanba: "Yakshanba"
  };

  days.forEach(day => {
    const ul = document.querySelector(`#${day} ul`);
    if (ul && ul.children.length > 0) {
      text += `\n📅 ${dayNames[day]}:\n`;
      Array.from(ul.children).forEach(item => {
        text += "- " + item.firstChild.textContent + "\n";
      });
    }
  });

  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "haftalik_vazifalar.txt";
  link.click();
}

// .pdf yuklab olish
function downloadPDF() {
  let text = "📆 Haftalik vazifalar:\n";

  const days = ["dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba", "yakshanba"];
  const dayNames = {
    dushanba: "Dushanba",
    seshanba: "Seshanba",
    chorshanba: "Chorshanba",
    payshanba: "Payshanba",
    juma: "Juma",
    shanba: "Shanba",
    yakshanba: "Yakshanba"
  };

  days.forEach(day => {
    const ul = document.querySelector(`#${day} ul`);
    if (ul && ul.children.length > 0) {
      text += `\n📅 ${dayNames[day]}:\n`;
      Array.from(ul.children).forEach(item => {
        text += "- " + item.firstChild.textContent + "\n";
      });
    }
  });

  const win = window.open('', '_blank');
  win.document.write('<pre>' + text + '</pre>');
  win.print();
}
