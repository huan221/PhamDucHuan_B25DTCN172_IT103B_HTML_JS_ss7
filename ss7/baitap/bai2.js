let playerIds = ["P001", "P002", "P003", "P004", "P005"];
let playerNames = [
    "Nguyễn Văn A",
    "Trần Thị B",
    "Lê Văn C",
    "Phạm Văn D",
    "Hoàng Thị E"
];
let playerJerseyNumbers = [10, 7, 8, 9, 11];

function printTeam() {
    console.log("Danh sách cầu thủ:");
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerNames[i]} - Số áo: ${playerJerseyNumbers[i]}`);
    }
}

function findPlayerIndex(id) {
    for (let i = 0; i < playerIds.length; i++) {
        if (playerIds[i] === id) return i;
    }
    return -1;
}

function updatePlayer(id, newName, newJersey) {
    let index = findPlayerIndex(id);

    if (index === -1) return false;

    playerNames[index] = newName;
    playerJerseyNumbers[index] = newJersey;
    return true;
}

printTeam();

let idUpdate = prompt("Nhập mã cầu thủ muốn cập nhật (P001...)");

let index = findPlayerIndex(idUpdate);

if (index === -1) {
    alert("Không tìm thấy cầu thủ!");
} else {
    let newName = prompt("Nhập tên mới:");
    let newJersey = Number(prompt("Nhập số áo mới (1-99):"));

    updatePlayer(idUpdate, newName, newJersey);

    alert("Cập nhật thành công!");
    printTeam();
}