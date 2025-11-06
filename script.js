// عبارة غن رقم المنتجات
let productId = 1;
let products = [];

// عبارة عن استدعاء الفورم , وبعدين لما اضغط علي زر الفورم هيحصل شئ معين , 
document.getElementById("productForm").addEventListener("submit" , function(e){
    e.preventDefault();

    // Catch all Value
    let name = document.getElementById('productName').value;
    let price = document.getElementById('productPrice').value;
    let imageFile = document.getElementById('productImage').files[0];

    let reader = new FileReader();

    reader.onload = function (){
        let product = {
            id:productId++,
            name:name,
            price:price,
            image:reader.result
        };
        products.push(product);
        renderProducts();
        document.getElementById("productForm").reset();
    };

    reader.readAsDataURL(imageFile);
});

// _____________________________

// Read
function renderProducts(){
    let tableBody = document.getElementById('productTableBody');
    tableBody.innerHTML = "";

    products.forEach(product=>{
        let row = document.createElement("tr");
        row.innerHTML = `
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td><img src="${product.image}" width="100"></td>
        <td class="btn btn-warning btn-sm" onclick="editProduct(${product.id})">تتعديل</td>
        <td class="btn btn-danger btn-sm"  onclick="deleteProduct(${product.id})">حذف</td>
        `;
        tableBody.appendChild(row);
    });

}


// ----------- Edit --------
function editProduct(id){
    let product = products.find(p => p.id === id);
    if(product){
        document.getElementById('productName').value = product.name;
        document.getElementById('productPrice').value = product.price;

        let submitButton = document.querySelector('form button');
        submitButton.textContent="تحديث المنتج";
        
        submitButton.onclick = function(e){
            e.preventDefault();
            product.name = document.getElementById('productName').value;
            product.price = document.getElementById('productPrice').value;
            renderProducts();

            document.getElementById("productForm").reset();
            submitButton.textContent="إضافة المنتج";

            submitButton.onclick = null;

        }
    
    }
}
 
// ----------- delete ------
function deleteProduct(id){
    products = products.filter(product=>product.id !== id);
    renderProducts();
}

