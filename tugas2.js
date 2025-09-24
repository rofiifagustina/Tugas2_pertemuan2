//ini nomer 1 dan 2
let keranjang =["Minyak","cabai","Garam","Beras","Gula"];
console.log("isi awal keranjang:",keranjang);

keranjang.push("kopi");
console.log("setelah ada push :",keranjang);

keranjang.unshift("Teh");
console.log("setelah ada unshift :",keranjang);

keranjang.pop();
console.log("setelah di pop :", keranjang);

keranjang.shift();
console.log("setelah di shift :", keranjang);


//ini nomer 3
for(let i = 0; i < keranjang.length; i++) {
    console.log(`keranjang ke-${i+1}: ${keranjang[i]}`);
}

//Ini nomor 4
const produk = [
  { nama: "Beras", harga: 50000 },
  { nama: "Minyak", harga: 20000 },
  { nama: "Gula", harga: 5000}
];

produk.push({nama: "cabai", harga: 36000});
console.table(produk);
produk.pop();
console.table(produk);

//Buat fungsi
function TambahProduk(nama,harga){
    produk.push({nama,harga});
    console.log (`Produk ${nama}ditambahkan`);
}
function HitungTotal() {
  let total = 0;
  for (let p of produk) {
    total += p.harga;
  }
  return total;
}
if (produk.length > 0) {
  console.log("Produk tersedia");
} else {
  console.log("Produk kosong");
}

TambahProduk("Garam", 3000);
console.table(produk);
console.log("Total harga semua produk:", HitungTotal());


//ini switch
let kodeHari = new Date().getDay(); // 0=Minggu, 1=Senin, 2=Selasa dst
switch (kodeHari) {
  case 0: console.log("Minggu"); break;
  case 1: console.log("Senin"); break;
  case 2: console.log("Selasa"); break;
  case 3: console.log("Rabu"); break;
  case 4: console.log("Kamis"); break;
  case 5: console.log("Jum'at"); break;
  case 6: console.log("Sabtu"); break;
  default: console.log("Kode hari tidak valid");
}
