export const getTime=()=>{
    let message=''
    let hours=new Date().getHours();
    if(hours<=11){
        message='Good Morning'
    }else if(hours<=18){
        message='Good Afternoon'
    }else if(hours<=24){
        message='Good Evening'
    }
    return message;
}