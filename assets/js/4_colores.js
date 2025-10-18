const divs = document.querySelectorAll('div');

divs .forEach(div => {
    div.addEventListener('click', function(){
        div.style.backgroundColor ='black';
    });
});
