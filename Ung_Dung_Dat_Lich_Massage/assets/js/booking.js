const addBtn = document.querySelector(".btn-add");
const modalBooking = document.getElementById("modalBooking");
const form = document.getElementById("bookingForm");
const classSelect = document.getElementById("classSelect");
const dateInput = document.getElementById("dateInput");
const timeSelect = document.getElementById("timeSelect");
const btnCancel = document.getElementById("btnCancel");
const btnSave = document.getElementById("btnSave");
const bookingBody = document.getElementById("bookingBody");
const title = document.getElementById("titleNob");
const home = document.getElementById("home");

let members = JSON.parse(localStorage.getItem("members")) || [];
let currentId = Number(localStorage.getItem("currentId")) || 1;
let editId = null;

const setError = (input, message) => {
  const inputControl = input.closest(".form-group");
  const errorMessage = inputControl.querySelector(".error-message");
  errorMessage.textContent = message;
  inputControl.style.borderColor = "red";
  errorMessage.style.color = "red";
};

const setSuccess = (input) => {
  const inputControl = input.closest(".form-group");
  const errorMessage = inputControl.querySelector(".error-message");
  errorMessage.textContent = "";
  inputControl.style.borderColor = "#cbd5e0";
};

const saveData = () => {
  localStorage.setItem("members", JSON.stringify(members));
  localStorage.setItem("currentId", currentId);
};

const resetData = () => {
  classSelect.value = "Chọn lớp học";
  dateInput.value = "";
  timeSelect.value = "Chọn khung giờ";
  btnSave.textContent = "Lưu";
  title.textContent = "Đặt lịch mới";
  setSuccess(classSelect);
  setSuccess(dateInput);
  setSuccess(timeSelect);
};

const loadFormLocal = () => {
  // 1. Lấy dữ liệu từ ngăn kéo Admin và User
  const adminOnline = JSON.parse(localStorage.getItem("currentUser"));
  const userOnline = JSON.parse(localStorage.getItem("loggedUser"));

  // 2. Ai đang online thì trả về thông tin của người đó
  if (adminOnline) {
    return adminOnline;
  } else if (userOnline) {
    return userOnline;
  }
  // Trả về null nếu không có ai đăng nhập (phòng hờ lỗi)
  return null;
};

const validateData = () => {
  const classBooking = classSelect.value;
  const dateBooking = dateInput.value;
  const timeBooking = timeSelect.value;
  let isValid = true;

  if (!classBooking) {
    setError(classSelect, "Hãy nhập lớp muốn học");
    isValid = false;
  } else {
    setSuccess(classSelect);
  }

  if (!dateBooking) {
    setError(dateInput, "Hãy chọn ngày tập");
    isValid = false;
  } else {
    // 1. Chuyển chuỗi "YYYY-MM-DD" thành đối tượng Date
    const selectedDate = new Date(dateBooking);
    selectedDate.setHours(0, 0, 0, 0); // Đưa về mốc 0h sáng của ngày đó

    // 2. Lấy mốc 0h sáng của ngày hôm nay
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 3. So sánh
    if (selectedDate < today) {
      setError(dateInput, "Ngày tập không được chọn ngày quá khứ");
      isValid = false;
    } else {
      setSuccess(dateInput);
    }
  }

  if (!timeBooking) {
    setError(timeSelect, "Hãy nhập lớp muốn học");
    isValid = false;
  } else {
    setSuccess(timeSelect);
  }
  if (isValid) {
    const isDuplicate = members.find(
      (m) =>
        m.class === classBooking &&
        m.date === dateBooking &&
        m.time === timeBooking &&
        m.id !== editId,
    );
    if (isDuplicate) {
      setError(timeSelect, "Bạn đã đặt lịch này rồi vui lòng đặt lịch khác");
      isValid = false;
    } else {
      setSuccess(timeSelect);
    }
  }
  return isValid;
};

addBtn.addEventListener("click", () => {
  modalBooking.style.display = "flex";
});

const renderData = () => {
  const user = loadFormLocal();
  if (!user) return;
  const myBooking = members.filter(
    (p) => p.userId === user.id || p.email === user.email,
  );

  bookingBody.innerHTML = myBooking
    .map(
      (p) => `
    <tr>
        <td>${p.class}</td>
        <td>${p.date}</td>
        <td>${p.time}</td>
        <td>${p.name}</td>
        <td>${p.email}</td>
        <td>
            <button class="btnEdit" value="${p.id}">Sửa</button>
            <button class="btnDelete" value="${p.id}">Xóa</button>
        </td>
    </tr> 
    `,
    )
    .join("");
};

renderData();
btnSave.addEventListener("click", (e) => {
  e.preventDefault();
  const classBooking = classSelect.value;
  const dateBooking = dateInput.value;
  const timeBooking = timeSelect.value;
  if (!validateData()) return;
  // Lấy dữ liệu người dùng hiện tại
  const user = loadFormLocal();
  if (!user) {
    swal.fire("Không tìm thấy thông tin người dùng!");
    return;
  }

  const memberData = {
    id: editId ? editId : currentId++,
    userId: user.id, //bổ sung
    name: user.fullname,
    class: classBooking,
    date: dateBooking,
    time: timeBooking,
    email: user.email,
  };
  if (editId) {
    members = members.map((p) => (p.id === editId ? memberData : p));
    editId = null; // Reset lại ID sau khi sửa
  } else {
    members.push(memberData);
  }

  saveData();
  renderData();
  resetData();
  modalBooking.style.display = "none"; // Đóng modal sau khi xong

  Swal.fire({
    icon: "success",
    title: "Thành công!",
    timer: 1500,
    showConfirmButton: false,
  });
});

bookingBody.addEventListener("click", (e) => {
  const id = Number(e.target.value);
  if (e.target.classList.contains("btnEdit")) {
    const member = members.find((p) => p.id === id);
    if (!member) return;
    editId = id;
    classSelect.value = member.class;
    dateInput.value = member.date;
    timeSelect.value = member.time;
    modalBooking.style.display = "flex";
    btnSave.textContent = "Cập nhật";
    title.textContent = "Cập nhật lịch tập";
  }
  if (e.target.classList.contains("btnDelete")) {
    Swal.fire({
      title: "Bạn chắc chắn muốn xóa?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Xóa luôn!",
      cancelButtonText: "Hủy",
    }).then((result) => {
      if (result.isConfirmed) {
        members = members.filter((p) => p.id !== id);
        saveData();
        renderData();
      }
    });
  }
});
btnCancel.addEventListener("click", () => {
  modalBooking.style.display = "none";
  resetData();
});
home.addEventListener("click", () => {
  window.location.href = "/Ung_Dung_Dat_Lich_Massage/index.html";
});
