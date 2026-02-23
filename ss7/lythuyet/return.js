/* 
RETURN : giá trị trả về từ hàm sau khi kêt thúc hàm
    + chỉ dùng với hàm
    + k viết câu lệnh sau return



*/
function tinhTong(a, b) {
    let tong = a + b;
    return tong;
    console.log("Kết thúc hàm");
}

function checkMail(){
    let email = prompt("Mời bạn nhập email");
    if(email.includes("@")){
        return true;
    } else {
        return false;
    }
}
if(checkMail()){
    console.log("Email hợp lệ");
} else {
    console.log("Email không hợp lệ");
}