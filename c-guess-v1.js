//ג
let playAgain = true;
while (playAgain) {
    const num = Math.floor(Math.random() * 20) + 1;
    let count = 0, guess = 0, cancelled = false;
    while (guess != num && !cancelled) {
        const num2 = prompt("הקש מספר בין 1-20");
        if (num2 === null)
            cancelled = true;
        else {
            guess = Number(num2);
            count++;

            if (guess > num)
                alert("גבוה מדי");
            else
                if (guess < num)
                    alert("קטן מדי");
        }

        // if (count <= 3) {
        //     alert(`מדהים ניחשת אחרי ${count} ניחושים`);
        //     console.log(`מדהים ניחשת אחרי ${count} ניחושים`);
        // }
        // else
        //     if (count >= 4 && count <= 6) {
        //         alert(`יפה מאוד ניחשת אחרי ${count} ניחושים`);
        //         console.log(`יפה מאוד ניחשת אחרי ${count} ניחושים`);
        //     }
        //     else {
        //         alert(`אפשר לשפר ניחשת אחרי ${count} ניחושים`);
        //         console.log(`אפשר לשפר ניחשת אחרי ${count} ניחושים`);
        //     }
    }
    if (!cancelled) {
        let message;

        if (count <= 3) {
            message = "מדהים!";
        } else if (count <= 6) {
            message = "יפה מאוד";
        } else {
            message = "אפשר לשפר";
        }

        const finalMessage = `${message} ניחשת אחרי ${count} ניסיונות`;
        alert(finalMessage);
        console.log(finalMessage);
    }
    playAgain = confirm("לשחק שוב?");


}