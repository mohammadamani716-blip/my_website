const params =
new URLSearchParams(location.search);

const propertyId =
params.get("id");


// کاربر فعلی
const currentUser =
JSON.parse(localStorage.getItem("user"));

if(!currentUser){

alert("ابتدا وارد شوید");

location.href = "auth.html";

throw new Error("User not logged in");

}


// گرفتن ملک
const properties =
JSON.parse(
localStorage.getItem("properties")
) || [];

const property =
properties.find(
p => String(p.id) === String(propertyId)
);

if(!property){

alert("ملک پیدا نشد");

location.href = "index.html";

throw new Error("Property not found");

}


// صاحب ملک
const ownerId =
property.userId;

console.log("property:", property);
console.log("ownerId:", ownerId);
console.log("currentUser:", currentUser.id);


// چت خصوصی
const chatId =
`property_${propertyId}`;

// المنت ها
const chatMessages =
document.getElementById("chatMessages");

const chatInput =
document.getElementById("chatInput");



// نمایش پیام ها
function loadMessages(){

const allChats =
JSON.parse(
localStorage.getItem("chats")
) || {};

const messages =
allChats[chatId] || [];



// seen
let changed = false;

messages.forEach(msg=>{

if(
msg.userId != currentUser.id &&
!msg.seen
){

msg.seen = true;

changed = true;

}

});


if(changed){

localStorage.setItem(
"chats",
JSON.stringify(allChats)
);

console.log(
localStorage.getItem("chats")
);

}



// ذخیره آخرین پیام دیده شده
const lastOtherMessage =
[...messages]
.reverse()
.find(msg => msg.userId != currentUser.id);

if(lastOtherMessage){

localStorage.setItem(

`lastSeen_${chatId}_${currentUser.id}`,

String(lastOtherMessage.id)

);

}


chatMessages.innerHTML = "";



messages.forEach(msg=>{

chatMessages.innerHTML += `

<div class="message ${
msg.userId == currentUser.id
?
"my-message"
:
"other-message"
}">

<b>

${msg.username}

</b>

<br>

${msg.text}

<div class="msg-footer">

<span class="msg-time">

${msg.time || ""}

</span>

<span class="msg-seen">

${
msg.userId == currentUser.id

?

msg.seen

?

"✅✅"

:

"✅"

:

""
}

</span>

</div>

</div>

`;

});



chatMessages.scrollTop =
chatMessages.scrollHeight;

}




// ارسال پیام
function sendMessage(){

console.log("sendMessage called");


const text =
chatInput.value.trim();

if(!text) return;



const allChats =
JSON.parse(
localStorage.getItem("chats")
) || {};



if(!allChats[chatId]){

allChats[chatId] = [];

}



const message = {

id: Date.now(),

userId: currentUser.id,

username:
`${currentUser.name || ""}
 ${currentUser.lastname || ""}`,

text:text,

time:new Date().toLocaleTimeString(
"fa-IR",
{
hour:"2-digit",
minute:"2-digit"
}
),

seen:false

};

console.log(message);


allChats[chatId].push(message);

console.log(allChats);



localStorage.setItem(
"chats",
JSON.stringify(allChats)
);



chatInput.value = "";

loadMessages();

}



// بار اول
loadMessages();



// ارسال با Enter
if(chatInput){

chatInput.addEventListener(
"keydown",
function(e){

if(e.key === "Enter"){

e.preventDefault();

sendMessage();

}

}
);

}



// بروزرسانی خودکار
window.addEventListener(
"storage",
loadMessages
);


console.log("chatInput =", chatInput);
console.log("chatId =", chatId);