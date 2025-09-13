let a = 0, b = 1, temp;
document.write("20 so dau tien: <br>");
for (let i = 1; i <= 20; i++){
    document.write(a + " ");
    temp = a + b;
    a = b;
    b = temp;
}