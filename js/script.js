const inputElem=document.querySelector('input');
const spanElem=document.querySelector('span');

const inputMaxLength=inputElem.getAttribute('maxlength');

inputElem.addEventListener('keyup',function(){
    spanElem.innerHTML=inputMaxLength-inputElem.value.length
})
