const form = document.getElementById("formLogin");
const emailInput = document.getElementById("emailLogin");
const passInput = document.getElementById("passLogin");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (validate()) {
    const isLogin = true;
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Đăng nhập thành công",
      showConfirmButton: false,
      timer: 1500,
    }).then(() => {
      localStorage.setItem("isLogin", JSON.stringify(isLogin));
      window.location.href = "/Ung_Dung_Dat_Lich_Massage/index.html";
    });
  }
});

const setError = (element, message) => {
  const inputControl = element.closest(".inputLogin");
  const errorMessage = inputControl.querySelector(".error-message-login");
  errorMessage.textContent = message;
  element.style.borderColor = "red";
  errorMessage.style.color = "red";
};

const setSuccess = (element) => {
  const inputControl = element.closest(".inputLogin");
  const errorMessage = inputControl.querySelector(".error-message-login");
  errorMessage.textContent = "";
  element.style.borderColor = "#ddd";
};

const validEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLocaleLowerCase());
};

const loadFromLocal = () => {
  const data = localStorage.getItem("userData");
  return data ? JSON.parse(data) : [];
};

const validate = () => {
  const email = emailInput.value.trim();
  const pass = passInput.value.trim();

  const users = loadFromLocal(); //tạo ra một biến chứa mảng để thức hiện các thao tác

  let isValid = true;
  const adminAccount = {
    id: "admin-001",
    fullname: "Quản trị viên",
    email: "admin@gmail.com",
    password: "admin12345",
    role: "admin",
    createdAt: new Date(),
  };
  // 1. Tìm user trong mảng
  let userFound = null;
  if(email === adminAccount.email){
    userFound  = adminAccount;
  }else {
    userFound = users.find((p)=>p.email === email);
  }


  if (!email) {
    setError(emailInput, "Email không được để trống");
    isValid = false;
  } else if (!validEmail(email)) {
    setError(emailInput, "Email nhập sai định dạng");
    isValid = false;
  } else if (!userFound) {
    // Nếu không tìm thấy email trong mảng
    setError(emailInput, "Email này chưa được đăng ký");
    isValid = false;
  } else {
    setSuccess(emailInput);
  }

  if (!pass) {
    setError(passInput, "Mật khẩu không được để trống");
    isValid = false;
  } else if (pass.length < 8) {
    setError(passInput, "Mật khẩu tối thiểu 8 kí tự");
    isValid = false;
  } else if (userFound && pass !== userFound.password) {
    //nếu có user mà pass không đúng
    // So sánh với pass của user tìm được
    setError(passInput, "Mật khẩu không chính xác");
    isValid = false;
  } else {
    setSuccess(passInput);
  }
  //nếu tất cả điều kiện đúng và tìm thấy user thì sẽ lưu vào local để thao tác ở submit
  if (isValid && userFound) {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("loggedUser");

    // Bắt đầu phân loại và cất vào ngăn kéo mới
    if (userFound.role === "admin") {
      localStorage.setItem("currentUser", JSON.stringify(userFound));
    } else {
      localStorage.setItem("loggedUser", JSON.stringify(userFound));
    }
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
setUpToggle("togglePasswordLogin", "passLogin");
