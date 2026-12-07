const mahsulotNomi = "MacBook Air M2";
let narxi = 1150;
const mavjudmi = true;
let chegirma = null;
let yetkazibBerishSana;
const idRaqami = 98765432101234567890n;
const maxsusKod = Symbol("laptop");
const xususiyatlar = { rang: "kumush" };

console.log(typeof mahsulotNomi);
console.log(typeof narxi);
console.log(typeof mavjudmi);
console.log(typeof chegirma);
console.log(typeof yetkazibBerishSana);
console.log(typeof idRaqami);
console.log(typeof maxsusKod);
console.log(typeof xususiyatlar);

const blok = document.getElementById("mahsulot");
blok.innerHTML = `
    <h2>${mahsulotNomi}</h2>
    <p>Narxi: $${narxi}</p>
    <p>Rangi: ${xususiyatlar.rang}</p>
    <p>Sotuvda mavjud: ${mavjudmi ? "Ha" : "Yo'q"}</p>
    <p>ID raqami: ${idRaqami}</p>
`;
