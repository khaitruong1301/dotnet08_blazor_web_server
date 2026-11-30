// Lệnh output
console.log("Hello, JavaScript Basics!");
console.error("This is an error message.");
console.warn("This is a warning message.");
console.info("This is an informational message.");
console.debug("This is a debug message.");
//DOM trong js 
//Dom trong js = queryselector tìm thấy selector đầu tiên sẽ nhận
document.querySelector("#output").innerHTML = "Hello, DOM!";
document.querySelector(".inputText").value="xyz";
//Dom trong js đến nhiều thẻ thì dùng querySelectorAll('selector'): Nếu không có thẻ nào khớp với selector thì trả về mảng rỗng
// JS variable
//primitive type: string, number, boolean
// từ khoá khai báo biến : let và const (hằng số)
let title = "abc";
title = 1;
const domain = "https://apistore.cybersoft.edu.vn";
console.log("Kiểu dữ liệu của biến title:", typeof title);
// reference type: object
//1/ collection(kiểu dữ liệu tập hợp): list, dict, tuple, hashset ...
//2/ class

//object trong js : {key:value} -> bạn phải đặt key và set value
let obProduct = {
    "id": 1,
    name: "ABC",
    'price ':1000,
    ['desc']: "lorem ...",
    ['other desc']: '...',
    showInfo: function () {
        console.log('show info')
    }
};
console.log(obProduct);
//array trong js cũng là object nhưng không cần đặt key -> sinh key từ 0 -> n
let lstNumber = [1,2,3,4];
let lstName = ['name 1','name 2', 'name 3'];
let lstTuple = [1,'iphone',1000, function () {
    console.log('show info')
}]

console.log("object product", obProduct);

console.log('id object', obProduct['id']);
console.log('id object', obProduct["other desc"]);
obProduct.showInfo();
obProduct["showInfo"]();

//Duyệt từng thuộc tính object
for(let key in obProduct){
    if(typeof obProduct[key] == 'function'){
        obProduct[key]();
    }else {
        console.log("key name:",key , " - value: ", obProduct[key])
    }
}

//Duyệt array
console.log("list number",lstNumber);
console.log("list string",lstName);
console.log(lstName[0]);
console.log(lstName[lstName.length - 1]);

for(let i=0;i<lstName.length;i++){
    console.log(lstName[i])
}

for(let index in lstName){
    console.log(lstName[index])
};

console.log('---------duyệt list dùng for of -----------')
//Duyệt list 
for(let value of lstName){
    console.log(value);
}

// hàm: 
//declaration function (hỗ trợ this) - trong js không có khái niệm overload function
function tenHam(){
    console.log('nội dung ghi đè');
}
let tenHam2 = function () {
    console.log("cách khai báo hàm kiểu 2");
}
//expression function (không hỗ trợ this)
let showInfo = () => {
    console.log('hiển thị tiêu đề!');
    
}
showInfo();

// Các hàm xử lý list tương tự linq trong C#

const arrayProduct = [
  { id: 1, name: "iPhone 16 Pro Max", price: 34990000, type: "phone" },
  { id: 2, name: "Samsung Galaxy S25", price: 25990000, type: "phone" },
  { id: 3, name: "Xiaomi 14 Ultra", price: 22990000, type: "phone" },
  { id: 4, name: "iPad Pro M4", price: 28990000, type: "tablet" },
  { id: 5, name: "Samsung Galaxy Tab S10", price: 21990000, type: "tablet" },
  { id: 6, name: "Xiaomi Pad 6", price: 8990000, type: "tablet" },
  { id: 7, name: "MacBook Pro M4", price: 42990000, type: "laptop" },
  { id: 8, name: "Dell XPS 15", price: 35990000, type: "laptop" },
  { id: 9, name: "Asus ROG Strix G16", price: 32990000, type: "laptop" },
  { id: 10, name: "AirPods Pro 2", price: 5990000, type: "accessory" }
];

//Duyệt list : R
arrayProduct.forEach((item,index) => {
    console.log('index', index, item);
});

for (let item of arrayProduct){
    console.log(item);
};
//where -> filter
// Lấy danh sách phân tử dựa trên điều kiện
console.log(' ----------- filter -------------')
let lstTable = arrayProduct.filter(item => item.type == 'tablet');
console.log(lstTable);

// find, findIndex , singleOrderfault -> find, findIndex
let index5 = arrayProduct.findIndex(item => item.id == 5);

let value5 = arrayProduct.find(item => item.id == 5);
console.log(index5);
console.log(value5);

//lodash : cung cấp những hàm xử lý phức tạp cho collection

let arrProductOrder = arrayProduct.sort((item2,item1)=>{
    if(item2.name < item1.name){
        return -1;
    }
    return 1;
})

console.log(arrProductOrder);


let arrProductOrderLodash = _.orderBy(arrayProduct,['name'], ['asc'])

const sortedProducts = _.orderBy(arrayProduct, ["name"], ["desc"]);

console.log(sortedProducts);

//map: dùng để biến đổi arrayA -> arrayB

let arrNewProduct = arrayProduct.map((item,index)=> {

    return {maSanPham:item.name,tenSanPham:item.price}
});

console.log(arrNewProduct);


const newArray = _.map(arrayProduct, (item) => ({
  maSanPham: item.id,
  tenSanPham: item.name
}));
console.log(newArray);


// Lớp đối tượng 
import { Product} from "./models/Product.js";

let prd1 = new Product();
prd1.id = 1;
prd1.name='iphone';
prd1.price = 1000;
console.log("-----object prod1 ----")
prd1.showInfo();
prd1.showDetail();
prd1.showDetailArrow();

let prd2 = {...prd1};
console.log(prd2);


//Lưu trữ ....
/*
    localstorage: lưu được dài hạn trừ khi người dùng xoá
    sessionStorage: lưu được trong phiên mở web khi đóng tất cả các tab thì sẽ mất
    cookie: lưu được dài hạn có thời gian tồn tại
    indexDB: dùng để lưu dữ liệu dạng có cấu trúc table và sử dụng nhiều phương thức (nhưng cần người dùng cho phép)

    GET,SET,REMOVE

    Object -> string: JSON.stringify() //Khi nén thành string phương thức bị loại bỏ
    string -> object: JSON.parse()

*/

//Localstorage
document.querySelector("#btnSetLocalStorage").onclick = () => {
    localStorage.setItem("Product",JSON.stringify(prd1)); 
}

document.querySelector("#btnSetSessionStorage").onclick = () => {
    sessionStorage.setItem("Product",JSON.stringify(prd1)); 
}


document.querySelector("#btnGetLocalStorage").onclick = () => {
    let sData = localStorage.getItem("Product");
    let obProduct = JSON.parse(sData);
    console.log('sData',sData);
    console.log('obProduct',obProduct);
    obProduct.showInfo = function () {
        console.log(obProduct.id,obProduct.name,obProduct.price);
    }
    obProduct.showInfo();
}


document.querySelector("#btnGetSessionStorage").onclick = () => {
    let sData = sessionStorage.getItem("Product");
    let obProduct = JSON.parse(sData);
    console.log('sData',sData);
    console.log('obProduct',obProduct);
    obProduct.showInfo = function () {
        console.log(obProduct.id,obProduct.name,obProduct.price);
    }
    obProduct.showInfo();
}


//cookie set get remove
let setCookie = (name,value,days) => {
    let expires = "";
    if (days) {
        let date = new Date();
        date.setTime(date.getTime() + (days*24*60*60*1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "")  + expires + "; path=/";
}

let getCookie = (name) => {
    let nameEQ = name + "=";
    let ca = document.cookie.split(';');
    for(let i=0;i < ca.length;i++) {
        let c = ca[i];
        while (c.charAt(0)==' ') c = c.substring(1,c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
    }
    return null;
}

let removeCookie = (name) => {
    document.cookie = name+'=; Max-Age=-99999999;';
}   

document.querySelector("#btnSetCookie").onclick = () => {
    setCookie("Product", JSON.stringify(prd1), 7);
}

document.querySelector("#btnGetCookie").onclick = () => {
    let sData = getCookie("Product");
    let obProduct = JSON.parse(sData);
    console.log('sData',sData);
    console.log('obProduct',obProduct);
    obProduct.showInfo = function () {
        console.log(obProduct.id,obProduct.name,obProduct.price);
    }
    obProduct.showInfo();
}

document.querySelector("#btnRemoveCookie").onclick = () => {
    removeCookie("Product");
}


//DB Index 
//setup dbindex
let db;
let request = indexedDB.open("ProductDB", 1);

request.onsuccess = function(event) {
    db = event.target.result;
};

request.onupgradeneeded = function(event) {
    db = event.target.result;
    if (!db.objectStoreNames.contains("Products")) {
        db.createObjectStore("Products", { keyPath: "id" });
    }
};
//Khai báo table Products
let productStore;
request.onsuccess = function(event) {
    db = event.target.result;
    productStore = db.transaction("Products", "readwrite").objectStore("Products");
};
//tạo dữ liệu trong indexedDB
let addProductToDB = (product) => {
    let transaction = db.transaction("Products", "readwrite");
    let store = transaction.objectStore("Products");
    store.add(product);
}

//lấy dữ liệu từ indexedDB
let getProductFromDB = (id, callback) => {
    let transaction = db.transaction("Products", "readonly");
    let store = transaction.objectStore("Products");
    let request = store.get(id);
    request.onsuccess = function(event) {
        callback(event.target.result);
    }
}   

//xóa dữ liệu từ indexedDB
let removeProductFromDB = (id) => {
    let transaction = db.transaction("Products", "readwrite");
    let store = transaction.objectStore("Products");
    store.delete(id);
}


document.querySelector("#btnAddProductToDB").onclick = () => {
    addProductToDB({id:1,name:'Product 1',price:100});
}   
document.querySelector("#btnGetProductFromDB").onclick = () => {
    getProductFromDB(1, (product) => {
        console.log('Product from DB:', product);
    });
}

document.querySelector("#btnRemoveProductFromDB").onclick = () => {
    removeProductFromDB(1);
}


// ----- Request data from fetch -----------------------

document.querySelector("#btnFetchData").onclick = async () => {
    let response = await fetch("https://apistore.cybersoft.edu.vn/api/Store/getAll");

    let data = await response.json();
    console.log('Fetched data:', data);
 
}
    
document.querySelector("#btnPostData").onclick = async () => {
    let postData = {
        "id": 0,
        "name": "string",
        "alias": "string",
        "latitude": "string",
        "longtitude": "string",
        "description": "string",
        "image": "string",
        "deleted": true
    };


    let response = await fetch("https://apistore.cybersoft.edu.vn/api/Store", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(postData)
    });

    let data = await response.json();
    console.log('Posted data:', data);
}

document.querySelector("#btnDeleteData").onclick = async () => {
    let response = await fetch("https://apistore.cybersoft.edu.vn/api/Store/1", {
        method: "DELETE"
    });
    let data = await response.json();
    console.log('Deleted data:', data);
}


document.querySelector("#btnPutData").onclick = async () => {
    let putData = {
        "id": 0,
        "name": "string",
        "alias": "string",
        "latitude": "string",
        "longtitude": "string",
        "description": "string",
        "image": "string",
        "deleted": true
    };

    let response = await fetch("https://apistore.cybersoft.edu.vn/api/Store", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(putData)
    });

    let data = await response.json();
    console.log('Put data:', data);
}






