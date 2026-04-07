const userName = document.getElementById("userNameRegis");
const emailInput = document.getElementById("emailRegis");
const passInput = document.getElementById("passRegis");
const defineInput = document.getElementById("definePassRegis");
const submitBtn = document.getElementById("submitBtn");
const form = document.getElementById("formRegister");
let userData = JSON.parse(localStorage.getItem("userData")) || [];
let saveData = () => {
  localStorage.setItem("userData", JSON.stringify(userData));
};
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (validateData()) {
    let newData = {
      id: Date.now().toString(), // Tạo ID duy nhất bằng thời gian
      fullname: userName.value.trim(),
      email: emailInput.value.trim(),
      password: passInput.value.trim(), // Đề bài yêu cầu trường password
      role: "user", // Mặc định là user
      createdAt: new Date(),
    };

    userData.push(newData);
    saveData();
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Đăng ký thành công",
      showConfirmButton: false,
      timer: 1500,
    }).then(() => {
      window.location.href = "login.html";
    });
  }
});

const setError = (element, message) => {
  const inputControl = element.closest(".inputRegis");
  const errorMessage = inputControl.querySelector(".error-message");
  errorMessage.textContent = message;
  element.style.borderColor = "red";
  errorMessage.style.color = "red";
};

const setSuccess = (element, message) => {
  const inputControl = element.closest(".inputRegis");
  const errorMessage = inputControl.querySelector(".error-message");
  errorMessage.textContent = "";
  element.style.borderColor = "#ddd";
};

const validEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLocaleLowerCase());
};

const validateData = () => {
  const name = userName.value.trim();
  const email = emailInput.value.trim();
  const pass = passInput.value.trim();
  const define = defineInput.value.trim();
  let isValid = true;

  if (!name) {
    setError(userName, "Tên không được để trống");
    isValid = false;
  } else {
    setSuccess(userName);
  }

  if (!email) {
    setError(emailInput, "Email không được để trống");
    isValid = false;
  } else if (!validEmail(email)) {
    setError(emailInput, "Vui lòng nhập đúng định dạng");
    isValid = false;
  } else {
    setSuccess(emailInput);
  }

  if (!pass) {
    setError(passInput, "Mật khẩu không được để trống");
    isValid = false;
  } else if (pass.length < 8) {
    setError(passInput, "Mật khẩu phải tối thiểu 8 ký tự");
    isValid = false;
  } else {
    setSuccess(passInput);
  }

  if (!define) {
    setError(defineInput, "Mật khẩu không được để trống");
    isValid = false;
  } else if (define !== pass) {
    setError(defineInput, "Mật khẩu nhập lại không đúng");
    isValid = false;
  } else {
    setSuccess(defineInput);
  }

  return isValid;
};

const setUpToggle = (toggleId, passWordId) => {
  const toggleIcon = document.getElementById(toggleId);
  const passWordInput = document.getElementById(passWordId);
  toggleIcon.addEventListener("click", () => {
    const checkPass = passWordInput.type === "password";
    passWordInput.type = checkPass ? "text" : "password";
    if (checkPass) {
      toggleIcon.classList.replace("fa-eye-slash", "fa-eye");
    } else {
      toggleIcon.classList.replace("fa-eye", "fa-eye-slash");
    }
  });
};
setUpToggle("togglePassword", "passRegis");
setUpToggle("toggleConfirmPassword", "definePassRegis");
