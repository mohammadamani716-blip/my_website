const user =
JSON.parse(localStorage.getItem("user"));



// اگر login نکرده
if(!user){

location.href = "auth.html";

}



// گرفتن المنت‌ها
const fullName =
document.getElementById("fullName");

const username =
document.getElementById("username");

const city =
document.getElementById("city");

const email =
document.getElementById("email");

const phone =
document.getElementById("phone");

const profileImage =
document.getElementById("profileImage");

const profileInput =
document.getElementById("profileInput");



// اطلاعات کاربر
if(fullName){

fullName.innerText =

(user.name || "") + " " +
(user.lastname || "");

}



if(username){

username.innerText =
"@" + (user.username || "");

}



if(city){

city.innerText =
user.city || "---";

}



if(email){

email.innerText =
user.email || "---";

}



if(phone){

phone.innerText =
user.phone || "---";

}



// عکس پروفایل
if(profileImage){

profileImage.src =

user.profileImage ||

"https://cdn-icons-png.flaticon.com/512/149/149071.png";

}



// تغییر عکس
if(profileInput){

profileInput.onchange = ()=>{

const file =
profileInput.files[0];

if(!file) return;

const reader =
new FileReader();

reader.onload = ()=>{

profileImage.src =
reader.result;

user.profileImage =
reader.result;

localStorage.setItem(

"user",

JSON.stringify(user)

);

};

reader.readAsDataURL(file);

};

}





// گرفتن آگهی‌ها
const properties =

JSON.parse(
localStorage.getItem("properties")
) || [];



// فقط آگهی‌های خود کاربر
const myProperties =

properties.filter(p =>

p.userId == user.id

);



// نمایش آگهی‌ها
const container =
document.getElementById("myProperties");



if(container){

// اگر آگهی نداشت
if(myProperties.length === 0){

container.innerHTML = `

<p class="empty">

هنوز آگهی ثبت نکرده‌ای

</p>

`;

}



// نمایش آگهی‌ها
myProperties.forEach(p=>{

container.innerHTML += `

<div class="property-card">

<div class="property-image">

<img src="${p.images?.[0] || p.image}">

</div>

<div class="property-info">

<h3>

${p.title}

</h3>

<p>

${p.city}

</p>

<p>

${p.area} متر

</p>

<span class="price">

${Number(p.price)
.toLocaleString()}
تومان

</span>

<div class="actions">

<a
href="edit-property.html?id=${p.id}"
class="edit-btn">

ویرایش

</a>

<button
onclick="deleteProperty(${p.id})"
class="delete-btn">

حذف

</button>

</div>

</div>

</div>

`;

});

}





// حذف آگهی
function deleteProperty(id){

let properties =

JSON.parse(
localStorage.getItem("properties")
) || [];



properties =

properties.filter(p =>

p.id !== id

);



localStorage.setItem(

"properties",

JSON.stringify(properties)

);



location.reload();

}





// logout
function logout(){

localStorage.removeItem("user");

localStorage.removeItem("token");

alert("خارج شدید.")

location.href = "index.html";

}





// درخواست‌های تماس
const requests =

JSON.parse(
localStorage.getItem("requests")
) || [];



const myRequests =

requests.filter(r =>

r.ownerId == user.id

);



const requestsContainer =

document.getElementById(
"requestsContainer"
);



if(requestsContainer){

// اگر درخواست نبود
if(myRequests.length === 0){

requestsContainer.innerHTML = `

<div class="empty-box">

هنوز درخواستی ندارید

</div>

`;

}



// نمایش درخواست‌ها
myRequests.forEach(r => {

requestsContainer.innerHTML += `

<div class="request-card">

<h3>

🏠 ${r.propertyTitle}

</h3>

<p>

👤 ${r.senderName}

</p>

<p>

📞 ${r.senderPhone}

</p>

<p>

🕒 ${r.time}

</p>

</div>

`;

});

}





// علاقه‌مندی‌ها
const favoritesContainer =

document.getElementById(
"favoritesContainer"
);



const favorites =

JSON.parse(
localStorage.getItem("favorites")
) || [];



const favoriteProperties =

properties.filter(p =>

favorites.includes(p.id)

);



if(favoritesContainer){

// اگر چیزی نبود
if(favoriteProperties.length === 0){

favoritesContainer.innerHTML = `

<div class="empty-favorites">

<h3>

❤️ هنوز چیزی ذخیره نکردی

</h3>

<p>

ملک‌های مورد علاقه‌ات
اینجا نمایش داده میشن 😄

</p>

</div>

`;

}



// نمایش علاقه‌مندی‌ها
favoriteProperties.forEach(p => {

favoritesContainer.innerHTML += `

<div class="property-card">

<div class="property-image">

<img src="${p.images?.[0] || p.image}">

</div>

<div class="property-info">

<h3>

${p.title}

</h3>

<p>

${p.city}

</p>

<span class="price">

${Number(p.price)
.toLocaleString()}
تومان

</span>

</div>

</div>

`;

});

}

function loadMyChats(){

const currentUser =
JSON.parse(localStorage.getItem("user"));

const chats =
JSON.parse(localStorage.getItem("chats")) || {};

const properties =
JSON.parse(localStorage.getItem("properties")) || [];

const myChats =
document.getElementById("myChats");

if(!myChats || !currentUser)
return;

myChats.innerHTML = "";

for(let chatId in chats){

const messages = chats[chatId];

if(!messages.length)
continue;

const userInChat =
messages.some(
msg => msg.userId == currentUser.id
);

if(!userInChat)
continue;

const propertyId =
chatId.replace(
"property_",
""
);

const property =
properties.find(
p => String(p.id) === String(propertyId)
);

if(!property)
continue;

const lastMessage =
messages[messages.length - 1];

myChats.innerHTML += `

<div class="chat-card">

<h3>
🏠 ${property.title}
</h3>

<p>
آخرین پیام:
${lastMessage.text}
</p>

<button
onclick="openChat('${propertyId}')">

ورود به گفتگو

</button>

</div>

`;

}

if(myChats.innerHTML === ""){

myChats.innerHTML = `

<div class="empty-box">

هنوز هیچ گفتگویی نداری

</div>

`;

}

}

function openChat(propertyId){

location.href =
`chat.html?id=${propertyId}`;

}

loadMyChats();