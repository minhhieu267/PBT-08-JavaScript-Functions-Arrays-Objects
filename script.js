// ====== GÓC CỦA SINH VIÊN MỚI HỌC ======

const outputDiv = document.getElementById('output');

function printResult(text) {
    console.log(text);
    outputDiv.innerHTML += text + '<br>';
}

// 1. Functions (Hàm)
printResult("--- 1. FUNCTIONS ---");

function calculateArea(chieuDai, chieuRong) {
    return chieuDai * chieuRong;
}

let dienTich = calculateArea(5, 10);
printResult(`Diện tích hình chữ nhật (5x10) là: ${dienTich}`);


// 2. Arrays (Mảng)
printResult("<br>--- 2. ARRAYS ---");

let fruits = ["Táo", "Chuối", "Cam"];
printResult(`Danh sách trái cây ban đầu: ${fruits.join(", ")}`);

// Thêm trái cây vào mảng
fruits.push("Xoài");
printResult(`Sau khi thêm Xoài: ${fruits.join(", ")}`);

// Lặp qua mảng
printResult("Liệt kê từng trái cây:");
for(let i = 0; i < fruits.length; i++) {
    printResult(`- Trái cây thứ ${i + 1}: ${fruits[i]}`);
}


// 3. Objects (Đối tượng)
printResult("<br>--- 3. OBJECTS ---");

let student = {
    name: "Nguyễn Văn A",
    age: 20,
    major: "Công nghệ thông tin",
    introduce: function() {
        return `Xin chào, mình là ${this.name}, ${this.age} tuổi, học ngành ${this.major}.`;
    }
};

printResult(`Tên sinh viên: ${student.name}`);
printResult(student.introduce());
