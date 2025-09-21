document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const formMobil = document.getElementById("formMobil");
    const ringkasanDiv = document.getElementById("ringkasan");
    const konfirmasiBtn = document.getElementById("konfirmasi");

    // SIGN UP
    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const nama = document.getElementById("nama").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;
            const phone = document.getElementById("phone").value.trim();

            if (nama.length < 3 || nama.length > 32 || /\d/.test(nama)) {
                alert("Nama lengkap harus 3–32 karakter dan tidak boleh mengandung angka");
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert("Format email tidak valid");
                return;
            }

            if (password.length < 8) {
                alert("Password minimal berjumlah 8 karakter");
                return;
            }

            if (password !== confirmPassword) {
                alert("Password dan Konfirmasi Password tidak sesuai");
                return;
            }

            const phoneRegex = /^08[0-9]{8,14}$/;
            if (!phoneRegex.test(phone)) {
                alert("Nomor HP harus mulai dengan 08, hanya angka, dan panjang 10–16 digit");
                return;
            }

            localStorage.setItem("userName", nama);
            localStorage.setItem("userEmail", email);
            localStorage.setItem("userPassword", password);
            localStorage.setItem("userPhone", phone);

            alert("Sign up sudah berhasil! Silakan login.");
            window.location.href = "login.html";
        });
    }

    // LOGIN
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;

            if (email === "" || password === "") {
                alert("Email dan Password harus diisi");
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert("Format email tidak valid!");
                return;
            }

            const savedEmail = localStorage.getItem("userEmail");
            const savedPassword = localStorage.getItem("userPassword");

            if (email === savedEmail && password === savedPassword) {
                alert("Login berhasil!");
                window.location.href = "home.html";
            } else {
                alert("Email atau Password salah");
            }
        });
    }

    // FORM BELI MOBIL
    if (formMobil) {
        formMobil.addEventListener("submit", (e) => {
        e.preventDefault();

        const merk = document.getElementById("merk").value;
        const jenis = document.getElementById("jenis").value;
        const tahun = parseInt(document.getElementById("tahun").value);

        // Perbaikan parsing harga
        const hargaInput = document.getElementById("harga").value;
        const harga = parseInt(hargaInput.replace(/[.,]/g, "")) || 0;

        const plat = document.getElementById("plat").value;
        const pemilik = document.getElementById("pemilik").value;

        const tahunSekarang = new Date().getFullYear();
        const umur = tahunSekarang - tahun;

        let premi = 0;
        if (umur <= 3) {
            premi = 0.025 * harga;
        } else if (umur > 3 && umur <= 5 && harga < 200000000) {
            premi = 0.04 * harga;
        } else if (umur > 3 && umur <= 5 && harga >= 200000000) {
            premi = 0.03 * harga;
        } else if (umur > 5) {
            premi = 0.05 * harga;
        }

        localStorage.setItem("mobilMerk", merk);
        localStorage.setItem("mobilJenis", jenis);
        localStorage.setItem("mobilTahun", tahun);
        localStorage.setItem("mobilHarga", harga);
        localStorage.setItem("mobilPlat", plat);
        localStorage.setItem("mobilPemilik", pemilik);
        localStorage.setItem("mobilPremi", premi);

        const hasilDiv = document.getElementById("hasilPremi");
        hasilDiv.textContent = "Premi Asuransi per tahun: Rp " + premi.toLocaleString("id-ID");

        document.getElementById("checkoutBtn").style.display = "block";
    });
}


    // CHECKOUT MOBIL
    if (ringkasanDiv) {
        const merk = localStorage.getItem("mobilMerk");
        const jenis = localStorage.getItem("mobilJenis");
        const tahun = localStorage.getItem("mobilTahun");
        const harga = localStorage.getItem("mobilHarga");
        const plat = localStorage.getItem("mobilPlat");
        const pemilik = localStorage.getItem("mobilPemilik");
        const premi = localStorage.getItem("mobilPremi");

        ringkasanDiv.innerHTML = `
            <p><strong>Nama Pemilik:</strong> ${pemilik}</p>
            <p><strong>Merk Mobil:</strong> ${merk}</p>
            <p><strong>Jenis Mobil:</strong> ${jenis}</p>
            <p><strong>Tahun Pembuatan:</strong> ${tahun}</p>
            <p><strong>Harga Mobil:</strong> Rp ${parseInt(harga).toLocaleString("id-ID")}</p>
            <p><strong>Nomor Plat:</strong> ${plat}</p>
            <p><strong>Premi Per Tahun:</strong> Rp ${parseInt(premi).toLocaleString("id-ID")}</p>
        `;
    }

    if (konfirmasiBtn) {
        konfirmasiBtn.addEventListener("click", () => {
            alert("Pembelian Asuransi Mobil berhasil!");
            localStorage.removeItem("mobilMerk");
            localStorage.removeItem("mobilJenis");
            localStorage.removeItem("mobilTahun");
            localStorage.removeItem("mobilHarga");
            localStorage.removeItem("mobilPlat");
            localStorage.removeItem("mobilPemilik");
            localStorage.removeItem("mobilPremi");
            window.location.href = "home.html";
        });
    }
});

    // BELI KESEHATAN
    const formKesehatan = document.getElementById("formKesehatan");
        if (formKesehatan) {
            formKesehatan.addEventListener("submit", (e) => {
            e.preventDefault();

            const nama = document.getElementById("nama").value.trim();
            const umur = parseInt(document.getElementById("umur").value);
            const gender = document.getElementById("gender").value;
            const plan = document.getElementById("plan").value;

            if (!nama || !plan || isNaN(umur)) {
            alert("Mohon isi semua data dengan benar!");
            return;
            }

            let premi = 0;
            if (plan === "Basic") premi = 2000000;
            else if (plan === "Silver") premi = 3500000;
            else if (plan === "Gold") premi = 5000000;

            if (umur > 50) premi *= 1.5;

            let tambahan = [];
            document.querySelectorAll("#formKesehatan input[type=checkbox]:checked").forEach(cb => {
            tambahan.push(cb.value);
            premi += 500000;
            });

            localStorage.setItem("kesNama", nama);
            localStorage.setItem("kesUmur", umur);
            localStorage.setItem("kesGender", gender);
            localStorage.setItem("kesPlan", plan);
            localStorage.setItem("kesTambahan", tambahan.join(", "));
            localStorage.setItem("kesPremi", premi);

            document.getElementById("hasilPremi").innerHTML = `
            <h3>Ringkasan Premi</h3>
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>Umur:</strong> ${umur} tahun</p>
            <p><strong>Jenis Kelamin:</strong> ${gender}</p>
            <p><strong>Paket:</strong> ${plan}</p>
            <p><strong>Tambahan:</strong> ${tambahan.join(", ") || "-"}</p>
            <p><strong>Premi per Tahun:</strong> Rp ${premi.toLocaleString("id-ID")}</p>
            `;

            document.getElementById("checkoutKesehatanBtn").style.display = "block";
            document.getElementById("checkoutKesehatanBtn").onclick = () => {
            window.location.href = "checkout-kesehatan.html";
        };
    });
}

    // CHECKOUT KESEHATAN
    const ringkasanKesehatan = document.getElementById("ringkasanKesehatan");
        const konfirmasiKesehatan = document.getElementById("konfirmasiKesehatan");
        if (ringkasanKesehatan) {
        const nama = localStorage.getItem("kesNama");
        const umur = localStorage.getItem("kesUmur");
        const gender = localStorage.getItem("kesGender");
        const plan = localStorage.getItem("kesPlan");
        const tambahan = localStorage.getItem("kesTambahan");
        const premi = localStorage.getItem("kesPremi");

        ringkasanKesehatan.innerHTML = `
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Umur:</strong> ${umur}</p>
        <p><strong>Jenis Kelamin:</strong> ${gender}</p>
        <p><strong>Paket Asuransi:</strong> ${plan}</p>
        <p><strong>Tambahan:</strong> ${tambahan || "-"}</p>
        <p><strong>Premi per Tahun:</strong> Rp ${parseInt(premi).toLocaleString("id-ID")}</p>
        `;
    }
    if (konfirmasiKesehatan) {
        konfirmasiKesehatan.addEventListener("click", () => {
        alert("Pembelian Asuransi Kesehatan berhasil!");
        ["kesNama","kesUmur","kesGender","kesPlan","kesTambahan","kesPremi"].forEach(k => localStorage.removeItem(k));
        window.location.href = "home.html";
    });
}

    // BELI JIWA
        const formJiwa = document.getElementById("formJiwa");
        if (formJiwa) {
        formJiwa.addEventListener("submit", (e) => {
        e.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const umur = parseInt(document.getElementById("umur").value);
        const gender = document.getElementById("gender").value;
        const paket = document.getElementById("paket").value;

        if (!nama || !paket || isNaN(umur)) {
            alert("Mohon isi semua data dengan benar!");
            return;
        }

        let premi = 0;
        if (paket === "Berjangka") premi = 1500000;
        else if (paket === "Seumur Hidup") premi = 3000000;

        if (umur > 50) premi += 500000;
        else if (umur > 30) premi += 250000;

        let tambahan = [];
        if (document.getElementById("tambahan1").checked) {
            tambahan.push("Penyakit Kritis");
            premi += 200000;
        }
        if (document.getElementById("tambahan2").checked) {
            tambahan.push("Kecelakaan");
            premi += 150000;
        }
        if (document.getElementById("tambahan3").checked) {
            tambahan.push("Rawat Inap Premium");
            premi += 250000;
        }

        localStorage.setItem("jiwaNama", nama);
        localStorage.setItem("jiwaUmur", umur);
        localStorage.setItem("jiwaGender", gender);
        localStorage.setItem("jiwaPaket", paket);
        localStorage.setItem("jiwaTambahan", tambahan.join(", "));
        localStorage.setItem("jiwaPremi", premi);

        document.getElementById("hasilPremi").innerHTML = `
            <h3>Ringkasan Premi</h3>
            <p><b>Nama:</b> ${nama}</p>
            <p><b>Umur:</b> ${umur} tahun</p>
            <p><b>Jenis Kelamin:</b> ${gender}</p>
            <p><b>Paket:</b> ${paket}</p>
            <p><b>Tambahan:</b> ${tambahan.length ? tambahan.join(", ") : "-"}</p>
            <p><strong>Total Premi per Tahun:</strong> Rp ${premi.toLocaleString("id-ID")}</p>
        `;

        document.getElementById("checkoutJiwaBtn").style.display = "block";
        document.getElementById("checkoutJiwaBtn").onclick = () => {
            window.location.href = "checkout-jiwa.html";
        };
    });
}



    // CHECKOUT JIWA
    const ringkasanJiwa = document.getElementById("ringkasanJiwa");
        const konfirmasiJiwa = document.getElementById("konfirmasiJiwa");
        if (ringkasanJiwa) {
        const nama = localStorage.getItem("jiwaNama");
        const umur = localStorage.getItem("jiwaUmur");
        const gender = localStorage.getItem("jiwaGender");
        const paket = localStorage.getItem("jiwaPaket");
        const premi = localStorage.getItem("jiwaPremi");

        ringkasanJiwa.innerHTML = `
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Umur:</strong> ${umur}</p>
        <p><strong>Jenis Kelamin:</strong> ${gender}</p>
        <p><strong>Paket Asuransi:</strong> ${paket}</p>
        <p><strong>Premi per Tahun:</strong> Rp ${parseInt(premi).toLocaleString("id-ID")}</p>
        `;
    }
        if (konfirmasiJiwa) {
        konfirmasiJiwa.addEventListener("click", () => {
        alert("Pembelian Asuransi Jiwa berhasil!");
        ["jiwaNama","jiwaUmur","jiwaGender","jiwaPaket","jiwaPremi"].forEach(k => localStorage.removeItem(k));
        window.location.href = "home.html";
    });
}
