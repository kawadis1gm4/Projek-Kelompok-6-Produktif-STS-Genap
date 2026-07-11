// kriteria: array (untuk menyimpan data bus yang diinputkan user)
let listBus = []; 
let barisLagiDiedit = -1; // Variabel bantuan untuk fitur edit

function tambahData() {
    // DOM: ambil data dari inputan user
    const nama = document.getElementById("namaBus").value;
    const rute = document.getElementById("tujuanBus").value;
    const jam = document.getElementById("jamBus").value;
    const harga = document.getElementById("hargaBus").value;

    // kriteria: kotak dialog (buat validasi input data bus biar ngga kosong pas di simpan)
    if (nama === "" || rute === "" || jam === "" || harga === "") {
        alert("Jangan dikosongkan ya!");
        return;
    }

    // kriteria: object string (buat rute bus jadi huruf kecil semua)
    let ruteKecil = rute.toLowerCase();

    // kriteria: object math (buat id bus random)
    let idBus = Math.floor(Math.random() * 900) + 100;

    // kriteria: object date (buat waktu input data bus)
    const tgl = new Date();
    let waktuInput = tgl.getHours() + ":" + tgl.getMinutes();

    // kriteria: object (buat object baru untuk data bus)
    let busBaru = {
        id: idBus,
        namaBus: nama,
        ruteBus: ruteKecil,
        jamBus: jam,
        hargaBus: harga,
        waktu: waktuInput
    };

    // Logika Simpan atau Update
    if (barisLagiDiedit === -1) {
        listBus.push(busBaru);
    } else {
        // Kalau lagi di edit, timpa data di baris yang tadi diklik
        busBaru.id = listBus[barisLagiDiedit].id; // Tetap pakai ID lama
        listBus[barisLagiDiedit] = busBaru;
        barisLagiDiedit = -1; // balikin ke mode normal
        document.querySelector(".btn-simpan").innerText = "Simpan Data";
    }

    // Bersihkan input
    document.getElementById("namaBus").value = "";
    document.getElementById("tujuanBus").value = "";
    document.getElementById("jamBus").value = "";
    document.getElementById("hargaBus").value = "";

    munculkanTabel();
}

function munculkanTabel() {
    const tabel = document.getElementById("tempatData");
    let baris = "";

    for (let i = 0; i < listBus.length; i++) {
        baris += `<tr>
            <td style="font-size: 11px; color: #7a6e60;">#${listBus[i].id}</td>
            <td class="td-nama">${listBus[i].namaBus}</td>
            <td class="td-tujuan"><span>${listBus[i].ruteBus}</span></td>
            <td>${listBus[i].jamBus}</td>
            <td class="td-harga">Rp ${listBus[i].hargaBus}</td>
            <td style="font-size: 11px;">${listBus[i].waktu}</td>
            <td>
                <button class="btn-edit" onclick="pindahKeForm(${i})">Edit</button>
                <button class="btn-hapus" onclick="hapusData(${i})">Hapus</button>
            </td>
        </tr>`;
    }
    tabel.innerHTML = baris;
    document.getElementById("jumlahData").innerText = listBus.length + " armada";
}

// fungsi edit: mindahin data dari tabel balik ke kotak input
function pindahKeForm(nomor) {
    barisLagiDiedit = nomor; 
    const data = listBus[nomor];

    document.getElementById("namaBus").value = data.namaBus;
    document.getElementById("tujuanBus").value = data.ruteBus;
    document.getElementById("jamBus").value = data.jamBus;
    document.getElementById("hargaBus").value = data.hargaBus;

    document.querySelector(".btn-simpan").innerText = "Update Data Bus";
}

// kriteria: function dan kotak dialog (buat konfirmasi sebelum hapus data bus)
function hapusData(nomor) {
    if (confirm("Hapus jadwal ini?")) {
        listBus.splice(nomor, 1);
        barisLagiDiedit = -1; 
        munculkanTabel();
    }
}