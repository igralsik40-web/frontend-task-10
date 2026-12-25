const root=document.querySelector("#root")
const input=document.querySelectorAll('input')
const add=document.querySelector("#add")

//local storage (ключ, значение) хранилище данных сохраняет данные

//setItem() метод который загружает данные
//getItem() получает данные
//removeItem() удаляет данные
//localStorage.clean()

localStorage.setItem('username', 'Anna')
localStorage.setItem('userage', '18')

console.log(localStorage.getItem('username'));
localStorage.removeItem('username')

let user={
    name:'Anna',
    age:18
}
localStorage.setItem("user", JSON.stringify(user))
let userInfo=JSON.parse(localStorage.getItem('user'))
console.log(userInfo);

add.onclick=()=>{
    const word={
        ru:input[0].value,
        eng:input[1].value
    }
    localStorage.setItem('dictinory', JSON.stringify(word))
    let wordLS=JSON.parse(localStorage.getItem('dictinory'))
    console.log(wordLS);
    root.innerHTML+=`<h2>${wordLS.eng}-${wordLS.ru}</h2>`
}
