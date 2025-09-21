//1
// let questionArr = ["Is it correct: 2 + 2 = 4 ", "Is it correct: 2 + 8 = 10 ",
//     "Is it correct: 2 - (-2) = 4 ", "Is it correct: 45 - 12 = 33 ",
//     "Is it correct: 2 - 4 = -2 "]
// let markArr = []
// for (let i = 0; i < 5; i++) {
//     let answer = prompt(questionArr[i] + "(yes/no): ")
//     if (answer == "yes") {
//         markArr.push(12);
//     }
//     else {
//         markArr.push(2);
//     }
// }

// for (let index in questionArr) {
//     document.writeln(questionArr[index] + "<br/>")
// }
// document.writeln("<br/>")
// for (let index in markArr) {
//     document.writeln(markArr[index])
// }

//2
// let invalidCharacters = "!@#$%^&*()_+-=1234567890[]{}|;:',<>?/"
// let fio = prompt("Enter you FIO: ")
// let check = true
// for(let i = 0; i < fio.length;i++)
// {
//     let char = fio[i]
//     if(invalidCharacters.indexOf(char) !== -1)
//     {
//         check = false
//         break
//     }
// }
// if(check)
// {
//     alert("Your FIO is correct!")
// }
// else
// {
//      alert("Try again!")
// }
//3
let adress = prompt("Enter http - adress: ") // http://www.ufa.com.ua/utilities/hdd/out.php?sort=2

let pos = adress.indexOf("//")
let protocol = adress.substring(0, pos)
let pos2 = adress.indexOf("/", pos + 2)
let host = adress.substring(pos + 2,pos2)
let pos3 = adress.lastIndexOf("/")
let way = adress.substring(pos2 ,pos3 + 1)
let pos4 = adress.indexOf("?")
let fileName = adress.substring(pos3 + 1,pos4)
let queryString = adress.slice(pos4 + 1)

document.writeln(protocol + "<br/>")
document.writeln(host + "<br/>")
document.writeln(way + "<br/>")
document.writeln(fileName + "<br/>")
document.writeln(queryString + "<br/>")
