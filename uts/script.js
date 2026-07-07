document.addEventListener("DOMContentLoaded", () => {
  // Ambil elemen form dan input berdasarkan ID-nya
  const mailingForm = document.getElementById("mailingListForm");
  const namaInput = document.getElementById("nama");
  const emailInput = document.getElementById("email");
  const interestSelect = document.getElementById("interest");

  // ==========================================
  // LOAD DATA DARI LOCAL STORAGE (PERSISTENCE)
  // ==========================================
  // Saat halaman di-refresh, cek apakah data lama tersimpan. Jika ada, masukkan kembali ke form.
  if (localStorage.getItem("thirdImpactMailingList")) {
    const savedData = JSON.parse(localStorage.getItem("thirdImpactMailingList"));
    
    namaInput.value = savedData.nama || "";
    emailInput.value = savedData.email || "";
    interestSelect.value = savedData.interest || "";
  }

  // ==========================================
  // HANDLE SUBMIT & SIMPAN KE LOCAL STORAGE
  // ==========================================
  mailingForm.addEventListener("submit", (event) => {
    // Mencegah browser reload halaman secara default saat submit
    event.preventDefault(); 

    // Validasi tambahan/manual bisa ditaruh di sini jika diperlukan, 
    // namun validasi HTML (required, minlength, type="email") sudah otomatis berjalan.

    // Satukan data form ke dalam satu objek
    const userData = {
      nama: namaInput.value,
      email: emailInput.value,
      interest: interestSelect.value,
      joinedAt: new Date().toISOString() // Optional: buat tahu kapan dia join
    };

    // Simpan objek data ke localStorage (wajib diubah ke string via JSON.stringify)
    localStorage.setItem("thirdImpactMailingList", JSON.stringify(userData));

    // Beri feedback visual ke user
    alert(`Thank you, ${userData.nama}! You have successfully joined the third.imp333ct mailing list.`);
  });
});