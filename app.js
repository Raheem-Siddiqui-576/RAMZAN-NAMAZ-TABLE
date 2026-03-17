let inp = document.getElementById("inp")
let tableTr= document.getElementById("table-tr-inn")
let loading= document.getElementById("loading-td")
let timer;    
let time =new Date();
hours= time.getHours()
min =time.getMinutes()
let totalDayMin = 24*60
let currentTotalMin = hours*60+min

 inp.addEventListener("input", async function(){
        

        loading.style.display="table-cell"
            
        let val= this.value
          tableTr.innerHTML=""
      if(val==""){
            loading.style.display="none"
        }
        
        clearTimeout(timer)
        
        if(val!=""){
        
        timer=setTimeout( async()=>{
          console.log(inp.value)
        let url = `https://api.aladhan.com/v1/timingsByCity/17-03-2026?city=${inp.value}&country=Pakistan&method=1`
         loading.style.display="none"
        
        /*await*/ fetch(url)
    .then(response=>response.json())
    .then(data=>{
        let timing=data.data.timings 
       let PRAYERS=[
        {name: "FAJR" , time: timing.Fajr },
        {name: "ZUHR" , time: timing.Dhuhr },
        {name: "ASR" , time: timing.Asr },
        {name: "MAGHRIB" , time: timing.Maghrib },
        {name: "ISHA" , time: timing.Isha },

       ]
       let ISHA_Total_Hours =PRAYERS[4].time.split(":")[0]
       let ISHA_Remainig_Min =PRAYERS[4].time.split(":")[1]
       let ISHA_Total_Min = Number(ISHA_Total_Hours)*60+Number(ISHA_Remainig_Min)
       let nextPRAYER= null
       
       let FAJR_Total_Hours =PRAYERS[0].time.split(":")[0]
       let FAJR_Remainig_Min =PRAYERS[0].time.split(":")[1]
       let FAJR_Total_Min = Number(FAJR_Total_Hours)*60+Number(FAJR_Remainig_Min)
       let minDiff = Infinity
        let cominSoon = {}
      
        PRAYERS.forEach(PRAYERS=>{
            let [h,m]=PRAYERS.time.split(":")
            let Prayer_totalMin= Number(h)*60+Number(m) 
             if(Prayer_totalMin>currentTotalMin){
            let remainingTimePrayer=Prayer_totalMin-currentTotalMin
            console.log(remainingTimePrayer)
             if(minDiff>remainingTimePrayer){
                minDiff=remainingTimePrayer
                nextPRAYER=PRAYERS
             }
             else{
                cominSoon= PRAYERS
             }
            
        }
           
        })
    
        let remHours = Math.floor(minDiff/60) 
        let remMinutes = Math.floor(minDiff%60)

        
        tableTr.innerHTML=PRAYERS.map((P,index)=>{
            let status = "Passed"
            if(nextPRAYER && P.name==nextPRAYER.name){
                status =`Next in ${remHours}h : ${remMinutes}m`
            }
            else if(P.name==cominSoon.name){
                status =`Comming Soon`
            }
            
            return`
            <tr>
            <td>${index+1}</td>
            <td>${P.name}</td>
            <td>${P.time}</td>
            <td>${status}</td>
            </tr>
            `
        })
        if(ISHA_Total_Min<currentTotalMin){
           let result=totalDayMin-currentTotalMin+(FAJR_Total_Min)
        let after_ISHA_hours= Math.floor(result/60)
        let after_ISHA_Min= Math.floor(result%60)
        let final_result=after_ISHA_hours+"h"+":"+ after_ISHA_Min+"m"    
         tableTr.innerHTML+=`
         <tr>
         <td colspan="5" style="text-align:center;">Tomorrow FAJR NAMAZ Remaining Time ${final_result}</td>
         </tr>
         `
    }
        
    })
    .catch((error)=>{
        console.log(error)
    })
 
   
        
  },2000)
}
     
})
     
        