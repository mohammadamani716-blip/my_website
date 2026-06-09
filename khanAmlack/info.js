const params =
new URLSearchParams(location.search);

const id =
Number(params.get("id"));



const properties =

JSON.parse(
localStorage.getItem("properties")
) || [];



const property =

properties.find(
p => p.id === id
);



const info =
document.getElementById("info");



// اگر ملک پیدا نشد
if(!property){

info.innerHTML = `

<div class="empty-box">

❌ آگهی پیدا نشد

</div>

`;

}





// نمایش اطلاعات
else{

info.innerHTML = `

<div class="property-card-full">



<!-- گالری -->

<div class="gallery">

${
(property.images || [property.image])

.map(img => `

<img
src="${img}"
class="gallery-img">

`)

.join("")
}

</div>



<!-- اطلاعات -->

<h2>

${property.title}

</h2>



<p>

🏙️
${property.city}
-
${property.type}

</p>



<p>

📍
${property.location || "ثبت نشده"}

</p>



<p>

📐
${property.area} متر |
🛏️
${property.rooms} اتاق

</p>



<p class="desc">

${property.desc || ""}

</p>



<p>

✨ امکانات:

${
property.facilities?.length

?

property.facilities.join("، ")

:

"ثبت نشده"

}

</p>



<h3 class="price">

${Number(property.price)
.toLocaleString()}

تومان

</h3>





<!-- دکمه‌ها -->

<div class="action-buttons">



<button
onclick="sendRequest()"
class="contact-btn">

📞 درخواست تماس

</button>



<a
href="chat.html?id=${property.id}"
class="chat-btn">

💬 اتاق چت

</a>



${
property.locationLink

?

`

<a
href="${property.locationLink}"
target="_blank"
class="map-btn">

📍 نقشه

</a>

`

:

""

}



</div>



</div>

`;

}





// درخواست تماس
function sendRequest(){



const currentUser =

JSON.parse(
localStorage.getItem("user")
);



// اگر لاگین نکرده
if(!currentUser){

alert("ابتدا وارد شوید");

location.href = "auth.html";

return;

}



// اگر صاحب آگهی بود
if(currentUser.id == property.userId){

alert("این آگهی برای خود شماست 😄");

return;

}



const requests =

JSON.parse(
localStorage.getItem("requests")
) || [];



// جلوگیری از درخواست تکراری
const alreadySent =

requests.find(r =>

r.propertyId == property.id &&

r.senderId == currentUser.id

);



if(alreadySent){

alert("قبلاً درخواست ارسال کرده‌ای");

return;

}



// ساخت درخواست
const request = {

id: Date.now(),

propertyId: property.id,

propertyTitle: property.title,

ownerId: property.userId,

senderId: currentUser.id,

senderName:

`${currentUser.name || ""}
${currentUser.lastname || ""}`,

senderPhone:
currentUser.phone || "---",

time:
new Date().toLocaleString("fa-IR")

};



// ذخیره
requests.push(request);



localStorage.setItem(

"requests",

JSON.stringify(requests)

);



alert("درخواست تماس ارسال شد ✅");

}