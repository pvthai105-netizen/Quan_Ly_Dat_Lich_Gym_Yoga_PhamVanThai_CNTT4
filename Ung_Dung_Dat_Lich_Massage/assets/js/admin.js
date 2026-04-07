//quản lý lịch tập
const totalGym = document.getElementById("totalGym");
const totalYoga = document.getElementById("totalYoga");
const totalZumba = document.getElementById("totalZumba");
const tbody = document.getElementById("adminTableBody");
const columGym = document.getElementById("colum-gym");
const columYoga = document.getElementById("colum-yoga");
const columZumba = document.getElementById("colum-zumba");
const filterClass = document.getElementById("filterClass");
const filterEmail = document.getElementById("filterEmail");
const filterDate = document.getElementById("filterDate");
const addBtn = document.getElementById("addBtn");
const modalBooking = document.getElementById("modalBooking");
const btnSave = document.getElementById("btnSave");
const btnCancel = document.getElementById("btnCancel");
const classSelect = document.getElementById("classSelect");
const dateInput = document.getElementById("dateInput");
const timeSelect = document.getElementById("timeSelect");
const emailInput = document.getElementById("emailInput");
const nameInput = document.getElementById("nameInput");
const titleNob = document.getElementById("titleNob");

let userData = JSON.parse(localStorage.getItem("userData")) || [];
let members = JSON.parse(localStorage.getItem("members")) || [];
let editId = null;
let currentId = Number(localStorage.getItem("currentId")) || 1;

const setError = (input, message) => {
  const inputControl = input.closest(".form-group");
  const errorMessage = inputControl.querySelector(".error-message");
  inputControl.style.borderColor = "red";
  errorMessage.textContent = message;
  errorMessage.style.color = "red";
};

const setSuccess = (input) => {
  const inputControl = input.closest(".form-group");
  const errorMessage = inputControl.querySelector(".error-message");
  inputControl.style.borderColor = "#cbd5e0";
  errorMessage.textContent = "";
};

const saveData = () => {
  localStorage.setItem("members", JSON.stringify(members));
  localStorage.setItem("services", JSON.stringify(services));
};

const resetForm = () => {
  emailInput.value = "";
  nameInput.value = "";
  classSelect.value = "";
  dateInput.value = "";
  timeSelect.value = "";
  editId = null;
  emailInput.disabled = false;

  setSuccess(emailInput);
  setSuccess(nameInput);
  setSuccess(classSelect);
  setSuccess(dateInput);
  setSuccess(timeSelect);
};

const validateAdminData = () => {
  const emailValue = emailInput.value.trim();
  const nameValue = nameInput.value.trim();
  const classValue = classSelect.value;
  const dateValue = dateInput.value;
  const timeValue = timeSelect.value;

  let isValid = true;

  if (!nameValue) {
    setError(nameInput, "Họ tên không được để trống");
    isValid = false;
  } else {
    setSuccess(nameInput);
  }

  if (!classValue) {
    setError(classSelect, "Vui lòng chọn lớp");
    isValid = false;
  } else {
    setSuccess(classSelect);
  }

  if (!dateValue) {
    setError(dateInput, "Vui lòng chọn ngày");
    isValid = false;
  } else {
    setSuccess(dateInput);
  }

  if (!timeValue) {
    setError(timeSelect, "Vui lòng chọn khung giờ");
    isValid = false;
  } else {
    setSuccess(timeSelect);
  }

  if (!emailValue) {
    setError(emailInput, "Email không được để trống");
    isValid = false;
  } else {
    const userFound = userData.find((u) => u.email === emailValue);
    if (!userFound) {
      setError(emailInput, "Email này chưa đăng ký tài khoản!");
      isValid = false;
    } else {
      setSuccess(emailInput);
    }
  }

  return isValid;
};

const renderData = (data = members) => {
  tbody.innerHTML = data
    .map(
      (p) => `
    <tr>
        <td>${p.class}</td>
        <td>${p.date}</td>
        <td>${p.time}</td>
        <td>${p.name}</td>
        <td>${p.email}</td>
        <td>
            <button class="editBtn" value="${p.id}">Sửa</button>
            <button class="deleteBtn" value="${p.id}">Xóa</button>
        </td>
    </tr>
    `,
    )
    .join("");
};

btnSave.addEventListener("click", (e) => {
  e.preventDefault();
  if (!validateAdminData()) return;

  const emailValue = emailInput.value.trim();
  const userFound = userData.find((u) => u.email === emailValue);

  const memberData = {
    id: editId ? editId : currentId++,
    userId: userFound.id,
    name: nameInput.value.trim() || userFound.fullname,
    email: emailValue,
    class: classSelect.value,
    date: dateInput.value,
    time: timeSelect.value,
  };

  if (editId) {
    members = members.map((m) => (m.id === editId ? memberData : m));
  } else {
    members.push(memberData);
    localStorage.setItem("currentId", currentId);
  }

  saveData();
  renderData();
  updateTotal();
  modalBooking.style.display = "none";
  resetForm();
  Swal.fire("Thành công!", "Dữ liệu đã được cập nhật", "success");
});

// --- XỬ LÝ SỬA VÀ XÓA TRONG BẢNG ---
tbody.addEventListener("click", (e) => {
  const id = Number(e.target.value);
  if (!id) return;
  if (e.target.classList.contains("editBtn")) {
    const member = members.find((p) => p.id === id);
    if (!member) return;

    editId = id;
    emailInput.value = member.email;
    nameInput.value = member.name;
    classSelect.value = member.class;
    dateInput.value = member.date;
    timeSelect.value = member.time;

    emailInput.disabled = true;
    titleNob.textContent = "Cập nhật lịch tập";
    btnSave.textContent = "Cập nhật";
    modalBooking.style.display = "flex";
  }

  if (e.target.classList.contains("deleteBtn")) {
    Swal.fire({
      title: "Xác nhận xóa?",
      text: "Dữ liệu sẽ mất vĩnh viễn!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Xóa ngay!",
      cancelButtonText: "Hủy",
    }).then((result) => {
      if (result.isConfirmed) {
        members = members.filter((p) => p.id !== id);
        saveData();
        renderData();
        updateTotal();
        Swal.fire("Đã xóa!", "Lịch tập đã được loại bỏ.", "success");
      }
    });
  }
});

addBtn.addEventListener("click", () => {
  resetForm();
  titleNob.textContent = "Thêm lịch mới";
  btnSave.textContent = "Lưu";
  modalBooking.style.display = "flex";
});
btnCancel.addEventListener("click", () => {
  modalBooking.style.display = "none";
  resetForm();
});

const updateTotal = () => {
  const countGym = members.filter(
    (p) => p.class.toLowerCase() === "gym",
  ).length;
  const countYoga = members.filter(
    (p) => p.class.toLowerCase() === "yoga",
  ).length;
  const countZumba = members.filter(
    (p) => p.class.toLowerCase() === "zumba",
  ).length;

  const ratio = 20;
  totalGym.textContent = countGym;
  totalYoga.textContent = countYoga;
  totalZumba.textContent = countZumba;

  columGym.style.height = `${countGym * ratio}px`;
  columYoga.style.height = `${countYoga * ratio}px`;
  columZumba.style.height = `${countZumba * ratio}px`;
};

const searchValue = () => {
  const keyClass = filterClass.value.toLowerCase();
  const keyEmail = filterEmail.value.toLowerCase();
  const keyDate = filterDate.value;

  const filterElement = members.filter((p) => {
    const filterClassElement =
      keyClass === "all" || p.class.toLowerCase().includes(keyClass);
    const filterEmailElement = p.email.toLowerCase().includes(keyEmail);
    const filterDateElement = p.date.toLowerCase().includes(keyDate);
    return filterClassElement && filterDateElement && filterEmailElement;
  });
  renderData(filterElement);
};
searchValue(); //reload vẫn hiện
filterClass.addEventListener("change", searchValue);
filterEmail.addEventListener("input", searchValue);
filterDate.addEventListener("input", searchValue);

//hiển thị dữ liệu ngay khi load trang
renderData();
updateTotal();

//service quản lý dịch vụ
const serviceTableBody = document.getElementById("serviceTableBody");
const modalService = document.getElementById("modalService");
const serviceForm = document.getElementById("serviceForm");
const svcName = document.getElementById("svcName");
const svcDesc = document.getElementById("svcDesc");
const svcImage = document.getElementById("svcImage");
const addModalBtn = document.getElementById("addModalBtn");
const closeModalService = document.getElementById("closeModalService");
const serviceModalTitle = document.getElementById("serviceModalTitle");

// Lấy dữ liệu từ LocalStorage, nếu chưa có thì tạo sẵn 3 dịch vụ mặc định
let defaultServices = [
  {
    id: 1,
    name: "Gym",
    desc: "Tập luyện hình thể với thiết bị hiện đại",
    image: "../../gym.svg",
  },
  {
    id: 2,
    name: "Yoga",
    desc: "Cân bằng thân tâm hợp nhất",
    image: "../../yoga.svg",
  },
  {
    id: 3,
    name: "Zumba",
    desc: "Nhảy dance sôi động đốt cháy calo",
    image: "../../zumba.svg",
  },
];

let editServiceId = null;

// 1. Lấy dữ liệu từ Local
const savedData = JSON.parse(localStorage.getItem("services"));

// 2. Kiểm tra: Nếu KHÔNG có dữ liệu HOẶC mảng đó bị RỖNG
let services = savedData && savedData.length > 0 ? savedData : defaultServices;

// 3. Cập nhật ngược lại Local để đảm bảo luôn có dữ liệu mẫu nếu máy trống
if (!savedData || savedData.length === 0) {
  localStorage.setItem("services", JSON.stringify(services));
}
// Lưu lại ngay lần đầu nếu LocalStorage chưa có gì
if (!localStorage.getItem("services")) {
  localStorage.setItem("services", JSON.stringify(services));
}
// 2. Hàm Reset & Đóng/Mở Modal (Gom nhóm logic)
const toggleServiceModal = (isOpen = false, title = "Thêm dịch vụ mới") => {
  modalService.style.display = isOpen ? "flex" : "none";
  serviceModalTitle.textContent = title;
  if (!isOpen) {
    serviceForm.reset();
    editServiceId = null; // Reset luôn ID khi đóng
  }
};

// 3. Hàm vẽ bảng (Render)
const renderServices = () => {
  if (!serviceTableBody) return;
  serviceTableBody.innerHTML = services
    .map(
      (s) => `
        <tr>
            <td style="font-weight:600">${s.name}</td>
            <td>${s.desc}</td>
            <td><img src="${s.image}" class="img-svc-table"></td>
            <td>
                <button class="editSvcBtn" value="${s.id}">Sửa</button>
                <button class="deleteSvcBtn" value="${s.id}">Xóa</button>
            </td>
        </tr>`,
    )
    .join("");
};

// 4. Logic Lưu (Dùng findIndex để tìm theo ID)
serviceForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const serviceData = {
    id: editServiceId ? editServiceId : Date.now(), // Tạo ID bằng thời gian nếu là thêm mới
    name: svcName.value.trim(),
    desc: svcDesc.value.trim(),
    image: svcImage.value.trim() || "https://via.placeholder.com/150",
  };

  if (!serviceData.name || !serviceData.desc)
    return Swal.fire("Lỗi", "Vui lòng điền đủ thông tin", "error");

  if (editServiceId) {
    // Sửa theo ID
    services = services.map((s) => (s.id === editServiceId ? serviceData : s));
  } else {
    // Thêm mới
    services.push(serviceData);
  }

  localStorage.setItem("services", JSON.stringify(services));
  renderServices();
  toggleServiceModal(false);
  Swal.fire("Thành công", "Đã cập nhật dịch vụ!", "success");
});

// 5. Logic Sửa & Xóa (Tìm theo ID)
serviceTableBody.addEventListener("click", (e) => {
  const id = Number(e.target.value);
  if (!id) return;

  if (e.target.classList.contains("editSvcBtn")) {
    const s = services.find((item) => item.id === id);
    if (!s) return;

    editServiceId = id;
    svcName.value = s.name;
    svcDesc.value = s.desc;
    svcImage.value = s.image;
    toggleServiceModal(true, "Cập nhật dịch vụ");
  }

  if (e.target.classList.contains("deleteSvcBtn")) {
    Swal.fire({
      title: "Xóa dịch vụ?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Xóa",
    }).then((res) => {
      if (res.isConfirmed) {
        services = services.filter((s) => s.id !== id);
        localStorage.setItem("services", JSON.stringify(services));
        renderServices();
      }
    });
  }
});

addModalBtn.addEventListener("click", () => toggleServiceModal(true));
closeModalService.addEventListener("click", () => toggleServiceModal(false));
renderServices();

// chuyển đổi task
const menuBooking = document.getElementById("menuBooking");
const menuServices = document.getElementById("menuServices");
const menuHome = document.getElementById("home");
const menuLogout = document.getElementById("logout");
const sectionServices = document.getElementById("section-services");
const sectionBooking = document.getElementById("section-booking");

// 1. Chuyển sang Quản lý lịch
menuBooking.addEventListener("click", () => {
  sectionBooking.style.display = "block";
  sectionServices.style.display = "none";

  // Cập nhật trạng thái Active trên Sidebar
  menuBooking.classList.add("active");
  menuServices.classList.remove("active");
});

// 2. Chuyển sang Quản lý dịch vụ
menuServices.addEventListener("click", () => {
  sectionBooking.style.display = "none";
  sectionServices.style.display = "block";
  renderServices();
  menuServices.classList.add("active");
  menuBooking.classList.remove("active");
});
// 3. Về Trang chủ (Redirect)
menuHome.addEventListener("click", () => {
  window.location.href = "/Ung_Dung_Dat_Lich_Massage/index.html";
});

menuLogout.addEventListener("click", () => {
  Swal.fire({
    title: "Xác nhận đăng xuất?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Đăng xuất",
    cancelButtonText: "Hủy",
  }).then((result) => {
    if (result.isConfirmed) {
      window.location.href = "/Ung_Dung_Dat_Lich_Massage/pages/auth/login.html";
    }
  });
});
