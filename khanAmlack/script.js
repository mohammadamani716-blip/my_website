const container =
document.getElementById("properties");



const properties =
(JSON.parse(localStorage.getItem("properties")) || [])

.sort((a,b)=> b.id - a.id);



const user =
JSON.parse(localStorage.getItem("user"));





// نمایش آگهی‌ها
function renderProperties(data){

if(!container) return;

container.innerHTML = "";



const favorites =
JSON.parse(
localStorage.getItem("favorites")
) || [];



data.forEach(p => {

let ownerButtons = "";



// فقط صاحب آگهی
if(user && user.id == p.userId){

ownerButtons = `

<button
class="delete-btn"
onclick="deleteProperty(${p.id})">

حذف آگهی

</button>



<a
href="edit-property.html?id=${p.id}"
class="edit-btn">

ویرایش آگهی

</a>

`;

}



const isFav =
favorites.includes(Number(p.id));



container.innerHTML += `

<div class="property-card">



<div class="property-image">

<img src="${p.images?.[0] || p.image}">

</div>



<div class="property-info">

<h3 class="title">

${p.title}

</h3>



<p class="city">

${p.city} - ${p.type || ""}

</p>



<p>

${p.area} متر |
${p.rooms} اتاق

</p>



<span class="price">

${Number(p.price).toLocaleString()}
تومان

</span>



<a
href="info.html?id=${p.id}"
class="details-btn">

جزئیات بیشتر...

</a>



<br>



${ownerButtons}



<button
class="fav-btn ${isFav ? "active-fav" : ""}"
onclick="toggleFavorite(${p.id})">

❤️

</button>



</div>

</div>

`;

});

}



renderProperties(properties);





// دکمه‌ها
const logoutBtn =
document.getElementById("logoutBtn");

const authBtn =
document.getElementById("authBtn");

const addBtn =
document.getElementById("addBtn");

const panelBtn =
document.getElementById("panelBtn");



// اگر کاربر وارد شده
if(user){

if(authBtn){

authBtn.style.display = "none";

}

}



// اگر مهمان
else{

if(logoutBtn){

logoutBtn.style.display = "none";

}

if(addBtn){

addBtn.style.display = "none";

}

if(panelBtn){

panelBtn.style.display = "none";

}

}





// حذف آگهی
function deleteProperty(id){

let properties =

JSON.parse(
localStorage.getItem("properties")
) || [];



properties =

properties.filter(
p => p.id !== id
);



localStorage.setItem(

"properties",

JSON.stringify(properties)

);



location.reload();

}





// خوش‌آمدگویی
const welcome =
document.getElementById("welcome");



if(user && welcome){

welcome.innerHTML =

`👋 خوش آمدی
${user.name || user.username}`;

}





// خروج
function logout(){

alert("با موفقیت خارج شدید 👋");

localStorage.removeItem("user");

localStorage.removeItem("token");

location.href = "index.html";

}





// سرچ زنده
function liveSearch(){

const searchInput =
document.querySelector(".what");

if(!searchInput) return;



const value =
searchInput.value.toLowerCase();



const cards =
document.querySelectorAll(".property-card");



const notFound =
document.getElementById(
"notFoundMessage"
);



let found = false;



cards.forEach(card => {

const text =
card.innerText.toLowerCase();



// پیدا شد
if(text.includes(value)){

card.style.display = "flex";

found = true;

}



// پیدا نشد
else{

card.style.display = "none";

}

});



// اگر چیزی نبود
if(notFound){

if(found){

notFound.style.display =
"none";

}
else{

notFound.style.display =
"block";

}

}

}





// دارک مود
function toggleDarkMode(){

document.body.classList.toggle(
"dark"
);



if(

document.body.classList.contains(
"dark"
)

){

localStorage.setItem(
"theme",
"dark"
);

}
else{

localStorage.setItem(
"theme",
"light"
);

}

}





// ذخیره حالت
const savedTheme =

localStorage.getItem(
"theme"
);



if(savedTheme === "dark"){

document.body.classList.add(
"dark"
);

}





// فیلترها
const filterCity =
document.getElementById("searchCity");

const filterType =
document.getElementById("searchType");

const filterMinPrice =
document.getElementById("minPrice");

const filterMaxPrice =
document.getElementById("maxPrice");

const filterArea =
document.getElementById("minArea");





function filterProperties(){

let filtered =

properties.filter(p => {



// شهر
const cityMatch =

!filterCity?.value ||

p.city
.toLowerCase()
.includes(
filterCity.value.toLowerCase()
);



// نوع ملک
const typeMatch =

!filterType?.value ||

p.type === filterType.value;



// حداقل قیمت
const minPriceMatch =

!filterMinPrice?.value ||

Number(p.price) >=
Number(filterMinPrice.value);



// حداکثر قیمت
const maxPriceMatch =

!filterMaxPrice?.value ||

Number(p.price) <=
Number(filterMaxPrice.value);



// متراژ
const areaMatch =

!filterArea?.value ||

Number(p.area) >=
Number(filterArea.value);





return(

cityMatch &&

typeMatch &&

minPriceMatch &&

maxPriceMatch &&

areaMatch

);

});



renderProperties(filtered);



const notFound =

document.getElementById(
"notFoundMessage"
);



if(notFound){

if(filtered.length === 0){

notFound.style.display =
"block";

}
else{

notFound.style.display =
"none";

}

}

}





// دکمه فیلتر
const filterBtn =
document.getElementById("filterBtn");



if(filterBtn){

filterBtn.addEventListener(
"click",
filterProperties
);

}





// باز و بسته شدن فیلتر
const toggleFilters =
document.getElementById("toggleFilters");

const filtersBox =
document.querySelector(".filters");



if(toggleFilters){

toggleFilters.addEventListener(
"click",
()=>{

if(filtersBox){

filtersBox.classList.toggle(
"hidden"
);

}

});

}





// دکمه رفتن بالا
const scrollTopBtn =
document.getElementById(
"scrollTopBtn"
);



// اسکرول
window.addEventListener(
"scroll",
()=>{

if(!scrollTopBtn) return;



const scrollTop =

document.documentElement.scrollTop;



const height =

document.documentElement.scrollHeight -

document.documentElement.clientHeight;



const scrollPercent =

(scrollTop / height) * 100;



// درصد
scrollTopBtn.style.setProperty(
"--scroll",
`${scrollPercent}%`
);



// نمایش
if(scrollTop > 300){

scrollTopBtn.style.display =
"block";

}
else{

scrollTopBtn.style.display =
"none";

}

}
);



// رفتن بالا
function scrollToTop(){

if(!scrollTopBtn) return;

window.scrollTo({

top:0,

behavior:"smooth"

});

}





// علاقه‌مندی
function toggleFavorite(id){

// اگر لاگین نیست
if(!user){

alert("اول وارد شوید ❤️");

location.href = "auth.html";

return;

}



let favorites =

JSON.parse(
localStorage.getItem("favorites")
) || [];



id = Number(id);



// حذف
if(favorites.includes(id)){

favorites =

favorites.filter(
f => f !== id
);

alert(
"از علاقه‌مندی حذف شد 💔"
);

}



// اضافه
else{

favorites.push(id);

alert(
"به علاقه‌مندی اضافه شد ❤️"
);

}



localStorage.setItem(

"favorites",

JSON.stringify(favorites)

);



renderProperties(properties);

}





// نوتیفیکیشن چت
const notification =
document.getElementById(
"chatNotification"
);

if(user && notification){

const chats =
JSON.parse(
localStorage.getItem("chats")
) || {};

let latestPropertyId = null;
let hasUnread = false;

for(let chatId in chats){

const messages =
chats[chatId];

if(!messages || messages.length === 0)
continue;

// فقط چت‌هایی که کاربر داخلشان پیام دارد
const userInChat =
messages.some(
msg => msg.userId == user.id
);

if(!userInChat)
continue;

const lastMessage =
messages[messages.length - 1];

const lastSeen =
localStorage.getItem(
`lastSeen_${chatId}_${user.id}`
);

// اگر آخرین پیام مال طرف مقابل باشد
// و هنوز دیده نشده باشد
if(

lastMessage.userId != user.id &&

String(lastMessage.id) !==
String(lastSeen)

){

hasUnread = true;

latestPropertyId =
chatId.replace(
"property_",
""
);

break;

}

}

// نمایش یا مخفی کردن
notification.style.display =
hasUnread
?
"block"
:
"none";

if(hasUnread){

notification.innerHTML =
"💬 یک پیام جدید داری";

}

notification.onclick = ()=>{

if(latestPropertyId){

location.href =
`chat.html?id=${latestPropertyId}`;

}

};

}