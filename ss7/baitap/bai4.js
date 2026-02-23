let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];

function printTeamRoster() {
    console.log("Danh sách cầu thủ:");

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log(`${i + 1}. ${parts[0]} | ${parts[1]} | ${parts[2]}`);
    }
}

function countPlayerByPosition() {
    let result = {};

    for (let player of players) {
        let parts = player.split("-");
        let position = parts[2];

        result[position] = (result[position] || 0) + 1;
    }

    return result;
}

function hasGoalkeeper() {
    return players.some(player => player.split("-")[2] === "Thủ môn");
}

printTeamRoster();

console.log("Số lượng cầu thủ theo vị trí:");
console.log(countPlayerByPosition());

console.log("Đội có thủ môn không?");
console.log(hasGoalkeeper());