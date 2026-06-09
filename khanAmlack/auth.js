let API_URL = "http://127.0.0.1:8000";

let isLogin = true;

function toggleForm() {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const title = document.getElementById("form-title");
  const toggleLabel = document.getElementById("toggle-label");
  const toggleBtn = document.querySelector(".toggle-btn");

  isLogin = !isLogin;

  if (isLogin) {
    // نمایش فرم ورود
    loginForm.style.display = "block";
    registerForm.style.display = "none";
    title.innerText = "ورود";
    toggleLabel.innerText = "حساب ندارید؟";
    toggleBtn.innerText = "ثبت نام";
  } else {
    // نمایش فرم ثبت نام
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    title.innerText = "ثبت نام";
    toggleLabel.innerText = "حساب دارید؟";
    toggleBtn.innerText = "ورود";
  }
}

async function register() {

const firstName =
document.getElementById("firstName")
.value.trim();

const lastName =
document.getElementById("lastName")
.value.trim();

const username =
document.getElementById("registerUsername")
.value.trim();

const phone =
document.getElementById("phone")
.value.trim();

const email =
document.getElementById("email")
.value.trim();

const city =
document.getElementById("city")
.value.trim();

const password =
document.getElementById("registerPassword")
.value.trim();



// عکس
const file =
document.getElementById("profileImage")
.files[0];



if (
!username ||
!password ||
!email ||
!firstName ||
!lastName
){

alert("همه فیلدها را پر کنید");

return;

}



// اگر عکس نبود
if(!file){

alert("عکس پروفایل انتخاب کن");

return;

}



const reader =
new FileReader();



// خواندن عکس
reader.onload = async ()=>{

const profileImage =
reader.result;



try{

const response = await fetch(

`${API_URL}/users/`,

{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

id:Math.floor(
Math.random() * 10000
),

name:firstName,

lastname:lastName,

password:password,

username:username,

email:email,

city:city,

phone:phone,

profileImage:profileImage

})

}

);



const data =
await response.json();



if(response.ok){

alert(
`${firstName} عزیز خوش آمدی 🌹`
);



// ذخیره کاربر
localStorage.setItem(

"user",

JSON.stringify({

...data,

profileImage:profileImage

})

);



location.href =
"index.html";

}
else{

alert(
data.detail ||
"خطا در ثبت نام"
);

}

}
catch(error){

console.log(error);

alert("خطا در سرور");

}

};



// خواندن فایل
reader.readAsDataURL(file);

}

async function login() {
  // گرفتن مقادیر از فرم ورود
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!username || !password) {
    alert("لطفاً نام کاربری و رمز عبور را وارد کنید");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    });

    const data = await response.json();

    

    if (response.ok) {

      console.log('===>',data);
      
      // ذخیره توکن واقعی دریافتی از بک‌اند
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));

      localStorage.setItem("username", username);
      alert(
        `خوش آمدی ${data.user.name} 🌹`
      );

      window.location.href = "index.html";
    } else {
      alert(data.detail || "نام کاربری یا رمز عبور اشتباه است");
    }
  } catch (error) {
    console.error("Login Error:", error);
    alert("سرور قطع است،لطفا کمی بعد امتحان کنید.")  
  }
}

