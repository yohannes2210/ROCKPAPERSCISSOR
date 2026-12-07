          document.body.addEventListener('keydown',(event) =>{
        if(event.key==='r'){
          playmove('rock');
        } else if(event.key==='p'){
          playmove('paper');
        }else if(event.key==='s'){
          playmove('scissor');

       }});
      let cm='';
      let count=JSON.parse(localStorage.getItem('count'));
      if(count===null){
    count={
      win:0,
      lose:0,
      tie:0
    };

    }
       let result='';
       let player='';
       
       document.querySelector('.rock').addEventListener('click',() => {
        playmove('rock');
      })
          document.querySelector('.paper').addEventListener('click',() => {
        playmove('paper');
      })
          document.querySelector('.scissor').addEventListener('click',() => {
        playmove('scissor');
      })
    function playmove(player){
       cm=rps();
       play(cm,player);
    }
    function rps(){
          const rn=Math.random();
          console.log(rn);
      
        if (rn>0 && rn<1/3){
          return "rock";
        }
          else if (rn>1/3 && rn<2/3){
          return "scissor";
        }
        else {
          return "paper";
        }
        }

        function play(cm, player) {
      console.log("Computer:", cm);
      console.log("Player:", player);

      if (cm === player) {
        count.tie=count.tie+1;
        result='tie';
         
      } else if (
          (player === "rock" && cm === "scissor") ||
          (player === "paper" && cm === "rock") ||
          (player === "scissor" && cm === "paper")
      ) {
        result='won';
        count.win+=1;
           
      } else {
        result='lose';
        count.lose=count.lose+1;
           
      }
      
        localStorage.setItem('count',JSON.stringify(count));

         const scoresheet=document.querySelector('.scores');
       scoresheet.innerHTML=`score sheet ----> win: ${count.win} lose: ${count.lose} tie: ${count.tie}`;
        document.querySelector('.results').innerHTML=`you ${result}`;
        const pic=document.querySelector('.picks');
       pic.innerHTML=`you <img src="image/${player}-icon.png" class="icon" > - <img src="image/${cm}-icon.png" class="icon" > computer `;
    }
   
    function re_set(){
      count.win=0;
      count.tie=0;
      count.lose=0;
      localStorage.removeItem('count');
    }
     let intervalid;
    let isautoplaying=false;    
    function autoplay(){
      
      if(!isautoplaying){
        intervalid=setInterval(function(){
        const player=rps();
        const cm=rps();
        play(cm,player);
        
      },1000);
      isautoplaying=true;
      document.querySelector('.auto').classList.add('autostop');
    }
    else{
      clearInterval(intervalid);
      isautoplaying=false;
       document.querySelector('.auto').classList.remove('autostop');
    }
  }
      
