for(let i=1; i<=5; i++) {
    console.log(i);
}

function kocax(name, umur){
    return("hello " + name + " bersama " + umur);
}
let vantex = "fadly";
let vantex1 = "dianaa";
console.log(kocax(vantex, vantex1));

function tambahDanCetak(a, b){
    for(let i = 1; i <= 3; i++){
        console.log(i + ": " + (a + b));
    }
}

tambahDanCetak(5, 2);
tambahDanCetak(10, 20);

let ikan = ["ikan goreng", "ikan bakar", "sop ikan"];
// for (let i=0; i<ikan.length; i++){
//     console.log(ikan[i]);
// }
ikan.push("ikan asam manis");
ikan.shift();
console.log(ikan[0]);

// ikan.forEach(ikan => console.log(ikan));
ikan.forEach(function(batu){
    console.log(batu);
});

function tampilkanProduk() {
      // Ambil nilai dari input
      let kategori = document.getElementById("kategoriInput").value.toLowerCase();

      // Filter produk berdasarkan kategori
      let hasil = penyimpanan.filter(item => item.nama.toLowerCase() === kategori);

      // Ambil div output
      let output = document.getElementById("output");
      output.innerHTML = ""; // kosongkan dulu

      if (hasil.length === 0) {
        output.innerHTML = "<p>Tidak ada produk dengan kategori: " + kategori + "</p>";
      } else {
        hasil.forEach(item => {
          output.innerHTML += `
            <div style="margin-bottom:10px;">
              <h3>${item.nama}</h3>
              <p>Kategori: ${item.kategori}</p>
              <img src="${item.gambar}" width="150">
            </div>
          `;
        });
      }
    }