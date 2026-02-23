let team = [];
function getPositionName(num) {
    if (num === 1) return "Thủ môn";
    if (num === 2) return "Hậu vệ";
    if (num === 3) return "Tiền vệ";
    if (num === 4) return "Tiền đạo";
    return "Không xác định";
}

function isDuplicateId(id) {
    for (let player of team) {
        if (player.id === id) return true;
    }
    return false;
}

let total = Number(prompt("Nhập số lượng cầu thủ: "));

for (let i = 0; i < total; i++) {
    alert("Nhập thông tin cầu thủ " + (i + 1));
    let id;
    do {
        id = prompt("Nhập mã cầu thủ:");
        if (isDuplicateId(id)) {
            alert("Mã đã tồn tại, nhập lại!");
        }
    } while (isDuplicateId(id));

    let pos;
    do {
        pos = Number(prompt("Chọn vị trí (1-Thủ môn, 2-Hậu vệ, 3-Tiền vệ, 4-Tiền đạo):"));
    } while (pos < 1 || pos > 4);

    team.push({
        id: id,
        position: getPositionName(pos)
    });
}

function showTeam() {
    console.log("Danh sách đội bóng:");
    team.forEach((player, index) => {
        console.log(`${index + 1}. ${player.id} - ${player.position}`);
    });
}

function countByPosition(positionName) {
    let count = 0;
    let indexes = [];

    team.forEach((player, index) => {
        if (player.position === positionName) {
            count++;
            indexes.push(index);
        }
    });

    return { count, indexes };
}

showTeam();


let choice = Number(prompt("Đếm vị trí (1-Thủ môn, 2-Hậu vệ, 3-Tiền vệ, 4-Tiền đạo):"));
let positionName = getPositionName(choice);

let result = countByPosition(positionName);

console.log("Số lượng:", result.count);
console.log("Vị trí index:", result.indexes);