//ד
const secret = Math.floor(Math.random() * 20) + 1;
let buttonsHtml = "";
for (let i = 1; i <= 20; i++) {
    let action = "";
    if (i < secret)
        action = `alert('קטן מהמספר הסודי. נסי מספר גדול יותר מהמספר ${i}')`;
    else
        if (i > secret)
            action = `alert('גדול מהמספר הסודי. נסי מספר קטן יותר מהמספר ${i}')`;
        else
            action = `document.body.innerHTML += '<h1 style=\\'color: pink;\\'>כל הכבוד! ניחשת נכון, המספר הסודי הוא ${secret}.</h1>'`; 
        buttonsHtml += `<button onclick="${action}">${i}</button>`;
}
document.body.innerHTML = buttonsHtml;