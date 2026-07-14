const Nform = document.getElementById("Nform");
const title = document.getElementById("N-title");
const description = document.getElementById("N-description")
const Notesli = document.getElementById("noteslist")

let notes = []
try {
    notes = JSON.parse(localStorage.getItem("notes")) || [];
} catch (error) {
    console.log("SOMETHING WENT WRONG");
}
UpdateNotes()

Nform.addEventListener("submit", addnotes);
function addnotes(e){
    e.preventDefault();
    
    const notestext = title.value.trim();
    const notesdes = description.value.trim();

    notes.push({
        id: Date.now(),
        title: notestext,
        description: notesdes
    });
    localStorage.setItem("notes",JSON.stringify(notes));
    UpdateNotes()
    Nform.reset()
}
function createNotes(notes){
    const li = document.createElement("li");
    li.classList.add("notes")

    li.innerHTML = `
    <h3>${notes.title}</h3>
    <p>${notes.description}</p>
    <button class="edit-btn" id="editbtn" onclick="editnote(${notes.id})"><i class="fa-solid fa-pen-to-square"></i></button>
    <button class="del-btn" id="delbtn" onclick="delnote(${notes.id})"><i class="fa-solid fa-trash"></i></button>
    
    `;
    return li;
}
function UpdateNotes() {
    Notesli.innerHTML= ""
    const sortnotes = [...notes].reverse()

    sortnotes.forEach((notes)=>{
        const Utask = createNotes(notes)
        Notesli.appendChild(Utask);
    })
}
function delnote(id) {
    notes = notes.filter(Notesli => Notesli.id !== id)
    localStorage.setItem("notes", JSON.stringify(notes))
    UpdateNotes()
}
function editnote(id) {
    const note = notes.find(note => note.id === id);
    const newtask = prompt("Edit your Notes", note.description)
    if(newtask && newtask.trim() !== ""){
        note.description = newtask.trim()
    }
   
    // const span = li.firstElementChild;
    // const input = document.createElement("input");
    // input.type = "text";
    // input.value = span.textContent;
    // li.insertBefore(input,span);
    // li.removeChild(span)
    // const editbtn = document.getElementById("editbtn");
    // editbtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';



    localStorage.setItem("notes", JSON.stringify(notes))
    UpdateNotes()
}