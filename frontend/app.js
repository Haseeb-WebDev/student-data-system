// app.js

// 1️⃣ Define the backend URL (replace localhost with your EC2 public IP later)
const BASE_URL = "http://localhost:3000/api/students";

// 2️⃣ When the form is submitted, send POST request to backend
document.getElementById("studentForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const student = {
    name: document.getElementById("name").value,
    rollNumber: document.getElementById("rollNumber").value,
    class: document.getElementById("class").value,
    marks: document.getElementById("marks").value,
  };

  // 👉 Sending data to backend (POST /api/students)
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });

  if (res.ok) {
    alert("✅ Student added successfully!");
    document.getElementById("studentForm").reset();
    loadStudents();
  } else {
    alert("❌ Failed to add student.");
  }
});

// 3️⃣ Fetch and display all students
async function loadStudents() {
  const res = await fetch(BASE_URL);
  const students = await res.json();

  const tableBody = document.getElementById("studentTable");
  tableBody.innerHTML = "";

  students.forEach((s) => {
    const row = `<tr class="border-b">
      <td class="p-2">${s.name}</td>
      <td class="p-2">${s.rollNumber}</td>
      <td class="p-2">${s.class}</td>
      <td class="p-2">${s.marks}</td>
    </tr>`;
    tableBody.innerHTML += row;
  });

  // Update Chart
  updateChart(students);
}

// 4️⃣ Read and upload .txt file
document.getElementById("uploadBtn").addEventListener("click", async () => {
  const file = document.getElementById("fileInput").files[0];
  if (!file) return alert("Please select a file.");

  const text = await file.text();
  const lines = text.trim().split("\n");

  for (const line of lines) {
    // Expecting format: Name,RollNo,Class,Marks
    const [name, rollNumber, cls, marks] = line.split(",");
    await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, rollNumber, class: cls, marks }),
    });
  }

  alert("✅ File uploaded successfully!");
  loadStudents();
});

// 5️⃣ Chart.js visualization
let chart;
function updateChart(students) {
  const ctx = document.getElementById("marksChart").getContext("2d");
  const labels = students.map((s) => s.name);
  const data = students.map((s) => s.marks);

  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Marks",
          data,
        },
      ],
    },
  });
}

// 6️⃣ Load students when page opens
loadStudents();
