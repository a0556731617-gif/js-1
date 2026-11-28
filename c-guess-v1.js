//ג
const num = Math.floor(Math.random() * 20) + 1;
let count = 0, guess = 0;
while (guess != num) {
    guess = Number(prompt("הקש מספר בין 0-20"));
    count++;

    if (guess > num)
        alert("גבוה מדי");
    else
        if (guess < num)
            alert("קטן מדי");
}

if (count <= 3) {
    alert(`מדהים ניחשת אחרי ${count} ניחושים`);
    console.log(`מדהים ניחשת אחרי ${count} ניחושים`);
}
else
    if (count >= 4 && count <= 6) {
        alert(`יפה מאוד ניחשת אחרי ${count} ניחושים`);
        console.log(`יפה מאוד ניחשת אחרי ${count} ניחושים`);
    }
    else {
        alert(`אפשר לשפר ניחשת אחרי ${count} ניחושים`);
        console.log(`אפשר לשפר ניחשת אחרי ${count} ניחושים`);
    }