// cách khai báo biến: var(trước năm 2015 đến nay), let, const(từ 2015 đến nay)
// các kiểu đặt tên biến : camel case(userName), snack case(user_name), pascal case(UserName)
// 1. từ khoá var
var userName = 'Nguyễn Văn A';

console.log("Giá trị của userName: ", userName);

// 1.1.  tiêu chí khai báo lại (có)
var userName = 'Lê Văn A';
console.log("Giá trị của userName khai báo lại: ", userName);

// 1.2. tiêu chí gán lại giá trị (có)
userName = 'Nguyễn Văn C';
console.log("Giá trị của userName sau khi gán lại: ", userName);

// 1.3. Phạm vi của biến (global - toàn cục)

// 1.4. cơ chế hoisting - có thể sử dụng biến trước khi khai báo
age = 10;
console.log("age: ", age); //sử dụng

var age = 20;

// 2. từ khoá let
let address = 'Thanh xuân Hà Nội';
console.log("Giá trị address: ", address);
// 2.1 Khả năng khai báo lại (không)
// let address = 'ncnc';

// 2.2. gán lại giá trị (có)
address = 'Cầu Giấy Hà Nội';
console.log("Giá trị address sau khi gán lại: ", address);

// 2.3. phạm vi của biến (block)

// 2.4. cơ chế hoisting (có: tuy nhiên biến được lưu trữ trong TDZ)
// console.log("email: ", email);
// let email = "nvs@gmail.com";

// 3. từ khoá const
const gender = 'Nam';

// 2.1. khai báo lại (không)

// 2.2. khả năng gán lại (không)

// 3.3. phạm vi của biến (block) {}

// 3.4.cơ chế hoisting (có - tương tự let)

// các kiểu dữ liệu cơ bản trong js
// number, string, boolean, null, undefined, NaN (Not a Number)

// 
let firstNumber = 100;
let seconNumber = 30;

console.log(firstNumber + ' + ' + seconNumber + ' = ', firstNumber + seconNumber);
console.log(firstNumber + ' - ' + seconNumber + ' = ', firstNumber - seconNumber);
console.log(firstNumber + ' * ' + seconNumber + ' = ', firstNumber * seconNumber);
console.log(firstNumber + ' / ' + seconNumber + ' = ', firstNumber / seconNumber);
console.log(firstNumber + ' % ' + seconNumber + ' = ', firstNumber % seconNumber);

// 2.kiểu dữ liệu chuỗi
let positionName = '   Giám đốc   ';
let departmentName = 'Phòng marketing';

// output: vị trí: giám đốc - phòng ban: phòng marketing

console.log('Vị trí: ' + positionName + ' - ' + 'Phòng ban: ' + departmentName);

// lấy ra chiều dài của 1 chuỗi
console.log('Chiều dài của Phòng Marketing: ' , departmentName.length);


// template string: kí hiệu ``
console.log(`Vị trí: ${positionName.trim()} -  Phòng ban: ${departmentName.toLocaleLowerCase()}`);

// 3. kiểu dữ liệu boolean (true / false)

// 4. kiểu dữ liệu null (được sử dụng khi 1 biến được khai báo nhưng chưa xác định được giá trị của nó là gì, nên gán là null)

// 5. kiểu dữ liệu undefined (được sử dụng khi 1 biến được khai báo nhưng chưa được gán giá trị)
let email;
console.log("email: ", email);

// 6. kiểu dữ liệu NaN (Not a Number)
console.log("result: ", 10 / "abc");

//  nhập dữ liệu (lấy giữ liệu tù người dùng)
// let phoneNumber = prompt("vui lòng nhập số điện thoại: ");

// xuất dữ liệu theo dạng hộp thoại
// alert("Xin chào các bạn");

// lấy xác nhận từ người dùng
// let isConfirm = confirm("Bạn có chắc chắn muốn đăng xuất không?");

// console.log("isConfirm: ", isConfirm);

// chuyển đổi dữ liệu tường minh
// chuyển đổi từ số sang chữ
let thirdNumber = 20;
console.log("Kiểu dữ liệu: ", thirdNumber.toString());
// console.log("Kiểu dữ liệu: ", String(thirdNumber));

// chuỗi sang số
let numberString = "1234";
// console.log("Kết quả sau khi chuyển đổi: ", Number(numberString));
// console.log("Kết quả sau khi chuyển đổi: ", parseInt(numberString));
console.log("Kết quả sau khi chuyển đổi: ", +numberString);

// chuyển đổi từ 1 giá trị cụ thể thành boolean
console.log("Kết quả sau khi chuyển đổi: ", Boolean(1)); // true
console.log("Kết quả sau khi chuyển đổi: ", Boolean(0)); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean("")); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean(null)); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean(undefined)); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean(NaN)); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean(false)); // false

// đối tượng math
console.log("PI: ", Math.PI);
console.log("SỐ random: ", Math.random()); //0 -> 1
console.log("Làm tròn trên số: ", Math.ceil(2.1)); // 3
console.log("Làm tròn dưới số: ", Math.floor(2.1)); // 2
console.log("Làm tròn khi thập phân >= 5 số: ", Math.round(2.1)); // 3
