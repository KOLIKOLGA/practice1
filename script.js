let employees = [
	{name: 'employee1', age: 30, salary: 400},
	{name: 'employee2', age: 31, salary: 500},
	{name: 'employee3', age: 32, salary: 600},
];

let parent = document.querySelector('#parent');
let addForm = document.querySelector('#addForm');
let nameInput = document.querySelector('#nameInput');
let ageInput = document.querySelector('#ageInput');
let salaryInput = document.querySelector('#salaryInput')
let inputs = document.querySelectorAll('input')

function renderList(){
    parent.innerHTML = '';
    
 employees.forEach((employee, index) =>{
    console.log(employees[index])
	let li = document.createElement('li');
     li.dataset.index = index;

    let fields = ['name', 'age', 'salary'];
    fields.forEach(field =>{
        let span = document.createElement('span');
        span.textContent = employee[field];
        span.dataset.field = field;
        li.appendChild(span);
    });

    
    let deleteSpan = document.createElement('a');
    deleteSpan.href = ''
    deleteSpan.textContent = 'DELETE';
   
    deleteSpan.addEventListener('click', function(event){
        event.preventDefault();
        li.remove();
        employees.splice(index, 1);
        renderList();  
    });
    li.appendChild(deleteSpan);
	
	parent.appendChild(li);
  });
}




parent.addEventListener('click', function(event){
    let span = event.target.closest('span');

    if(!span || span.querySelector('input')){
        return;
    };

    let li = span.closest('li');
    let index = [...parent.children].indexOf(li);
    let field = [...li.children].indexOf(span);
    let currentValue = span.textContent;

    let input = document.createElement('input');
    input.value = currentValue;
    span.textContent = '';
    span.appendChild(input);
    input.focus();

    function save(){
        employees[index][['name', 'age', 'salary'][field]] = input.value;
        span.textContent = input.value;
    }
    input.addEventListener('blur', save)

})

addForm.addEventListener('submit', (e)=> {
    e.preventDefault();
    let name = nameInput.value;
    let age = Number(ageInput.value);
    let salary = Number(salaryInput.value);

    employees.push({name, age, salary});

   for(let input of inputs){
    input.value = '';
   };

    renderList();


})
renderList()








