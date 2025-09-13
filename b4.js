let a = 0, b = 1, temp;
while (true) {
    temp = a + b;
    a =  b;
    b = temp;
    if ( b % 5 === 0 ) {
        document.write(" So fibonacci dau tien chia het cho 5 la: " + b);
        break;
    }
}