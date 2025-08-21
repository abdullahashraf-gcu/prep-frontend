export const validateEmail = (email)=>{
const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
return regex.test(email);
}

export const getInitials=(title)=> {
  if (!title) return "";

  return title
    .split(" ")             
    .filter(word => word)      
    .map(word => word[0])      
    .join("")                  
    .toUpperCase();            
}

