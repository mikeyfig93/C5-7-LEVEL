const go81=[
['8020','Aircraft Status'],
['8035','Active Jobs'],
['8071','Parts On Order'],
['9006','Order Parts'],
['9010','Close Jobs']
];

const fuel={
'ERR 0':'Open/Missing Tank Unit Assembly',
'ERR 1':'Tank Unit Leakage',
'ERR 2':'HI-Z Open or Shorted',
'ERR 8':'Indicator Fault',
'ERR 9':'Calibration Fault'
};

function updateTime(){
 const d=new Date();
 document.getElementById('zulu').innerText='Zulu: '+d.toUTCString();
 const start=new Date(Date.UTC(d.getUTCFullYear(),0,0));
 const diff=d-start;
 const day=Math.floor(diff/86400000);
 document.getElementById('julian').innerText='Julian Day: '+day;
}
setInterval(updateTime,1000);updateTime();

go81.forEach(x=>{
 let li=document.createElement('li');
 li.textContent=x[0]+' - '+x[1];
 document.getElementById('go81').appendChild(li);
});

document.getElementById('fuelInput').addEventListener('input',e=>{
 document.getElementById('fuelResult').innerText=fuel[e.target.value]||'';
});

function saveNotes(){localStorage.setItem('notes',notes.value);}
function saveTurnover(){localStorage.setItem('turnover',turnover.value);}
notes.value=localStorage.getItem('notes')||'';
turnover.value=localStorage.getItem('turnover')||'';
