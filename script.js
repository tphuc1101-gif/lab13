function handleSumit() {
  // lấy giá trị cỉa input email và chuyển sang in thường
  const emailValue = document.getElementById("email").value.toLocaleLowerCase();

  // lất elenment của thẻ p hiện thị lỗi
  const errorEmail = document.getElementById("error-email");
  // điều kiện để là một email
  const regex =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  // dùng để kiểm trả với email vừa nhập
  const checkEmail = emailValue.match(regex);

  // lấy phần chứa thông tin user
  const sectionContent = document.querySelector(
    "#personal-info .position-relative"
  );
  console.log("check section", sectionContent);

  //lấy element để kiểm soát submit
  const submitControl = document.querySelector(".submit-email");
  if (checkEmail) {
    sectionContent.style.display = "block";
    submitControl.style.display = "none";
    errorEmail.innerHTML = "";
  } else {
    errorEmail.innerHTML = "Vui lòng nhập đúng định dạng email ";
  }
}

// view-move less move
function handleOnMouseOver(element) {
  // Tìm nút chuyển đổi bên trong .parent
  const viewToggleBtn = element.querySelector(".view-more");
  if (viewToggleBtn) {
    // Luôn hiển thị nút khi hover
    viewToggleBtn.style.display = "inline-block";
  }
}

function handleOnMouseOut(element) {
  const viewToggleBtn = element.querySelector(".view-more");
  // Chỉ ẩn nút nếu nội dung đang ẩn (nút đang hiển thị "View more")
  if (viewToggleBtn && viewToggleBtn.innerHTML.toLowerCase() === "view more") {
    viewToggleBtn.style.display = "none";
  }
}

function handleViewToggle(element) {
  // tử cha bao bọc (.parent)
  const parentElement = element.closest(".parent");
  const viewToggleBtn = element; // Nút bấm chính là 'element'
  const sectionContent = parentElement.querySelector(".skill");

  if (viewToggleBtn.innerHTML.toLowerCase() === "view more") {
    // --- CHUYỂN TỪ ẨN SANG HIỆN (View more -> View less) ---

    // Hiển thị nội dung
    if (sectionContent) {
      sectionContent.style.display = "block";
    }

    viewToggleBtn.innerHTML = "View less";
  } else {
    // --- CHUYỂN TỪ HIỆN SANG ẨN (View less -> View more) ---

    // Ẩn nội dung
    if (sectionContent) {
      sectionContent.style.display = "none";
    }

    viewToggleBtn.innerHTML = "View more";
    viewToggleBtn.style.display = "none";
  }
}
