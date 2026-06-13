const add=document.querySelector('.add-btn')
add.addEventListener('click',addBtn)

const ul=document.querySelector('ul')
ul.addEventListener('click',(e)=>{
    if(e.target.classList.contains('dlt')){
        e.target.parentElement.remove();
        cntC()
    }
    if(e.target.classList.contains('check')){
        const text=e.target.nextElementSibling
        if(e.target.checked){
            text.style.textDecoration="line-through"
        }
        else{
            text.style.textDecoration='none'
        }
        cntC()
    }
    if(e.target.classList.contains('edit')){
        e.target.classList.remove('edit')
        const txt=e.target.previousElementSibling
        const i=document.createElement('input');
        i.type='text'
        i.value=txt.textContent
        txt.replaceWith(i)
        e.target.textContent='Save'
        e.target.classList.add('save')
    }
    else if(e.target.classList.contains('save')){
        const i=e.target.previousElementSibling
        const newI=document.createElement('span')
        newI.textContent=i.value
        i.replaceWith(newI)
        e.target.classList.remove('save')
        e.target.classList.add('edit')
        e.target.textContent='Edit'
    }
    cnt()
})
function addBtn(){
    // const ul=document.querySelector('ul')
    const newLi=document.createElement('li');
    const i=document.querySelector('input')
    const v=i.value
    if(v.trim()==="") {
        i.placeholder='please enter something'
        i.classList.add('error')
        return 
    }
    i.placeholder='enter your task'
    i.classList.remove('error')
    // console.log(v)
    newLi.innerHTML=`
        <input type="checkbox" class='check'>
        <span>${i.value}</span>
        <button class="edit">Edit</button>
        <button class="dlt">Delete</button>
    `
    ul.append(newLi)
    i.value=""
    cnt()
}
function cnt(){
    // const ul=document.querySelector('ul')
    const lenT=ul.querySelectorAll('li').length
    const text=document.querySelector('.tasks')
    const textS=text.querySelector('span')
    textS.textContent=lenT

}
function cntC(){
    // const ul=document.querySelector('ul')
    const lenC=document.querySelectorAll('.check:checked').length
    const com=document.querySelector('.com')
    const compS=com.querySelector('span')
    compS.textContent=lenC

}