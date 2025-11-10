let u=document.querySelector("#nameInput"),e=document.querySelector("#surnameInput"),t=document.querySelector("#phoneInput"),n=document.querySelector("#emailInput"),l=document.querySelector(".addContactBtn"),a=document.querySelector(".contactList"),c=JSON.parse(localStorage.getItem("contacts"))||[];function o(){localStorage.setItem("contacts",JSON.stringify(c))}function r(){a.innerHTML="",c.forEach((l,i)=>{let m=document.createElement("li");m.innerHTML=`
      <p>\u{406}\u{43C}'\u{44F} \u{43A}\u{43E}\u{43D}\u{442}\u{430}\u{43A}\u{442}\u{430}: ${l.name}</p>
      <p>\u{41F}\u{440}\u{456}\u{437}\u{432}\u{438}\u{449}\u{435} \u{43A}\u{43E}\u{43D}\u{442}\u{430}\u{43A}\u{442}\u{430}: ${l.surname}</p>
      <p>\u{41D}\u{43E}\u{43C}\u{435}\u{440} \u{442}\u{435}\u{43B}\u{435}\u{444}\u{43E}\u{43D}\u{443} \u{43A}\u{43E}\u{43D}\u{442}\u{430}\u{43A}\u{442}\u{430}: ${l.phone}</p>
      <p>Email \u{43A}\u{43E}\u{43D}\u{442}\u{430}\u{43A}\u{442}\u{430}: ${l.email}</p>
      <button class="editBtn">\u{420}\u{435}\u{434}\u{430}\u{433}\u{443}\u{432}\u{430}\u{442}\u{438}</button>
      <button class="deleteBtn">\u{412}\u{438}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{438}</button>
    `,a.appendChild(m),m.querySelector(".deleteBtn").addEventListener("click",()=>{c.splice(i,1),o(),r()}),m.querySelector(".editBtn").addEventListener("click",()=>{u.value=l.name,e.value=l.surname,t.value=l.phone,n.value=l.email,c.splice(i,1),o(),r()})})}l.addEventListener("click",()=>{if(!u.value||!e.value||!t.value||!n.value)return;let l={name:u.value,surname:e.value,phone:t.value,email:n.value};c.push(l),o(),r(),u.value="",e.value="",t.value="",n.value=""}),r();
//# sourceMappingURL=JS-4_HW-9.18460fec.js.map
