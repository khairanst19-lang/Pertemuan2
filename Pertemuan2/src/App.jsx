import { useState, useEffect } from "react";
import "./App.css";

// --- 1. KOMPONEN HEADER ---
function Header() {
  return (
    <div className="title-section">
      <h1>Lilac <span>Garden</span> 🌸</h1>
      <p className="subtitle">Ensiklopedia Bunga Indah dari Seluruh Dunia</p>
    </div>
  );
}

// --- 2. KOMPONEN CHILD (Poin: Menggunakan Props) ---
function FlowerItem({ nama, asal, warna, makna }) {
  return (
    <div className="card">
      <div className="origin-tag">📍 {asal}</div>
      <h2>{nama}</h2>
      
      <div className="info-box">
        <strong>Warna:</strong> {warna}
      </div>

      <div className="info-box">
        <strong>Makna:</strong> {makna}
      </div>
    </div>
  );
}

export default function App() {
  // --- 3. DATA ARRAY (State & LocalStorage) ---
  const [flowers, setFlowers] = useState(() => {
    // Mengambil data dari localStorage saat pertama kali load
    const savedData = localStorage.getItem("gardenData");
    return savedData ? JSON.parse(savedData) : [
      {
        nama: "Lavender",
        asal: "Mediterania",
        warna: "Ungu (Lilac)",
        makna: "Ketenangan & Kesetiaan"
      },
      {
        nama: "Sakura",
        asal: "Jepang",
        warna: "Merah Muda",
        makna: "Pembaruan & Harapan"
      }
    ];
  });

  const [form, setForm] = useState({
    nama: "",
    asal: "",
    warna: "",
    makna: ""
  });

  const [showForm, setShowForm] = useState(false);

  // Efek untuk menyimpan data ke localStorage setiap kali state 'flowers' berubah
  useEffect(() => {
    localStorage.setItem("gardenData", JSON.stringify(flowers));
  }, [flowers]);

  // --- 4. MENGAMBIL DATA DARI FORMULIR ---
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFlowers([...flowers, form]); // Menambahkan data baru ke array state

    // Reset Form ke keadaan kosong
    setForm({ nama: "", asal: "", warna: "", makna: "" });
    setShowForm(false);
  };

  return (
    <div className="container">
      <Header />

      <button className="btn-add" onClick={() => setShowForm(true)}>
        + Tambah Bunga Baru
      </button>

      {/* MODAL FORM (Tampil jika showForm bernilai true) */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Tanam Bunga Baru</h3>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="nama"
                placeholder="Nama Bunga (Contoh: Mawar)"
                value={form.nama}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="asal"
                placeholder="Asal Negara (Contoh: Belanda)"
                value={form.asal}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="warna"
                placeholder="Warna Dominan"
                value={form.warna}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="makna"
                placeholder="Makna/Filosofi Bunga"
                value={form.makna}
                onChange={handleChange}
                required
              />

              <div className="modal-buttons">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Batal
                </button>

                <button type="submit" className="btn-save">
                  Simpan ke Taman
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- 5. TAMPILKAN DATA ARRAY (Poin: Mapping) --- */}
      <div className="card-container">
        {flowers.map((item, index) => (
          <FlowerItem
            key={index}
            nama={item.nama}
            asal={item.asal}
            warna={item.warna}
            makna={item.makna}
          />
        ))}
      </div>
    </div>
  );
}