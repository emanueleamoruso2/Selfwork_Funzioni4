function is_palindromo(stringa){
let stringa_SS=stringa.replace(/\W/g, '').split('');
let stringa_SS_rev=stringa_SS.reverse();
let reverse=stringa_SS_rev.join('');
stringa_SS=stringa.replace(/\W/g, '');
if(reverse==stringa_SS){
 return(true);
 }
else{
return(false);
}
}

console.log(is_palindromo('otto otto'));