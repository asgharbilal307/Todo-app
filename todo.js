let arr=[];

function loadSavedTasks() {
    let savedData = localStorage.getItem('SaveResult');
    if (savedData) {
        let parsedData = JSON.parse(savedData);
        arr = parsedData.Tasks || [];
        ShowOnPage();
    }
}

loadSavedTasks();

function addTask()
{
    let todotask = document.querySelector('.entry');
    let dateInput = document.querySelector('.date-time');
    let task=todotask.value;
    let date = dateInput.value;

    if(!task)
    {
        alert('Please enter a task');
        return;
    }
    if(!date)
    {
        alert('Please enter a Date for your task');
        return;
    }
    console.log(task);
    arr.push({task: task, date: date});
    todotask.value='';
    dateInput.value='';
    ShowOnPage();
}

function ShowOnPage()
{
   let print =document.querySelector('.info');
   print.innerText ='';
   let endResult = '';
   for(let i =0 ;i<arr.length;i++)
   {
        endResult +=`
        <div class="task-item">
            <div class="task-content">
                <div class="task-text">${arr[i].task}</div>
                <div class="task-date">📅 ${arr[i].date}</div>
            </div>
            <button class="delete-item" onclick="RemoveQuery(${i})">Delete</button>
        </div>`;
        
   }

   print.innerHTML = endResult;
   
   let SaveResult = {
       Tasks: arr,
   };
   localStorage.setItem('SaveResult', JSON.stringify(SaveResult));
}

function RemoveQuery(index)
{
    arr.splice(index,1);
    ShowOnPage();
}
