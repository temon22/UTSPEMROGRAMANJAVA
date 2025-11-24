// Default akun login
const adminUser = {
    username: "admin",
    password: "12345"
};

// ---------------- LOGIN ----------------

function login() {
    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;

    if (u === adminUser.username && p === adminUser.password) {
        localStorage.setItem("logged", "admin");
        showCRUD();
    } else {
        alert("Username atau password salah!");
    }
}

function showCRUD() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("crudBox").classList.remove("hidden");
    document.getElementById("userLogged").innerText = "Admin";
    loadData();
}

function logout() {
    localStorage.removeItem("logged");
    location.reload();
}

if (localStorage.getItem("logged")) {
    showCRUD();
}

// ---------------- CRUD ----------------

function loadData() {
    let data = JSON.parse(localStorage.getItem("mahasiswa")) || [];
    let tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";

    data.forEach((mhs, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${mhs.nim}</td>
                <td>${mhs.nama}</td>
                <td>${mhs.prodi}</td>
                <td>${mhs.angkatan}</td>
                <td>
                    <button class="btn-warning" onclick="editData(${i})">Edit</button>
                    <button class="btn-danger" onclick="deleteData(${i})">Hapus</button>
                </td>
            </tr>
        `;
    });
}

function saveData() {
    let nim = document.getElementById("nim").value;
    let nama = document.getElementById("nama").value;
    let prodi = document.getElementById("prodi").value;
    let angkatan = document.getElementById("angkatan").value;
    let editId = document.getElementById("editId").value;

    if (!nim || !nama || !prodi || !angkatan) {
        alert("Semua field wajib diisi!");
        return;
    }

    let data = JSON.parse(localStorage.getItem("mahasiswa")) || [];

    if (editId !== "") {
        data[editId] = { nim, nama, prodi, angkatan };
        alert("Data diperbarui!");
    } else {
        data.push({ nim, nama, prodi, angkatan });
        alert("Data ditambahkan!");
    }

    localStorage.setItem("mahasiswa", JSON.stringify(data));

    clearForm();
    loadData();
}

function editData(i) {
    let data = JSON.parse(localStorage.getItem("mahasiswa")) || [];
    let m = data[i];

    document.getElementById("nim").value = m.nim;
    document.getElementById("nama").value = m.nama;
    document.getElementById("prodi").value = m.prodi;
    document.getElementById("angkatan").value = m.angkatan;
    document.getElementById("editId").value = i;
}

function deleteData(i) {
    if (!confirm("Hapus data ini?")) return;
    let data = JSON.parse(localStorage.getItem("mahasiswa")) || [];
    data.splice(i, 1);
    localStorage.setItem("mahasiswa", JSON.stringify(data));
    loadData();
}

function clearForm() {
    document.getElementById("editId").value = "";
    document.getElementById("nim").value = "";
    document.getElementById("nama").value = "";
    document.getElementById("prodi").value = "";
    document.getElementById("angkatan").value = "";
}
