const darkModeToggle = document.getElementById('darkModeToggle');
darkModeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark');
});

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  li.onclick = () => li.classList.toggle("completed");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "x";
  deleteBtn.onclick = (e) => {
    e.stopPropagation(); // prevent marking completed
    li.style.transform = "translateX(100%)";
    li.style.opacity = "0";
    setTimeout(() => li.remove(), 400);
  };

  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);

  // trigger fade-in animation
  setTimeout(() => li.classList.add('show'), 50);

  input.value = "";
}
