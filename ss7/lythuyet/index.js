/* 
Hàm (funciton): là 1 khối chứa mã code thực hiện 1 chức năng cụ thể
VD: xây dựng ứng dụng quản lý sinh viên
- hàm thêm sinh viên
- hàm xóa sinh viên
- hàm sửa sinh viên
- hàm tìm kiếm sinh viên
- hàm phân trang sinh viên...

Lợi ích của việc dung hàm:
    +tổ chức code gọn gàng, dễ bảo trì

CÁCH KHAI BÁO VÀO SỬ DỤNG HÀM:
    1. function declaration
        function tên_hàm(thamSo1, thamSo2, ...) {
            // khối lệnh thực thi
        }
    2. function expression
        const | let | var tên_hàm = function(thamSo1, thamSo2, ...) {
            // khối lệnh thực thi
        }
    3. arrow function
    4. function IIFE (immediately invoked function expression)

MUỐN SỬ DỤNG HÀM THÌ GỌI TÊN HÀM!
 1. Tên_hàm()
 2. expresstion _tên _biến()
 3. arrow function _tên_biến()
*/

// 1. function declaration
function hienThiThongBao() {
    console.log("Hello các bạn");
}
hienThiThongBao();

// 2. function expression
const sum = function (a, b) {
    return a + b;
};
let result = sum(5, 10);
console.log("kq =", result);

let student = ["thuy", "anh", "tuan"];
const addStudent = function studentList () {
    for (let i = 0; i < student.length; i++) {
        document.write(`Sinh viên ${student[i]} <br>`);
    }
}
// 3. arrow function
const multiply = (a, b) => {
    return a * b;
};
let kq = multiply(4, 5);