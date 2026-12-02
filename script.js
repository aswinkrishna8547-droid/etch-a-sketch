const container = document.querySelector('.container');

const cols = 800/16;
const rows = 640/16;
const totalDivs = cols * rows;

for(let i=1;i<=totalDivs;i++){
    const divs =document.createElement('div');
    divs.classList = 'divs-class';
    container.appendChild(divs);
}