// sky fades as the page scrolls
const sky=()=>document.documentElement.style.setProperty('--v',Math.min(.82,scrollY/480).toFixed(3));
addEventListener('scroll',sky,{passive:true});sky();
