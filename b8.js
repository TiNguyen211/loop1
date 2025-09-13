function play () {
    let min = prompt(" Bạn muốn đoán từ số nhỏ nhất là bao nhiêu");
    let max = prompt("Bạn muốn đoán đến số lớn nhất là bao nhiêu");

    let random = Math.floor(Math.random() * (max - min + 1)) + min;
    let SoLanDoan = 0;
    let doan;

    while ( SoLanDoan < 3) {
        doan = prompt("Nhập số bạn đoán");
        SoLanDoan++;

        if (doan === random) {
            alert("Chuc mung, ban doan dung roi" + random);
            return;
        }else if (doan > random) {
            alert("So ban doan lon hon");
        } else {
            alert("So ban doan nho hon");
        }
        alert("Ban da het luot" + random);
    }
}

