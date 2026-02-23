/* 
Tạo 2 mảng 
 1. chứa tên cầu thủ
 2. chứa tổng số bàn thắng của từng cầu thủ tương ứng

*/

let players = [];
let goals = [];
let choose;

do {
    choose = +prompt(`
        MENU QUẢN LÝ ĐỘI HÌNH BÓNG ĐÁ
        1. Mời bạn nhập tên cầu thủ
        2.  Xem danh sách đội hình
        3. xem thành tính toàn đội
        4. Tìm vua phá lưới
        5. Thoát
        `);

    switch (choose) {
        case 5:
            console.log("Bạn đã thoát chương trình");
            alert("Bạn đã thoát chương trình");
            break;
        case 1:
            let name = prompt("Mời bạn nhập tên cầu thủ");
            let goal = +prompt("Mời bạn nhập số bàn thắng của cầu thủ");
            addPlayer(name, goal);
            break;
        case 2:
            console.log("Xem danh sách đội hình");
            displayPlayers();
            break;
        case 3:
            console.log(` Tổng số bàn thắng của đội là: ${sumTotalGoals()} bàn`);
            break;
        case 4:
            for (let i = 0; i < goals.length; i++) {
                if (goals[i] === findTopScorer(goals)) {
                    console.log(`Vua phá lưới là: ${players[i]} với ${goals[i]} bàn thắng`);
                    alert("Đã tìm được vua phá lưới, mời bạn xem console");
                }
            }
            break;
        default:
            console.log("Lựa chọn không hợp lệ, mời bạn chọn lại");

    }
} while (choose !== 5);

// 1. hàm thêm cầu thủ
function addPlayer(name, goal) {
    players.push(name);
    goals.push(goal);
    console.log(`Đã thêm cầu thủ ${name} thành công`);
    alert(`Đã thêm cầu thủ ${name} thành công`);

}

//  2. hàm hiển thị đội hình
function displayPlayers() {
    for (let i = 0; i < players.length; i++) {
        console.log(`${i + 1}  ${players[i]} - Bàn: ${goals[i]}`);
    }
    alert("Đã hiển thị danh sách đội hình trong console");
}

// 3. Xem thành tích toàn đội
function sumTotalGoals() {
    let sum = 0;
    for (let i = 0; i < goals.length; i++) {
        sum += goals[i];
    }
    alert("Đã tính tổng số bàn thắng của đội, mời bạn xem console");
    return sum;
}

// 4. Tìm vua phá lưới
function findTopScorer(goalsArray) {
    let maxGoals = goalsArray[0];
    for (let i = 1; i < goalsArray.length; i++) {
        if (goalsArray[i] > maxGoals) {
            maxGoals = goalsArray[i];
        }
    }
    return maxGoals;
}