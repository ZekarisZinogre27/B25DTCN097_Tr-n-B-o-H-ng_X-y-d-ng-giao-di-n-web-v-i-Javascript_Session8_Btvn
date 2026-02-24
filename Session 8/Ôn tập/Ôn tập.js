/*
Bài 1:
    1. Biến
        +let, var, const:phân biệt

    2. Kiểu dữ liệu
    chia 2 nhóm
    nhóm 1: nguyên thủy, đơn giản, primitive type
        + number
        + string
        + boolean
        + undefined
        + Nan
        + null
    nhóm 2: phức tạp, referrance type, tham chiếu
        + array
        + function
        + object
    3. Toán tử _ operator
        + Toán tử số học: +, -, *, /, %, **
        + Toán tử logic: &&, ||
        + Toán tử so sánh: >, <, <=, >=, !=, !==, ==, ===
        + Toán tử tăng giảm: ++a, a++
        + Toán tử ba ngôi ? :
Bài 2: Câu điều kiện & vòng lặp
    condition:
        + if_else
        + if_else: lồng 
        + if_else: bậc thang
        + switch-case
    loop:
        + for
        + while
        + do while
Bài 3: Mảng
        + Cách khai báo let const var TÊN MẢNG =[];
        + Thao tác với mảng
        + CURD
        C: CREATE : THÊM
         _push(): thêm cuối
         _unshift(): thêm vào đầu
         _splice(): thêm vào vị trí bất kì
        R: READ : ĐỌC, HIỂN THỊ
         for, for - in, for of ...
        U: UPDATE : CẬP NHẬT
         -arr[index]= giá trị mới
         -splice(vị trí, số lượng phần tử xóa, giá trị muốn thêm vào):
        D: DELETE : XÓA
         -pop()   : xóa phần tử cuối
         _shift() : xóa phần tử đầu
         _splice(): xóa vị trí bất kì

        CÁC PHƯƠNG THỨC LÀM VIỆC VỚI MẢNG
        1. slice(): cắt sao chép ra mảng mới
        2. concat(): gộp nối mảng
        3. reverse(): đảo ngược mảng
        4. split(): chuyển string sang mảng
        5. join(): chuyển mảng sang string
        6. indexOf(): trả về vị trí (không có trả về -1)
        7. includes(): trả về true || false
        8. sort(): sắp xếp theo bảng mã ASCII
// const sum= (a,b)=>a+b
// console.log(sum(5,6));
const sum= (a,b)=>{
    let c;
    return a+b
}
console.log(sum(5,6));
*/

/*
Bài 4: function
        1. DECLARATION FUNCTION
         function name(){
         
         }
        2. EXPRESSION FUNCTION
        const fn = function(){
        }
        3. ARROW FUNCTION
        ()=>{}

        _ THAM SỐ: phần định nghĩa trong hàm (PARAMETER)
        _ ĐỐI SỐ: khi gọi hàm truyền giá trị (ARGUMENT)
        _ PHẢI GỌI HÀM THÌ HÀM MỚI ĐƯỢC THỰC THI
Bài 5: CÁC PHƯƠNG THỨC (METHOD) LÀM VIỆC VỚI MẢNG.
        _map, forEach, filter, reducer, find, findIndex, some, every...
        _Nếu dùng for có thể giải quyết hết tất cả bài toán của mảng
        _HOF (higher order function) _ HÀM BẬC CAO
        ??????
        _Một function bình thường muốn trở thành HOF thì phải thỏa mãn 1 trong 2 điều kiện
        1. HÀM NHẬN HÀM KHÁC LÀM THAM SỐ
*/
function sayHello(){
    console.log("Xin chào!");
    return function fn1(){

    }
}
const fn=(call)=>{
    call();
}
fn(sayHello);
// fn được gọi là HOF
let numbers = [5, 56, 55, 45, 26];
// lấy ra các phần tử lớn hơn 30
let result1= [];
for (let i = 0; i < numbers.length;i++){
    if (numbers[i] > 30){
        result1.push(numbers[i]);
    }
}
// lấy ra các phần tử chẵn
let result2= [];
for (let i = 0; i < numbers.length;i++){
    if (numbers[i]%2 == 0){
        result2.push(numbers[i]);
    }
}
// dùng filter
let result3= numbers.filter((item)=>item%2==0);
let result4= numbers.filter((item)=>item>30);