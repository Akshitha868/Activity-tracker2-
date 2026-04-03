// Default Data
let activities = JSON.parse(localStorage.getItem("activities")) || [
  { id: 1, name: "Sample Task 1", completed: false },
  { id: 2, name: "Sample Task 2", completed: false }
];

// Render Activities
function renderActivities() {
  const list = document.getElementById("activityList");
  list.innerHTML = "";

  activities.forEach(activity => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${activity.completed ? 'completed' : ''}">
        ${activity.name}
      </span>
      <div>
        <input type="checkbox" 
          ${activity.completed ? "checked" : ""}
          onchange="toggleStatus(${activity.id})">
        <button onclick="deleteActivity(${activity.id})">X</button>
      </div>
    `;

    list.appendChild(li);
  });

  updateProgress();
  saveData();
}

// Add Activity
function addActivity() {
  const input = document.getElementById("activityInput");
  const value = input.value.trim();

  if (value === "") return;

  const newActivity = {
    id: Date.now(),
    name: value,
    completed: false
  };

  activities.push(newActivity);
  input.value = "";
  renderActivities();
}

// Toggle Status
function toggleStatus(id) {
  activities = activities.map(activity =>
    activity.id === id
      ? { ...activity, completed: !activity.completed }
      : activity
  );

  renderActivities();
}

// Delete Activity
function deleteActivity(id) {
  activities = activities.filter(activity => activity.id !== id);
  renderActivities();
}

// Update Progress
function updateProgress() {
  const completed = activities.filter(a => a.completed).length;
  document.getElementById("progress").innerText =
    `${completed} out of ${activities.length} activities completed`;
}

// Save to Local Storage
function saveData() {
  localStorage.setItem("activities", JSON.stringify(activities));
}

// Initial Load
renderActivities();