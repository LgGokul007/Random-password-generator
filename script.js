function randomcharacter(){
    let savebtn=document.getElementById("select-btn").value
    let passwordlength=Number(document.getElementById("sinput").value)
    let displayout1=document.getElementById("pass-key1")
    let displayout2=document.getElementById("pass-key2")
    let displayout3=document.getElementById("pass-key3")
    let displayout=[displayout1,displayout2,displayout3]


    for(let i=0;i<displayout.length;i++){
     let array1=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","1","2","3","4","5","6","7","8","9","0","!","@","#","$","%","^","&","*","(",")","_","-",".",",","/","|"]
     let array2=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","1","2","3","4","5","6","7","8","9","0","!","@","#","$","%","^","&","*","(",")","_","-",".",",","/","|"]
     let array3=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","1","2","3","4","5","6","7","8","9","0"]
     let values=""
     let currentpassword=""
     function generatepassword(){
        
        if(savebtn==="0"){
         values=Math.floor(Math.random()*array1.length)
           currentpassword=array1[values]
         
        }

        else if(savebtn==="1"){
           values=Math.floor(Math.random()*array2.length)
            currentpassword=array2[values]
            
        }
        
        else{
           values=Math.floor(Math.random()*array3.length)
           currentpassword=array3[values]
            

        }

        
         return currentpassword
        
    } 

    let fullpassword=""
    for(let i=0;i<passwordlength;i++){

        fullpassword+=generatepassword()
         }
          
          displayout[i].innerHTML=`${fullpassword}`
          let copybtn=document.createElement("button")
          copybtn.textContent="copy"
          copybtn.id="copybtn"
          copybtn.onclick=function(){
            navigator.clipboard.writeText(fullpassword)
            .then(()=>{
                alert("COPIED TO CLIPBOARD")
            })
            .catch(()=>{
                alert("ERROR! NOT COPIED")
            })
          }
        
          displayout[i].append(copybtn)
         
         
         
          
         
          
          
          
         
    }  
   
        

}


