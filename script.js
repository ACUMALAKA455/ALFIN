
/* ============================================
   JADWAL PIKET SMK CIBENING
   JavaScript
   ============================================ */


/* =====================================
   1. DATA HARI
   ===================================== */

const hari = [
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat"
];


/* =====================================
   2. JADWAL KOSONG
   ===================================== */

function jadwalKosong() {
    return {
        Senin: [],
        Selasa: [],
        Rabu: [],
        Kamis: [],
        Jumat: []
    };
}


/* =====================================
   3. DATA KELAS DAN SISWA
   ===================================== */

const daftarKelas = {

    /* ---------- KELAS 10 ---------- */
    kelas10: [

        {
            id: "x-acp",
            nama: "ACP",
            siswa: {
                Senin: ["Elmira", "Gilang", "Kaisar", "Talita"],
                Selasa: ["Daffa", "Dendi", "Nabila", "Titin", "Windi"],
                Rabu: ["Ika", "Ispan", "Janatun", "Sugiman", "Sulistiawati"],
                Kamis: ["Eli", "Naila", "Rafka", "Tomi"],
                Jumat: ["All Students"]
            }
        },

        {
            id: "x-tkj1",
            nama: "TKJ 1",
            siswa: {
                Senin: ["Adnan", "Alfi", "Fitri", "Irwan", "Putra", "Riska"],
                Selasa: ["Dafa", "Guna", "Nadia", "Nasya", "Nizar", "Reva"],
                Rabu: ["Erni", "Satria", "Selpi", "Teguh", "Zera", "Zulfa"],
                Kamis: ["Anwar", "Fahmi", "Kaiza", "Nanda", "Rafki", "Reyha"],
                Jumat: ["Hasan", "Jihan", "Keisa", "Laela", "Rega", "Ridho", "Wikaeni"]
            }
        },

        {
            id: "x-tkj2",
            nama: "TKJ 2",
            siswa: {
                Senin: ["Alia", "Alvin", "Arya", "Azi", "Lovi", "Nida"],
                Selasa: ["Alfa", "Dea", "Hera", "Marsal", "Sela", "Wendri"],
                Rabu: ["Adit", "Bayu", "Dinda", "Lidia", "Rey"],
                Kamis: ["Aqeela", "Carli", "Dino", "Irfan", "Nugi"],
                Jumat: ["Azam", "Geraldo", "Musafi", "Rafael", "Risyana"]
            }
        },

        {
            id: "x-akl",
            nama: "AKL",
            siswa: {
                Senin: ["Dena", "Fitri", "Karmila", "Sekar", "Widia"],
                Selasa: ["Salsa", "Suci", "Opi", "Upi"],
                Rabu: ["Andin", "Ita", "Kayla", "Mala", "Siti"],
                Kamis: ["Cinta", "Elsa", "Naila", "Risda", "Siva"],
                Jumat: ["Amara", "Cika", "Indah", "Nisa", "Via"]
            }
        },

        {
            id: "x-tsm1",
            nama: "TSM 1",
            siswa: {
                Senin: ["Abiyasa", "Adila", "Faiq", "Fazhri", "Kevin"],
                Selasa: ["Abi", "Daffa", "Hasbi", "Mahesa", "Zaki"],
                Rabu: ["Nadia", "Nur", "Refan", "Rehan"],
                Kamis: ["Reza", "Riko", "Rohman", "Satria"],
                Jumat: ["Segi", "Siti", "Tio", "Yanwar"]
            }
        },

        {
            id: "x-tsm2",
            nama: "TSM 2",
            siswa: {
                Senin: ["Azril", "Barik", "Dafi", "Daus", "Dede"],
                Selasa: ["Denmas", "Fahri", "Ghibransyah", "Indra", "Irfan"],
                Rabu: ["Gilang", "Ikhsan", "Irfan.K", "Rendra"],
                Kamis: ["M.Rizki", "Nuriman", "Rifaldo"],
                Jumat: ["Ripal", "Rizki.R", "Rizqi", "Sovian"]
            }
        }
    ],


    /* ---------- KELAS 11 ---------- */
    kelas11: [

        {
            id: "xi-acp",
            nama: "ACP",
            siswa: {
                Senin: ["Arif", "Agung", "Elvian", "Fita", "Ilham.S"],
                Selasa: ["Aldo", "Amir", "Fitri", "Hilmi", "Teguh"],
                Rabu: ["Anisa", "Bunga", "Ghibran", "Nugi", "Widi"],
                Kamis: ["Aurel", "Bakhits", "Cahya", "Evan", "Tinta"],
                Jumat: ["Galuh", "Hana", "Ilham.T", "Rakha", "Tery"]
            }
        },

        {
            id: "xi-tkj",
            nama: "TKJ",
            siswa: {
                Senin: ["Alif", "Chazira", "Dadang", "Eva", "Mala", "Nazwa", "Zahra.D"],
                Selasa: ["Ayu.N", "Ayu.S", "Hanapi", "Iswatun", "Kartika", "Rizki", "Syafa"],
                Rabu: ["China", "Hikmah", "Novi", "Puspita", "Reval", "Rima", "Syaban"],
                Kamis: ["Aldo", "Elsa", "Keisyah", "Tama", "Wilda", "Zahra.K", "Zahra.S"],
                Jumat: ["April", "Cahayu", "Cica", "Denisa", "Hani", "Wisnu"]
            }
        },

        {
            id: "xi-tsm",
            nama: "TSM",
            siswa: {
                Senin: ["Ahmad", "Ainurafiq", "Alfan", "Ejjer", "Fadil", "Hildan"],
                Selasa: ["Agil", "Dafa", "Haikal", "Iqbal", "Refiansyah", "Rendy"],
                Rabu: ["Restu", "Riana", "Rido", "Rizki.AL", "Rizki.AN", "Sakhi"],
                Kamis: ["Satrio", "Sultan", "Thomas", "Wafaz", "Wildan"],
                Jumat: ["Ghilar", "Marvel", "Padlan", "Willi", "Zaka"]
            }
        }
    ],


    /* ---------- KELAS 12 ---------- */
    kelas12: [

        {
            id: "xii-acp",
            nama: "ACP",
            siswa: {
                Senin: ["Kayra", "Novel", "Royan", "Taufik", "Wildan", "Zahra"],
                Selasa: ["Ahmad", "Alif", "Cinta", "Dina", "Jihan"],
                Rabu: ["Alfiniar", "Farel", "Nur", "Rindi", "Satria"],
                Kamis: ["Alfin", "Haliman", "Nazhua", "Nazla", "Rabiin"],
                Jumat: ["Bima", "Irma", "Okta", "Septian", "Sofiyatul", "Zasqia"]
            }
        },

        {
            id: "xii-tkj1",
            nama: "TKJ 1",
            siswa: {
                Senin: ["Badru", "Indi", "Ira", "Keyla", "Pirbi", "Robi", "Yoga"],
                Selasa: ["Almas", "Elsa", "Kevin", "Rika", "Sulis", "Wimar"],
                Rabu: ["Dinda.O", "Ibra", "Juju", "Merisa", "Rafi", "Ridho"],
                Kamis: ["Andika", "Dinda.J", "Mila", "Tria", "Triyanti", "Syahril"],
                Jumat: ["Adit", "Ajeung", "Apud", "Dede", "Delya", "Irgi", "Nikita"]
            }
        },

        {
            id: "xii-tkj2",
            nama: "TKJ 2",
            siswa: {
                Senin: ["Adli", "Basyar", "Farel", "Jumi", "Revita"],
                Selasa: ["Danil", "Dona", "Melqi", "Niki", "Rafi"],
                Rabu: ["Alan", "Dara", "Kenzie", "Nova", "Reyhan", "Tasya"],
                Kamis: ["Anton", "Aviv", "D'tania", "Fuji", "Mawar", "Sofwan"],
                Jumat: ["Alfad", "Iqbal", "Rindi", "Silfi", "Tino", "Tyas"]
            }
        },

        {
            id: "xii-akl",
            nama: "AKL",
            siswa: {
                Senin: ["Adinda", "Agiska", "Anastasya", "Andini"],
                Selasa: ["Aura", "Delvi", "Ena", "Kansha"],
                Rabu: ["Karisma", "Mawar", "Naomi", "Ramae"],
                Kamis: ["Resa", "Rilda", "Risa", "Saskia"],
                Jumat: ["Sherllyta", "Tiara.A", "Tiara.N", "Zaskia"]
            }
        },

        {
            id: "xii-tsm",
            nama: "TSM",
            siswa: {
                Senin: ["Alfa", "Apri", "Dafa", "Maruf", "Restu"],
                Selasa: ["Dandi", "Fadli.A", "Fadli.B", "Faisal", "Kanaya"],
                Rabu: ["Ardi", "Kamila", "Nizar", "Rido", "Santanu"],
                Kamis: ["Fahri", "Galang", "Jihan", "Rafi", "Samudra"],
                Jumat: ["Dika", "Giza", "Rifaldi", "Riski"]
            }
        }
    ]
};


/* =====================================
   4. LOGIN
   ===================================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = document
            .getElementById("username")
            .value
            .trim()
            .toUpperCase();

        const password = document
            .getElementById("password")
            .value;

        if (
            username === "SMK CIBENING" &&
            password === "123SMK321"
        ) {
            document.getElementById("error").style.display = "none";
            document.getElementById("loginPage").style.display = "none";
            document.getElementById("dashboard").style.display = "block";

            const tombolAwal = document.querySelector(".nav-btn");

            if (tombolAwal) {
                showPage("tugas", tombolAwal);
            }

        } else {
            const error = document.getElementById("error");

            if (error) {
                error.style.display = "block";
            }
        }
    });
}


/* =====================================
   5. MENU UTAMA
   ===================================== */

function showPage(id, button) {
    document.querySelectorAll("#dashboard .page")
        .forEach(function(page) {
            page.classList.remove("active");
        });

    const halaman = document.getElementById(id);

    if (halaman) {
        halaman.classList.add("active");
    }

    document.querySelectorAll(".nav-btn")
        .forEach(function(btn) {
            btn.classList.remove("active");
        });

    if (button) {
        button.classList.add("active");
    }
}


/* =====================================
   6. MENU TINGKAT KELAS
   ===================================== */

function showLevel(id, button) {
    document.querySelectorAll("#jadwal .subpage")
        .forEach(function(page) {
            page.classList.remove("active");
        });

    const halaman = document.getElementById(id);

    if (halaman) {
        halaman.classList.add("active");
    }

    if (button && button.parentElement) {
        button.parentElement.querySelectorAll("button")
            .forEach(function(btn) {
                btn.classList.remove("active");
            });
    }

    if (button) {
        button.classList.add("active");
    }
}


/* =====================================
   7. PILIH JURUSAN / KELAS
   ===================================== */

function showClass(id, button) {
    const parent = button.closest(".subpage");

    if (!parent) return;

    parent.querySelectorAll(".class-page")
        .forEach(function(page) {
            page.classList.remove("active");
        });

    const halaman = document.getElementById(id);

    if (halaman && parent.contains(halaman)) {
        halaman.classList.add("active");
    }

    if (button.parentElement) {
        button.parentElement.querySelectorAll("button")
            .forEach(function(btn) {
                btn.classList.remove("active");
            });
    }

    button.classList.add("active");
}


/* =====================================
   8. MEMBUAT MENU KELAS OTOMATIS
   ===================================== */

function buatMenuKelas(level) {
    const menu = document.getElementById("menu-" + level);
    const isi = document.getElementById("isi-" + level);

    if (!menu || !isi || !daftarKelas[level]) return;

    menu.replaceChildren();
    isi.replaceChildren();

    daftarKelas[level].forEach(function(kelas, index) {

        /* Tombol kelas */
        const tombol = document.createElement("button");
        tombol.textContent = kelas.nama;

        if (index === 0) {
            tombol.classList.add("active");
        }

        tombol.addEventListener("click", function() {
            showClass(kelas.id, this);
        });

        menu.appendChild(tombol);


        /* Halaman kelas */
        const halaman = document.createElement("div");

        halaman.id = kelas.id;
        halaman.className =
            "class-page" + (index === 0 ? " active" : "");

        isi.appendChild(halaman);

        buatJadwal(halaman, kelas);
    });
}


/* =====================================
   9. MEMBUAT MENU HARI
   ===================================== */

function buatJadwal(tempat, kelas) {
    const menuHari = document.createElement("div");
    menuHari.className = "day-menu";

    const schedule = document.createElement("div");
    schedule.className = "schedule";

    const judul = document.createElement("h3");

    const info = document.createElement("p");
    info.className = "info";

    const daftar = document.createElement("div");
    daftar.className = "student-list";

    schedule.append(judul, info, daftar);
    tempat.append(menuHari, schedule);

    hari.forEach(function(h, index) {
        const tombol = document.createElement("button");
        tombol.textContent = h;

        tombol.addEventListener("click", function() {
            tampilkanHari(
                h, kelas, tombol, menuHari,
                judul, info, daftar
            );
        });

        menuHari.appendChild(tombol);

        if (index === 0) {
            tampilkanHari(
                h, kelas, tombol, menuHari,
                judul, info, daftar
            );
        }
    });
}


/* =====================================
   10. MENAMPILKAN NAMA SISWA
   ===================================== */

function tampilkanHari(
    h, kelas, tombol, menuHari,
    judul, info, daftar
) {
    judul.textContent = kelas.nama + " - Hari " + h;

    const namaSiswa = kelas.siswa[h] || [];

    info.textContent =
        "Hari: " + h +
        " | Jumlah siswa piket: " +
        namaSiswa.length + " orang";

    daftar.replaceChildren();

    if (namaSiswa.length === 0) {
        const pesan = document.createElement("div");

        pesan.className = "empty-message";
        pesan.textContent = "Nama siswa belum diisi.";

        daftar.appendChild(pesan);

    } else {
        namaSiswa.forEach(function(nama, index) {

            const kartu = document.createElement("div");
            kartu.className = "student";

            const nomor = document.createElement("span");
            nomor.className = "student-number";
            nomor.textContent = index + 1;

            const namaTampil = document.createElement("strong");
            namaTampil.className = "student-name";
            namaTampil.textContent = nama;

            kartu.append(nomor, namaTampil);
            daftar.appendChild(kartu);
        });
    }

    menuHari.querySelectorAll("button")
        .forEach(function(btn) {
            btn.classList.remove("active");
        });

    tombol.classList.add("active");
}


/* =====================================
   11. JAM DIGITAL
   ===================================== */

function updateClock() {
    const now = new Date();

    const tanggal = now.toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const waktu = now.toLocaleTimeString("id-ID");

    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent =
            "📅 " + tanggal + " | 🕐 " + waktu;
    }
}

updateClock();
setInterval(updateClock, 1000);


/* =====================================
   12. LOGOUT
   ===================================== */

function logout() {
    const dashboard = document.getElementById("dashboard");
    const loginPage = document.getElementById("loginPage");

    if (dashboard) dashboard.style.display = "none";
    if (loginPage) loginPage.style.display = "flex";

    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const error = document.getElementById("error");

    if (username) username.value = "";
    if (password) password.value = "";
    if (error) error.style.display = "none";
}


/* =====================================
   13. INISIALISASI MENU KELAS
   ===================================== */

Object.keys(daftarKelas).forEach(function(level) {
    buatMenuKelas(level);
});
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "123SMK321") {

        document.getElementById("loginPage").style.display = "none";

        const dashboard = document.getElementById("dashboard");
        dashboard.style.display = "block";

        document.getElementById("error").style.display = "none";

        showPage("tugas", document.querySelector(".nav-btn"));

    } else {
        document.getElementById("error").style.display = "block";
    }
});