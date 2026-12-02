const container = document.querySelector('.container');
const button = document.querySelector('.newGrid');

button.addEventListener('click', ()=>{
    let gridNo = Number(prompt("Enter a grid.no less than 100"));

    if(!Number.isInteger(gridNo) || gridNo > 100 || gridNo < 1){
        alert("Enter a number less than 100")
        return;
    }

    container.replaceChildren();

        const heightAndWidth = gridNo * 16;
        container.style.width = `${heightAndWidth}px`;
        container.style.height = `${heightAndWidth}px`;
       let totalBtnDivs = gridNo * gridNo;
       
        for(let i=1;i<=totalBtnDivs;i++){
            const divs =document.createElement('div');
            divs.classList = 'divs-class';
            divs.addEventListener('mouseenter', ()=>{
                divs.style.backgroundColor = 'green';
            });
            container.appendChild(divs);
        }        
    }
)


const cols = 800/16;
const rows = 640/16;
const totalDivs = cols * rows;


for(let i=1;i<=totalDivs;i++){
    const divs =document.createElement('div');
    divs.classList = 'divs-class';
    divs.addEventListener('mouseenter', ()=>{
        divs.style.backgroundColor = 'green';
    });
    container.appendChild(divs);
}