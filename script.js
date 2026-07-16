const generateBtn = document.querySelector('.generate');
const output = document.querySelector('.output');
const checkIcon = document.querySelector('.check-icon');
const types = document.querySelectorAll('.types li');
const lenthText = document.querySelector('.lenth');
const lenthRange = document.querySelector('.lenth-range');
const strenghLine = document.querySelector('.strengh-line');
let passLenth = 15;
const passArry = {
    lower: 'abcdefghijklmnopqrstuvwxyz',
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    num: '0123456789',
    symbol: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
}
generateBtn.addEventListener('click', () => {
    updatePassword();
})
lenthRange.addEventListener('input', () => {
    passLenth = lenthRange.value;
    lenthText.textContent = passLenth;
    updatePassword()
})
function updatePassword() {
    const classAdded = passLenth<10? "weak": passLenth<20?"medium":"strong"
    strenghLine.classList.add(classAdded);
    let allPassword = "";
    let noDuplicate = false;
    let madePassword = "";
    allPassword += passArry.lower;

    types.forEach(li => {
        if (li.querySelector('input').checked) {
            if (li.classList.contains('duplicate')) {
                noDuplicate = true;
            }
            else if (li.classList.contains('space')) {
                allPassword += ' ';
            }
            else {
                allPassword += passArry[li.classList[0]];
            }
        }
    })
    for (let i = 0; i < passLenth; i++) {
        const randomNum = Math.floor(Math.random() * allPassword.length);
        if (noDuplicate) {
            if (madePassword.includes(allPassword[randomNum])) {
                i--;
            }
            else {
                madePassword += allPassword[randomNum];
            }
        }
        else {
            madePassword += allPassword[randomNum];
        }

    }
    output.value = madePassword;
}
checkIcon.addEventListener('click', () => {
    if(!output.value == ""){
        navigator.clipboard.writeText(output.value);
        checkIcon.src = "cheked-icon.png";
        output.value = "";
    }
    setTimeout(() => {
        checkIcon.src = "uncheked-icon.png";
    }   , 2000);
})