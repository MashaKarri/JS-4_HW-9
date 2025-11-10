const nameInput = document.querySelector("#nameInput");
const surnameInput = document.querySelector("#surnameInput");
const phoneInput = document.querySelector("#phoneInput");
const emailInput = document.querySelector("#emailInput");
const addContactBtn = document.querySelector(".addContactBtn");
const contactList = document.querySelector(".contactList");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

function save() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function createLayoutContacts() {
  contactList.innerHTML = "";

  contacts.forEach((contact, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <p>Ім'я контакта: ${contact.name}</p>
      <p>Прізвище контакта: ${contact.surname}</p>
      <p>Номер телефону контакта: ${contact.phone}</p>
      <p>Email контакта: ${contact.email}</p>
      <button class="editBtn">Редагувати</button>
      <button class="deleteBtn">Видалити</button>
    `;
    contactList.appendChild(li);

    li.querySelector(".deleteBtn").addEventListener("click", () => {
      contacts.splice(index, 1);
      save();
      createLayoutContacts();
    });

    li.querySelector(".editBtn").addEventListener("click", () => {
      nameInput.value = contact.name;
      surnameInput.value = contact.surname;
      phoneInput.value = contact.phone;
      emailInput.value = contact.email;
      contacts.splice(index, 1);
      save();
      createLayoutContacts();
    });
  });
}

addContactBtn.addEventListener("click", () => {
  if (
    !nameInput.value ||
    !surnameInput.value ||
    !phoneInput.value ||
    !emailInput.value
  )
    return;

  const newContact = {
    name: nameInput.value,
    surname: surnameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
  };
  contacts.push(newContact);
  save();
  createLayoutContacts();

  nameInput.value = "";
  surnameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
});

createLayoutContacts();
