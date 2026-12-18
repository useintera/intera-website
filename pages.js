// always open at the top after a refresh; in-page links still jump where they point
const toTop=()=>{if(window.atTop)scrollTo({top:0,behavior:'instant'})};toTop();addEventListener('load',toTop);
addEventListener('pageshow',e=>{if(e.persisted)toTop()});
// sky fades as the page scrolls
const sky=()=>document.documentElement.style.setProperty('--v',Math.min(.82,scrollY/480).toFixed(3));
addEventListener('scroll',sky,{passive:true});sky();
