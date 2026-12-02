(async function(){
 const fmt=n=>n.toLocaleString('en-US');
 const d=await (await fetch('data.json')).json();
 document.getElementById('orders').textContent=fmt(d.orders);
 document.getElementById('days').textContent=fmt(d.days);
 document.getElementById('lunch').textContent=(100*d.lunch_orders/d.orders).toFixed(1)+'%';
 document.getElementById('peak').textContent=String(d.peak_hour).padStart(2,'0')+':00';
 const bars=document.getElementById('bars'), max=Math.max(...d.hours);
 for(let h=8;h<=19;h++){const wrapper=document.createElement('div');wrapper.className='bar-wrap';const bar=document.createElement('div');bar.className='bar'+(h===d.peak_hour?' highlight':'');bar.style.height=(d.hours[h]/max*100)+'%';bar.title=String(h).padStart(2,'0')+':00 — '+fmt(d.hours[h])+' transactions';const label=document.createElement('span');label.className='bar-label';label.textContent=String(h).padStart(2,'0');wrapper.append(bar,label);bars.append(wrapper)}
 // Same arrival timestamps and same single server in each scenario. Preorder allocation is deterministic and evenly spread.
 function simulate(share){let available=0,waits=[];d.arrivals.forEach((arrival,i)=>{const preorder=Math.floor((i+1)*share/100)>Math.floor(i*share/100);const start=Math.max(arrival,available);waits.push(start-arrival);available=start+(preorder?45:90)});waits.sort((a,b)=>a-b);return {mean:waits.reduce((a,b)=>a+b,0)/waits.length,p90:waits[Math.ceil(.9*waits.length)-1]}}
 function duration(s){return s<60?Math.round(s)+' sec':(s/60).toFixed(1)+' min'}
 function update(){const share=Number(document.getElementById('adoption').value),a=simulate(0),b=simulate(share);document.getElementById('shareLabel').textContent=share+'%';document.getElementById('baseWait').textContent=duration(a.mean);document.getElementById('newWait').textContent=duration(b.mean);document.getElementById('p90').textContent=duration(b.p90);document.getElementById('simOrders').textContent=fmt(d.busiest_orders)+' on '+d.busiest_day;const reduction=a.mean?100*(a.mean-b.mean)/a.mean:0;document.getElementById('reduction').textContent=reduction.toFixed(0)+'% lower modeled average wait in this scenario'}
 document.getElementById('adoption').addEventListener('input',update);update();
})().catch(()=>{document.getElementById('bars').textContent='Data unavailable. Please refresh the page.'});
