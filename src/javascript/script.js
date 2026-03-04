function getChartypes() {
 const uppercase = document.querySelector('#include_uppercase').checked;
 const lowercase = document.querySelector('#include_lowercase').checked;
 const number = document.querySelector('#include_number').checked;
 const specialCaracter = document.querySelector('#include_special_caracter').checked;

 const charTypes = [];

 if (uppercase){
    charTypes.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
 }

 if (lowercase){
    charTypes.push('abcdefghijklmnopqrstuvwxyz')
 }

 if (number){
    charTypes.push('0123456789')
 }

 if (specialCaracter){
    charTypes.push('!@#$%¨&*()\\/?><:;"\'.,')
 }

 return charTypes;

}


function getPasswordSize() {
    const size = document.querySelector('#size').value;
    if (isNaN(size) || size < 2 || size > 100 ) {
       message('Tamanho inválido , digite um número entre 2 e 100 ! ' , 'waring');
    }
    return size;
}   

    

function randomCharType(charType) {
    const randomIndex = Math.floor(Math.random() * charType.length);    
    return charType[randomIndex][Math.floor(Math.random() * charType[randomIndex].length)];
}


function generatePassword(size,charTypes) {
   let passwordGenerated= '' ;

   while (passwordGenerated.length < size){
    passwordGenerated += randomCharType(charTypes)
   }
   return passwordGenerated
}


function message(text, status='success') {
    Toastify({
        text: text ,
        style: {
            background: status === 'success' ? '#1ba1a8' : '#ff0000',
            boxShadow:'none'
        }
        }).showToast();
}

document.querySelector('#generate').addEventListener('click' , function ()  {
    const size = getPasswordSize();
    const charType = getChartypes(); 
    
    


    if(!size){
        return;
    }
    if(!charType.length) {
        message('Selecione pelo menos um tipo de caractere !' , 'warning');
        return;
    }

    const passwordGenerated = generatePassword(size,charType);

    document.querySelector('#password_container').classList.add('show');
    document.querySelector('#password').textContent = passwordGenerated ;
    

});

document.querySelector ('#copy').addEventListener('click' , function () { 
  navigator.clipboard.writeText(document.querySelector('#password').textContent);
  message('Senha copiada com sucesso !' , 'success');
});





    
