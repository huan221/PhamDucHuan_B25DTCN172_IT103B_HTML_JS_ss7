let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];

function getAllPositions() {
    let positions = [];

    for (let player of players) {
        let parts = player.split("-");
        let position = parts[2];

        if (!positions.includes(position)) {
            positions.push(position);
        }
    }

    return positions;
}

console.log("Các vị trí trong đội:", getAllPositions());

function findPlayersWithLongestName() {
    let longestName = "";

    for (let player of players) {
        let parts = player.split("-");
        let name = parts[1];

        if (name.length > longestName.length) {
            longestName = name;
        }
    }

    return longestName;
}

console.log("Cầu thủ có tên dài nhất:", findPlayersWithLongestName());
function countPlayersStartingWithLetter(letter) {
    let total = 0;
    let startLetter = letter.toLowerCase();

    for (let player of players) {
        let parts = player.split("-");
        let name = parts[1].toLowerCase();

        if (name.startsWith(startLetter)) {
            total++;
        }
    }

    return total;
}

console.log("Số cầu thủ có tên bắt đầu bằng chữ 'N':", countPlayersStartingWithLetter("N"));