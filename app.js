var faq = [
    {
        question :'what is your name' ,
        awnser : 'my name is hassan' ,
    },
    
    {
        question :'what is your father name' ,
        awnser : 'my name is adnan' ,
    },
    
    {
        question :'what is your school name' ,
        awnser : 'my name is SMIT' ,
    },
    
]


var main = document.getElementById('main')


var all = "";

faq.forEach((elem,idx)=>{


  all += `
  
<div class="faq">
    <h2 class="que" id="${idx}">${elem.question}</h2>
    <p  class="ans" id="${idx}">${elem.awnser}</p>
</div>

  `
})


main.innerHTML = all

var ques = document.querySelectorAll('.que')
var answer = document.querySelectorAll('.ans')
var box = document.querySelector('.faq')

console.log(ques);
console.log(answer);
console.log(box);

answer.forEach((a)=>{
         a.style.display = 'none'

    })

ques.forEach((q)=>{
    q.addEventListener('click',()=>{
        var ans = q.nextElementSibling
        console.log(ans);

        

        if (ans.style.display === 'none') {
            ans.style.display = 'block'
        }else{
            ans.style.display = 'none'

        }
        
    })
})























// ques.forEach((q,index)=>{


    
//     q.addEventListener('click',()=>{
        

//         if (item[index].style.display == 'block') {
//             item[index].style.display = 'none'
           
           
            
//         }else{
//             item[index].style.display = 'block'
//              box.classList.add('animate__animated','animate__fadeIn')
//              setTimeout(()=>{
//                 box.classList.remove('animate__animated','animate__fadeIn')
//              },500)
             
//         }

        
//     })
// })





