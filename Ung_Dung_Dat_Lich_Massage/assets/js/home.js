const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const adminBtn = document.getElementById("adminBtn");
const userInfo = document.getElementById("userInfo");
const calendar = document.getElementById("calendar");

const isLogin = JSON.parse(localStorage.getItem("isLogin")) || false;
const adminOnline = JSON.parse(localStorage.getItem("currentUser")); // Lấy từ ngăn Admin
const userOnline = JSON.parse(localStorage.getItem("loggedUser")); // Lấy từ ngăn User thường

const checkAuth = () => {
  if (isLogin) {
    // TRƯỜNG HỢP: ĐÃ ĐĂNG NHẬP
    loginBtn.style.display = "none"; // Đã vào rồi thì ẩn nút Đăng nhập
    logoutBtn.style.display = "inline"; // Hiện nút Đăng xuất
    userInfo.style.display = "inline"; // Hiện tên người dùng
    if (adminOnline) {
      // Chỉ khi CÓ dữ liệu trong currentUser mới hiện Quản lý
      adminBtn.style.display = "inline";
      userInfo.textContent = `Xin chào Admin: ${adminOnline.fullname}`;
    } else if (userOnline) {
      // Nếu có dữ liệu trong loggedUser thì ẩn Quản lý
      adminBtn.style.display = "none";
      userInfo.textContent = `Xin chào: ${userOnline.fullname}`;
    }
  } else {
    // 3. Chưa đăng nhập: Hiện Đăng nhập, Ẩn tất cả phần còn lại
    loginBtn.style.display = "inline";
    logoutBtn.style.display = "none";
    adminBtn.style.display = "none";
    userInfo.style.display = "none";
  }
};
checkAuth();

calendar.addEventListener("click", (e) => {
  e.preventDefault();
  if (isLogin) {
    window.location.href =
      "/Ung_Dung_Dat_Lich_Massage/pages/booking/schedule.html";
  } else {
    Swal.fire({
      icon: "warning",
      title: "Bạn chưa đăng nhập!",
      text: "Vui lòng đăng nhập để sử dụng tính năng này.",
      timer: 2000,
      showConfirmButton: false,
    }).then(() => {
      window.location.href = "/Ung_Dung_Dat_Lich_Massage/pages/auth/login.html";
    });
  }
});

// 2. Xử lý Đăng nhập (Chuyển trang)
loginBtn.addEventListener("click", () => {
  window.location.href = "/Ung_Dung_Dat_Lich_Massage/pages/auth/login.html";
});
// 3. Xử lý Đăng xuất (Dùng removeItem để xóa dữ liệu nhạy cảm)
logoutBtn.addEventListener("click", () => {
  localStorage.setItem("isLogin", JSON.stringify(false));
  localStorage.removeItem("currentUser"); // Xóa Admin
  localStorage.removeItem("loggedUser"); // THÊM DÒNG NÀY: Xóa luôn User thường
  Swal.fire({
    title: "Bạn chắc chắn muốn đăng xuất?",
    showCancelButton: true,
    confirmButtonText: "OK",
    cancelButtonText: "Hủy",
  }).then(() => {
    Swal.fire({
      icon: "success",
      title: "Đã đăng xuất thành công!",
      timer: 1200,
      showConfirmButton: false,
    }).then(() => {
      window.location.reload();
    });
  });
});

// 4. Nút Quản lý (Chỉ dành cho Admin)
adminBtn.addEventListener("click", () => {
  window.location.href =
    "/Ung_Dung_Dat_Lich_Massage/pages/admin/dashboard.html";
});
