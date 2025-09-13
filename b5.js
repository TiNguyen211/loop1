let a = 0, b = 1, sum = 0, temp;
for (let i = 1; i <= 20; i++) {
    sum += a;
    temp = a + b;
    a = b;
    b = temp;
}
document.write("Tổng 20 số Fibonacci đầu tiên là: " + sum);