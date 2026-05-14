// WHATSAPP LINK
const WHATSAPP_LINK = "https://wa.link/man4rp";

// PRODUCT LIST
const products = [

/* PHONES */
{
  id: 1,
  name: "Samsung Galaxy S24 Ultra",
  price: "₦1,050,000",
  category: "phone",
  image: "data:image/webp;base64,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"
},

{
  id: 2,
  name: "iPhone 15 Pro",
  price: "₦1,100,000",
  category: "phone",
  image: "https://thf.bing.com/th/id/OIP.-iOsOj5tLbXSGoUO2_Kh5AHaEe?w=298&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
},

{
  id: 3,
  name: "Google Pixel 8",
  price: "₦720,000",
  category: "phone",
  image: "https://images.unsplash.com/photo-1567581935884-3349723552ca?q=80&w=800&auto=format&fit=crop"
},

{
  id: 4,
  name: "Infinix Zero Ultra",
  price: "₦390,000",
  category: "phone",
  image: "https://thf.bing.com/th/id/OIP.FPW3KDqd_uKmJM1lsENyJQHaHa?w=181&h=181&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
},

{
  id: 5,
  name: "Redmi Note 13",
  price: "₦330,000",
  category: "phone",
  image: "https://thf.bing.com/th/id/OIP.m9feeY_mAcRc-fDwX3V0_AHaGH?w=231&h=191&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
},

/* LAPTOPS */
{
  id: 6,
  name: "MacBook Air M2",
  price: "₦1,500,000",
  category: "laptop",
  image: "https://thf.bing.com/th/id/OIP.J_C_ltP-XLSCClCRTcEdoAHaE8?w=260&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
},

{
  id: 7,
  name: "HP EliteBook",
  price: "₦580,000",
  category: "laptop",
  image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop"
},

{
  id: 8,
  name: "Dell XPS 13",
  price: "₦680,000",
  category: "laptop",
  image: "data:image/webp;base64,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"
},

{
  id: 9,
  name: "Lenovo ThinkPad",
  price: "₦560,000",
  category: "laptop",
  image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop"
},

{
  id: 10,
  name: "ASUS Gaming Laptop",
  price: "₦1,150,000",
  category: "laptop",
  image: "https://thf.bing.com/th/id/OIP.z_Qpzmh8RCGP7f-V8nkrewHaEK?w=248&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
},

/* ACCESSORIES */
{
  id: 11,
  name: "AirPods Pro",
  price: "₦180,000",
  category: "accessory",
  image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=800&auto=format&fit=crop"
},

{
  id: 12,
  name: "Oraimo Power Bank",
  price: "₦35,000",
  category: "accessory",
  image: "https://thf.bing.com/th/id/OIP.qIykh8JLTLMzqNBCX2cT7wHaHa?w=188&h=188&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
},

{
  id: 13,
  name: "Gaming Headset",
  price: "₦58,000",
  category: "accessory",
  image: "https://tse4.mm.bing.net/th/id/OIP.DWLO00Y0H-Caa1BVUrNClgHaHq?cb=thfc1&pid=ImgDet&w=192&h=198&c=7&o=7&rm=3"
},

{
  id: 14,
  name: "Bluetooth Speaker",
  price: "₦45,000",
  category: "accessory",
  image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop"
},

{
  id: 15,
  name: "Smart Watch",
  price: "₦120,000",
  category: "accessory",
  image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop"
},

/* MORE PRODUCTS */
{
  id: 16,
  name: "iPad Pro",
  price: "₦980,000",
  category: "phone",
  image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop"
},

{
  id: 17,
  name: "Tecno Camon 30",
  price: "₦410,000",
  category: "phone",
  image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?q=80&w=800&auto=format&fit=crop"
},

{
  id: 18,
  name: "Wireless Mouse",
  price: "₦18,000",
  category: "accessory",
  image: "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=800&auto=format&fit=crop"
},

{
  id: 19,
  name: "USB-C Charger",
  price: "₦22,000",
  category: "accessory",
  image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800&auto=format&fit=crop"
},

{
  id: 20,
  name: "Acer Predator",
  price: "₦1,300,000",
  category: "laptop",
  image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop"
}

];

// TARGET ELEMENT
const productList = document.getElementById("productList");

// DISPLAY PRODUCTS
function displayProducts(list){

  productList.innerHTML = "";

  list.forEach(function(product){

    productList.innerHTML += `

      <div class="card">

        <img src="${product.image}" alt="${product.name}">

        <div class="card-content">

          <h3>${product.name}</h3>

          <div class="price">${product.price}</div>

          <a href="${WHATSAPP_LINK}" target="_blank" class="whatsapp">

            <i class="fab fa-whatsapp"></i>
            Buy Now

          </a>

        </div>

      </div>

    `;

  });

}

// INITIAL LOAD
displayProducts(products);

// SEARCH FUNCTION
document.querySelector(".searchbar")
.addEventListener("keyup", function(e){

  const value = e.target.value.toLowerCase();

  const filteredProducts = products.filter(function(product){

    return product.name.toLowerCase().includes(value);

  });

  displayProducts(filteredProducts);

});

// CATEGORY FILTER
document.querySelectorAll(".buttons button")
.forEach(function(button){

  button.addEventListener("click", function(){

    document.querySelector(".buttons .active")
    .classList.remove("active");

    button.classList.add("active");

    const selectedCategory = button.dataset.cat;

    if(selectedCategory === "all"){

      displayProducts(products);

    }else{

      const filtered = products.filter(function(product){

        return product.category === selectedCategory;

      });

      displayProducts(filtered);

    }

  });

});