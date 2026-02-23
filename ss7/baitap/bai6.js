let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];

function getShortestPlayerName() {
    let firstParts = players[0].split("-");
    let shortestName = firstParts[1];

    for (let player of players) {
        let parts = player.split("-");
        let name = parts[1];

        if (name.length < shortestName.length) {
            shortestName = name;
        }
    }

    return shortestName;
}

console.log("Cầu thủ có tên ngắn nhất:", getShortestPlayerName());
function countLongPositionName(minLength) {
    let total = 0;

    for (let player of players) {
        let parts = player.split("-");
        let position = parts[2];

        if (position.length > minLength) {
            total++;
        }
    }

    return total;
}

console.log("Số cầu thủ có tên vị trí dài hơn 7 ký tự:", countLongPositionName(7));