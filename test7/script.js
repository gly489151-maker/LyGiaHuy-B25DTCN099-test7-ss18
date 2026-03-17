let products = [
 { id: 1, code: "SP001", name: "Laptop Dell XPS 15", price: 25000000 },
 { id: 2, code: "SP002", name: "iPhone 15 Pro Max", price: 32900000 },
 { id: 3, code: "SP003", name: "Samsung Galaxy S24 Ultra", price: 28900000 },
 { id: 4, code: "SP004", name: "Tai nghe AirPods Pro 2", price: 5990000 },
 { id: 5, code: "SP005", name: "Bàn phím cơ Logitech MX Keys", price: 2990000 },
 { id: 6, code: "SP006", name: "Chuột không dây Logitech MX Master 3", price: 2490000 },
 { id: 7, code: "SP007", name: "Màn hình Dell UltraSharp U2720Q", price: 12900000 },
 { id: 8, code: "SP008", name: "MacBook Pro 14 inch M3", price: 45900000 },
 { id: 9, code: "SP009", name: "iPad Pro 12.9 inch M2", price: 28900000 },
 { id: 10, code: "SP010", name: "Loa Bluetooth JBL Flip 6", price: 3990000 }
];

let form = document.getElementById("product-form");
let codeInput = document.getElementById("product-code");
let nameInput = document.getElementById("product-name");
let priceInput = document.getElementById("product-price");
let tbody = document.getElementById("product-tbody");

let currentPage = 1;
let perPage = 5;

renderProducts();

form.addEventListener("submit", function (e) {
 e.preventDefault();

 let code = codeInput.value.trim();
 let name = nameInput.value.trim();
 let price = Number(priceInput.value);

 // validate code
 if (code === "") {
  alert("Mã sản phẩm không được để trống!");
  return;
 }

for (let i = 0 ; i < products.length ; i++){
    if (products[i].code === code){
        alert("Mã sản phẩm đã tồn tại");
        return ; 
    }
}
 // validate name
 if (name === "") {
  alert("Tên sản phẩm không được để trống!");
  return;
 }

 if (name.length < 3) {
  alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
  return;
 }

 // validate price
 if (!priceInput.value) {
  alert("Giá sản phẩm không được để trống!");
  return;
 }

 if (price <= 0 || price < 1000) {
  alert("Giá sản phẩm phải là số dương và tối thiểu 1,000 đ!");
  return;
 }

 // thêm sản phẩm
 products.push({
  id: products.length + 1,
  code,
  name,
  price
 });

 alert("Thêm sản phẩm thành công!");

 form.reset();

 renderProducts();
});

function renderProducts() {

 tbody.innerHTML = "";

 let start = (currentPage - 1) * perPage;
 let end = start + perPage;

 let pageProducts = products.slice(start, end);

 pageProducts.forEach((product, index) => {

  let tr = document.createElement("tr");

  tr.innerHTML = `
  <td>${start + index + 1}</td>
  <td>${product.code}</td>
  <td>${product.name}</td>
  <td>${formatPrice(product.price)}</td>
  <td>
   <div class="action-buttons">
    <button class="btn-edit">Sửa</button>
    <button class="btn-delete" onclick="deleteProduct('${product.code}')">Xóa</button>
   </div>
  </td>
  `;

  tbody.appendChild(tr);

 });

}

function deleteProduct(code){

 let confirmDelete = confirm("Bạn có chắc muốn xóa?");
 if(!confirmDelete) return;

 let index = products.findIndex(p => p.code === code);

 products.splice(index,1);

 renderProducts();

}

function formatPrice(price){
 return price.toLocaleString("vi-VN");
}