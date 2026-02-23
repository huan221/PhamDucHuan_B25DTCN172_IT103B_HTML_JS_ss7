let players = [];
let positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];

let n = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng"));

for (let i = 0; i < n; i++) {
    alert("Nhập cầu thủ " + (i + 1));
    let id;
    let isDuplicate;

    do {
        id = prompt("Nhập mã cầu thủ:");
        isDuplicate = false;

        for (let j = 0; j < players.length; j++) {
            let parts = players[j].split("-");
            if (parts[0] === id) {
                isDuplicate = true;
                alert("Mã cầu thủ đã tồn tại, nhập lại!");
                break;
            }
        }
    } while (isDuplicate);
    let name;
    do {
        name = prompt("Nhập tên cầu thủ:");
    } while (!name);
    let posChoice;
    do {
        posChoice = Number(prompt("Nhập vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"));
    } while (posChoice < 1 || posChoice > 4);

    let positionName = positions[posChoice - 1];

    players.push(id + "-" + name + "-" + positionName);
}

function printTeamRoster() {
    console.log("Danh sách cầu thủ:");

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log(
            `${i + 1}. Mã: ${parts[0]} | Tên: ${parts[1]} | Vị trí: ${parts[2]}`
        );
    }
}

function pushPlayer(id, name, position) {
    players.push(id + "-" + name + "-" + position);
}

printTeamRoster();

pushPlayer("P999", "Nguyễn Văn Z", "Tiền đạo");

console.log("Sau khi thêm:");
printTeamRoster();