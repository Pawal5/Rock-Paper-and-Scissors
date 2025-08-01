const game = () => {
    let count1 = 0; // Computer score
    let count2 = 0; // Player score
    let moves = 0;

    const play = () => {
        const rockBtn = document.querySelector('.rock');
        const paperBtn = document.querySelector('.paper');
        const scissorBtn = document.querySelector('.scissor');
        const playeropt = [rockBtn, paperBtn, scissorBtn];
        const compopt = ['rock', 'paper', 'scissor'];

        playeropt.forEach(option => {
            option.addEventListener('click', function () {
                const result = document.querySelector('.result');
                const c1 = document.querySelector('.c1');
                const c2 = document.querySelector('.c2');
                const ml = document.querySelector('.moves');

                moves++;
                ml.innerText = `Moves left: ${10 - moves}`;

                const playerChoice = this.getAttribute('data-choice');
                const compChoice = compopt[Math.floor(Math.random() * 3)];

                // Determine winner
                if (playerChoice === compChoice) {
                    result.textContent = 'Tied';
                } else if (
                    (playerChoice === 'rock' && compChoice === 'scissor') ||
                    (playerChoice === 'paper' && compChoice === 'rock') ||
                    (playerChoice === 'scissor' && compChoice === 'paper')
                ) {
                    result.textContent = 'Player Won';
                    count2++;
                    c2.textContent = count2;
                } else {
                    result.textContent = 'Computer Won';
                    count1++;
                    c1.textContent = count1;
                }

                if (moves === 10) {
                    gameover(playeropt, result, count1, count2);
                }
            });
        });
    };
const gameover=(playeropt,ml)=>{
        const choose=document.querySelector('.ml');
        const reload=document.querySelector('.reload');
        const result=document.querySelector('.result');
        playeropt.forEach(option=>{
            option.style.display='none';
        })
        choose.innerText='Game Over!!';
        choose.style.fontSize='2em';
        choose.style.marginTop="20px";
        ml.style.display='none';
        
        if(count1>count2){
            result.innerText='Computer won';
             result.style.fontSize = '2rem';
             result.style.color='green';
        }
        else if(count2>count1){
             result.innerText='Player won';
             result.style.fontSize = '2rem';
             result.style.color='green';
        }
        else{
            result.innerText='Match is Tied';
             result.style.fontSize = '2rem';
             result.style.color='green';
        }reload.style.visibility='visible';
        reload.innerText='Restart';
        reload.style.display = 'flex';
        
        reload.addEventListener('click', () => {
            window.location.reload();
        })
    }

    play();
    
    }

     
     game();
   
        

    



    

   
