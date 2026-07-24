document.getElementById("signUpForm").addEventListener("submit", function (event) {
  var userId = document.getElementById("userId").value;
  var password = document.getElementById("password").value;

  var userIdPattern = /^[A-Za-z0-9]{4,15}$/;
  var passwordPattern = /^.{8,}$/;

  if (!userIdPattern.test(userId)) {
    alert("유효하지 않은 아이디입니다.");
    event.preventDefault();
    return;
  }

  if (!passwordPattern.test(password)) {
    alert("유효하지 않은 비밀번호입니다.");
    event.preventDefault();
    return;
  }
});
