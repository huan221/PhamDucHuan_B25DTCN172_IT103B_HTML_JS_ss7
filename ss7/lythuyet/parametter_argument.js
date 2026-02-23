/* 
Tham số : PARAM : giá trị đc khai báo trực tiếp trong hàm
Đối số : ARGUMENT : giá trị đc truyền vào khi gọi hàm
==> Giúp hàm có khả năng tái sử dụng nhiều lần với các giá trị khác nhau



*/

// cho mảng số nguyên bất kì tính tổng các số nguyên trong mảng đó
let numbers1 = [1,3,5,7,6];
let numbers2 = [2,4,6,8,10];
function total(param) {
    console.log("param =", param);
    let sum = 0;
    for (let i = 0; i < param.length; i++) {
        sum += param[index];
    }
    console.log(`Tổng các số trong mảng ${param} = ${sum}`);
}
total(numbers1); 