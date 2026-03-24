// GET & SAVE
function getPasses() {
  return JSON.parse(localStorage.getItem("passes")) || [];
}

function savePasses(passes) {
  localStorage.setItem("passes", JSON.stringify(passes));
}

// LOGIN
function login() {
  let role = document.getElementById("role").value;
  if (role === "student") {
    window.location.href = "student.html";
  } else {
    window.location.href = "admin.html";
  }
}

// LOGOUT
function logout() {
  window.location.href = "index.html";
}

// PASSWORD
function togglePassword() {
  let p = document.getElementById("password");
  p.type = p.type === "password" ? "text" : "password";
}

// APPLY PASS
function applyPass() {
  let reason = document.getElementById("reason").value;

  if (reason.trim() === "") {
    alert("Enter reason!");
    return;
  }

  let passes = getPasses();
  passes.push({ reason, status: "Pending" });

  savePasses(passes);
  document.getElementById("reason").value = "";
  renderPasses();
}

// RENDER PASSES
function renderPasses() {
  let list = document.getElementById("passList");
  if (!list) return;

  let passes = getPasses();
  list.innerHTML = "";

  passes.forEach((p, i) => {
    let li = document.createElement("li");
    li.innerHTML = `${p.reason} - <b>${p.status}</b>`;

    if (window.location.pathname.includes("admin")) {
      let approve = document.createElement("button");
      approve.innerText = "✔";
      approve.onclick = () => {
        passes[i].status = "Approved";
        savePasses(passes);
        renderPasses();
        updatePending();
      };

      let reject = document.createElement("button");
      reject.innerText = "✖";
      reject.onclick = () => {
        passes[i].status = "Rejected";
        savePasses(passes);
        renderPasses();
        updatePending();
      };

      li.appendChild(document.createElement("br"));
      li.appendChild(approve);
      li.appendChild(reject);
    }

    list.appendChild(li);
  });
}

// ROOM
function toggleRoom() {
  let room = localStorage.getItem("roomStatus") || "Vacant";
  room = room === "Vacant" ? "Occupied" : "Vacant";
  localStorage.setItem("roomStatus", room);
  loadRoom();
}

function loadRoom() {
  let room = localStorage.getItem("roomStatus") || "Vacant";
  let el = document.getElementById("roomStatus");
  if (el) el.innerText = "Room 101: " + room;
}

// VOTING
function vote(type) {
  let votes = JSON.parse(localStorage.getItem("votes")) || { veg: 0, nonveg: 0 };

  if (type === "Veg") votes.veg++;
  else votes.nonveg++;

  localStorage.setItem("votes", JSON.stringify(votes));
  loadVotes();
}

function loadVotes() {
  let votes = JSON.parse(localStorage.getItem("votes")) || { veg: 0, nonveg: 0 };
  let el = document.getElementById("voteResult");
  if (el) el.innerText = `Veg: ${votes.veg} | Non-Veg: ${votes.nonveg}`;
}

// PENDING COUNT
function updatePending() {
  let passes = getPasses();
  let count = passes.filter(p => p.status === "Pending").length;
  let el = document.getElementById("pendingCount");
  if (el) el.innerText = count;
}

// LOAD
window.onload = function () {
  renderPasses();
  loadRoom();
  loadVotes();
  updatePending();
};