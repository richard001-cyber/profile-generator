const nameInput = (document.getElementById("name"))
let ageInput = (document.getElementById("age"))
let genderInputMale = (document.getElementById("male"))
let genderInputFemale = (document.getElementById("female"))
const phoneNumber = (document.getElementById("phone-number"))
let file =(document.getElementById("image"))
let button = (document.getElementById("button-id"))

function action(){
const user = nameInput.value
console.log(user)

let age = ageInput.value
console.log(age)

let number = phoneNumber.value
console.log(number)

const genderMale = genderInputMale.checked 
console.log(genderMale)

}
button.addEventListener("click", action)
