let count = 0, sum = 0, n = 1;
while (count < 30) {
    if (n % 7 === 0) {
        sum += n;
        count++;
    }
    n++;
}
document.write("Tổng 30 số chia hết cho 7 đầu tiên là: " + sum);