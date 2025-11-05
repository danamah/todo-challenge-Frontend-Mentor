/* ====================== index.js ====================== */

document.addEventListener("DOMContentLoaded", function () {
  // ---------- HTML Elemnts ----------
  var moonIcon = document.getElementById("moonIcon");
  var sunIcon = document.getElementById("sunIcon");
  var body = document.body;
  var addInput = document.getElementById("addTask");
  var tasksBox = document.getElementById("tasksContainer");

  var filterAll = document.getElementById("all");
  var filterActive = document.getElementById("active");
  var filterComplete = document.getElementById("complete");
  var clearBtn = document.getElementById("clearAll");
  var itemsLeftSpan = document.getElementById("itemsLeft");
  var headerBg = document.getElementById("headerBg");

  // ---------- variables ----------
  var STORAGE_KEY = "todoApp_tasks";
  var MODE_KEY = "todoApp_mode"; // dark / light
  var tasks = []; //  tasks list

  // &---------- 1. load data Funtion  ----------
  function loadData() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      tasks = JSON.parse(saved);
    } else {
      // *if the storage is empty
      tasks = [
        { id: 1, title: "complete js online course", completed: true },
        { id: 2, title: "Jog around the park 3x", completed: false },
        { id: 3, title: "10 minutes meditation", completed: false },
        { id: 4, title: "Read for 1 hour", completed: false },
        { id: 5, title: "Pick up groceries", completed: false },
        {
          id: 6,
          title: "Complete Todo App on Frontend Mentor",
          completed: false,
        },
      ];
    }
    applyMode(); // dark / light
    render(); // for display the tasks
  }

  // &---------- 2- save data in local storage----------
  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  //& ---------- 3. dark mode/ light mode function ----------
  function applyMode() {
    var mode = localStorage.getItem(MODE_KEY) || "dark";
    if (mode === "light") {
      body.classList.remove("dark-mode");
      body.classList.add("light-mode");
      moonIcon.classList.add("d-none");
      sunIcon.classList.remove("d-none");
      addInput.classList.add("light-card", "light");
      addInput.classList.remove("dark-card", "dark");
      tasksBox.classList.add("light-tasks");
      tasksBox.classList.remove("dark-tasks");
      addInput.classList.add("light-focus");
      addInput.classList.remove("dark-focus");
      headerBg.style.backgroundImage = 'url("../images/bg-desktop-dark.jpg")';
    } else {
      body.classList.remove("light-mode");
      body.classList.add("dark-mode");
      moonIcon.classList.remove("d-none");
      sunIcon.classList.add("d-none");
      addInput.classList.add("dark-card", "dark");
      addInput.classList.remove("light-card", "light");
      tasksBox.classList.add("dark-tasks");
      tasksBox.classList.remove("light-tasks");
      addInput.classList.remove("light-focus");
      addInput.classList.add("dark-focus");
      headerBg.style.backgroundImage = 'url("../images/bg-desktop-light.jpg")';
    }
  }

  //changing modes
  moonIcon.addEventListener("click", function () {
    localStorage.setItem(MODE_KEY, "light");
    applyMode();
  });
  sunIcon.addEventListener("click", function () {
    localStorage.setItem(MODE_KEY, "dark");
    applyMode();
  });

  //& ---------- 4. create TaskElemtn function----------
  //   function createTaskElement(task) {
  //     var div = document.createElement("div");
  //     div.className = "task d-flex justify-content-between align-items-center";
  //     div.dataset.id = task.id;

  //     // *---- left side in check box ----
  //     var left = tasks.filter(function (t) {
  //       return !t.completed;
  //     }).length;
  //     itemsLeftSpan.textContent = left;

  //     var checkBtn = document.createElement("button");
  //     checkBtn.className = "checkTask " + (task.completed ? "done" : "non-done");

  //     var img = document.createElement("img");
  //     img.src = "./images/icon-check.svg";
  //     img.className = task.completed ? "d-block" : "d-none";
  //     checkBtn.appendChild(img);
  //     left.appendChild(checkBtn);

  //     var p = document.createElement("p");
  //     p.textContent = task.title;
  //     //* line through if the task completed
  //     if (task.completed) {
  //       p.className = body.classList.contains("dark-mode")
  //         ? "check-dark"
  //         : "check-light";
  //     }
  //     left.appendChild(p);

  //     // ---- right side for check box for delete task ----
  //     var right = document.createElement("div");
  //     right.className = "right-side";

  //     var crossBtn = document.createElement("button");
  //     crossBtn.className = "crossBtn";
  //     var crossImg = document.createElement("img");
  //     crossImg.src = "./images/icon-cross.svg";
  //     crossBtn.appendChild(crossImg);
  //     right.appendChild(crossBtn);

  //     div.appendChild(left);
  //     div.appendChild(right);
  //     return div;
  //   }
  function createTaskElement(task) {
    var taskDiv = document.createElement("div");
    taskDiv.className =
      "task d-flex justify-content-between align-items-center";
    taskDiv.dataset.id = task.id;

    // ---- left side: checkbox + text ----
    var leftDiv = document.createElement("div");
    leftDiv.className = "left-side d-flex align-items-center gap-2";

    var checkBtn = document.createElement("button");
    checkBtn.className = "checkTask " + (task.completed ? "done" : "non-done");

    var img = document.createElement("img");
    img.src = "./images/icon-check.svg";
    img.className = task.completed ? "d-block" : "d-none";
    checkBtn.appendChild(img);

    var p = document.createElement("p");
    p.textContent = task.title;
    if (task.completed) {
      p.className = body.classList.contains("dark-mode")
        ? "check-dark"
        : "check-light";
    }

    // add element to leftDiv
    leftDiv.appendChild(checkBtn);
    leftDiv.appendChild(p);

    // ---- right side: delete ----
    var rightDiv = document.createElement("div");
    rightDiv.className = "right-side";

    var crossBtn = document.createElement("button");
    crossBtn.className = "crossBtn";
    var crossImg = document.createElement("img");
    crossImg.src = "./images/icon-cross.svg";
    crossBtn.appendChild(crossImg);
    rightDiv.appendChild(crossBtn);

    //  add both side to the task
    taskDiv.appendChild(leftDiv);
    taskDiv.appendChild(rightDiv);

    return taskDiv;
  }

  // &---------- 5. display all tasks ----------
  function render(filter) {
    tasksBox.innerHTML = ""; //clear container
    var toShow = tasks;

    if (filter === "active") {
      toShow = tasks.filter(function (t) {
        return !t.completed;
      });
    } else if (filter === "completed") {
      toShow = tasks.filter(function (t) {
        return t.completed;
      });
    }

    for (var i = 0; i < toShow.length; i++) {
      tasksBox.appendChild(createTaskElement(toShow[i]));
    }

    // update number of tasks left
    var left = tasks.filter(function (t) {
      return !t.completed;
    }).length;
    itemsLeftSpan.textContent = left;

    // update active class on different buttons
    var filters = [filterAll, filterActive, filterComplete];
    for (var j = 0; j < filters.length; j++) {
      filters[j].classList.remove("active");
    }
    if (filter === "active") filterActive.classList.add("active");
    else if (filter === "completed") filterComplete.classList.add("active");
    else filterAll.classList.add("active");
  }

  // &---------- 6- add new task ----------
  addInput.addEventListener("keyup", function (e) {
    if (e.key === "Enter" && this.value.trim() !== "") {
      var newTask = {
        id: Date.now(),
        title: this.value.trim(),
        completed: false,
      };
      tasks.push(newTask);
      saveData();
      render();
      this.value = "";
    }
  });

  // &---------- 7. (delegation) ----------
  tasksBox.addEventListener("click", function (e) {
    var target = e.target;
    var taskDiv = target.closest(".task");
    if (!taskDiv) return;
    var id = parseInt(taskDiv.dataset.id);

    // ----- delete -----
    if (target.closest(".crossBtn")) {
      tasks = tasks.filter(function (t) {
        return t.id !== id;
      });
      saveData();
      render();
      return;
    }

    // -----  done or non-done -----
    if (target.closest(".checkTask")) {
      var task = tasks.find(function (t) {
        return t.id === id;
      });
      if (task) {
        task.completed = !task.completed;
        saveData();
        render();
      }
      return;
    }
  });

  // &---------- 8. filters ----------
  filterAll.addEventListener("click", function () {
    render("all");
  });
  filterActive.addEventListener("click", function () {
    render("active");
  });
  filterComplete.addEventListener("click", function () {
    render("completed");
  });

  // &---------- 9. delete done tasks  ----------
  clearBtn.addEventListener("click", function () {
    tasks = tasks.filter(function (t) {
      return !t.completed;
    });
    saveData();
    render();
  });

  // &---------- 10. start the prog  ----------
  loadData();
});
