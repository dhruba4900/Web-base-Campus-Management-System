const API = "http://localhost:5000/api/users";

export async function addStudent(name) {
  const res = await fetch(`${API}/student`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  return res.json();
}

export async function addTeacher(name) {
  const res = await fetch(`${API}/teacher`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  return res.json();
}

export async function getUsers() {
  const res = await fetch(API);
  return res.json();
}
