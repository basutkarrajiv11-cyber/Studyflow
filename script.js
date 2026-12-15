
// Display today's date

const today = new Date();

document.getElementById("today").textContent =
    today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// Load saved assignments

let assignments = JSON.parse(
    localStorage.getItem("studyflowAssignments") || "[]"
);

// Add assignment

function addAssignment() {

    const name = document.getElementById("assignmentName").value.trim();

    const subject = document.getElementById("subjectName").value.trim();

    const deadline = document.getElementById("deadline").value;

    if (!name || !subject || !deadline) {
        alert("Please fill all the fields!");
        return;
    }

    assignments.push({
        id: Date.now(),
        name: name,
        subject: subject,
        deadline: deadline,
        completed: false
    });

    saveAssignments();

    document.getElementById("assignmentName").value = "";
    document.getElementById("subjectName").value = "";
    document.getElementById("deadline").value = "";
}

// Save assignments

function saveAssignments() {

    localStorage.setItem(
        "studyflowAssignments",
        JSON.stringify(assignments)
    );

    displayAssignments();
    updateStatistics();
    displayAssignments();
    updateStatistics();
    displayAnalytics();
}

// Display assignments

function displayAssignments() {

    const list = document.getElementById("assignmentList");

    list.innerHTML = "";

    assignments.forEach((task) => {

        const item = document.createElement("div");

        item.className = "assignment-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        const details = document.createElement("div");
        details.className = "assignment-details";

        const title = document.createElement("h3");
        title.textContent = task.name;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + task.subject;

        const date = document.createElement("p");
        date.textContent = "Deadline: " + task.deadline;

        details.append(title, subject, date);

        const actions = document.createElement("div");
        actions.className = "assignment-actions";

        const complete = document.createElement("button");
        complete.className = "complete-btn";
        complete.textContent = task.completed ? "Undo" : "Complete";
        complete.addEventListener("click", () => {
            toggleAssignment(task.id);
        });

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";
        remove.addEventListener("click", () => {
            deleteAssignment(task.id);
        });

        actions.append(complete, remove);
        item.append(details, actions);

        list.appendChild(item);
    });
}

// Complete or undo assignment

function toggleAssignment(id) {

    assignments = assignments.map(task => {

        if (task.id === id) {

            const completed = !task.completed;

            return {
                ...task,
                completed: completed,
                completedAt: completed
                    ? new Date().toISOString()
                    : null
            };
        }

        return task;
    });

    saveAssignments();
}

// Delete assignment

function deleteAssignment(id) {

    assignments = assignments.filter(
        task => task.id !== id
    );

    saveAssignments();
}

// Update dashboard statistics

function updateStatistics() {

    const total = assignments.length;

    const completed = assignments.filter(
        task => task.completed
    ).length;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("productivity").textContent =
        percentage + "%";
}

// Load saved data when app opens

displayAssignments();
updateStatistics();

// Load saved timetable

let schedules = JSON.parse(
    localStorage.getItem("studyflowSchedules") || "[]"
);

// Add schedule

function addSchedule() {

    const activity = document.getElementById("activityName").value.trim();

    const start = document.getElementById("startTime").value;

    const end = document.getElementById("endTime").value;

    const type = document.getElementById("activityType").value;

    if (!activity || !start || !end) {
        alert("Please fill all fields!");
        return;
    }

    if (end <= start) {
        alert("End time must be after start time!");
        return;
    }

    schedules.push({
        id: Date.now(),
        activity: activity,
        start: start,
        end: end,
        type: type
    });

    saveSchedules();

    document.getElementById("activityName").value = "";
    document.getElementById("startTime").value = "";
    document.getElementById("endTime").value = "";
}

// Save timetable

function saveSchedules() {

    localStorage.setItem(
        "studyflowSchedules",
        JSON.stringify(schedules)
    );

    displaySchedules();
    displaySchedules();
    displayAnalytics();
}

// Display timetable

function displaySchedules() {

    const list = document.getElementById("scheduleList");

    list.innerHTML = "";

    const sortedSchedules = [...schedules].sort(
        (a, b) => a.start.localeCompare(b.start)
    );

    sortedSchedules.forEach(item => {

        const card = document.createElement("div");

        card.className = "schedule-item";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = item.activity;

        const time = document.createElement("p");
        time.textContent = item.start + " - " + item.end;

        const type = document.createElement("p");
        type.className = "activity-type";
        type.textContent = item.type;

        details.append(title, time, type);

        const remove = document.createElement("button");

        remove.textContent = "Delete";

        remove.addEventListener("click", () => {

            schedules = schedules.filter(
                schedule => schedule.id !== item.id
            );

            saveSchedules();

        });

        card.append(details, remove);

        list.appendChild(card);

    });
}

// Load saved timetable

displaySchedules();

// Load coding sessions

let codingSessions = JSON.parse(
    localStorage.getItem("studyflowCoding") || "[]"
);

// Add coding session

function addCodingSession() {

    const language = document.getElementById("language").value;

    const topic = document.getElementById("codingTopic").value.trim();

    const minutes = Number(
        document.getElementById("codingMinutes").value
    );

    if (!topic || !Number.isFinite(minutes) ||
        !Number.isInteger(minutes) || minutes <= 0) {

        alert("Enter a topic and a valid duration in whole minutes!");
        return;
    }

   codingSessions.push({
    id: Date.now(),
    language: language,
    topic: topic,
    minutes: minutes,
    date: new Date().toISOString()
});

    saveCodingSessions();

    document.getElementById("codingTopic").value = "";
    document.getElementById("codingMinutes").value = "";
}

// Save coding sessions

function saveCodingSessions() {

    localStorage.setItem(
        "studyflowCoding",
        JSON.stringify(codingSessions)
    );

    displayCodingSessions();
    displayCodingSessions();
    displayAnalytics();
}

// Display coding sessions

function displayCodingSessions() {

    const list = document.getElementById("codingList");

    list.innerHTML = "";

    codingSessions.forEach(session => {

        const item = document.createElement("div");

        item.className = "coding-item";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = session.language;

        const topic = document.createElement("p");
        topic.textContent = "Topic: " + session.topic;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + session.minutes + " minutes";

        details.append(title, topic, duration);

        const remove = document.createElement("button");

        remove.textContent = "Delete";

        remove.addEventListener("click", () => {

            codingSessions = codingSessions.filter(
                s => s.id !== session.id
            );

            saveCodingSessions();

        });

        item.append(details, remove);

        list.appendChild(item);

    });

    // Calculate total coding time

    const totalMinutes = codingSessions.reduce(
        (total, session) => total + session.minutes,
        0
    );

    const hours = Math.floor(totalMinutes / 60);

    const minutes = totalMinutes % 60;

    document.getElementById("totalCodingTime").textContent =
        hours + " hours " + minutes + " minutes";

    // Update dashboard

    document.querySelector("#coding .coding-summary h1");

}

// Load saved sessions

displayCodingSessions();

// Pomodoro Timer

let timerModes = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
};

// Save Custom Timer Settings

function saveTimerSettings() {

    const focus = Number(
        document.getElementById("focusDuration").value
    );

    const shortBreak = Number(
        document.getElementById("shortDuration").value
    );

    const longBreak = Number(
        document.getElementById("longDuration").value
    );

    // Validate durations
    if (
        !Number.isInteger(focus) || focus <= 0 ||
        !Number.isInteger(shortBreak) || shortBreak <= 0 ||
        !Number.isInteger(longBreak) || longBreak <= 0
    ) {
        alert("Please enter valid durations in whole minutes!");
        return;
    }

    // Update timer settings
    timerModes.focus = focus * 60;
    timerModes.short = shortBreak * 60;
    timerModes.long = longBreak * 60;

    // Save settings permanently
    localStorage.setItem(
        "studyflowTimerSettings",
        JSON.stringify(timerModes)
    );

    // Update display if timer is not running
    if (!isRunning) {
        timerSeconds = timerModes[currentMode];
        updateTimerDisplay();
    }

    document.getElementById("timerStatus").textContent =
        "Timer Settings Saved Successfully!";

    alert("Your Pomodoro settings have been saved!");
}
let currentMode = "focus";
let timerSeconds = timerModes.focus;
let timerInterval = null;
let isRunning = false;

let completedSessions = Number(
    localStorage.getItem("studyflowCompletedSessions") || 0
);

// Display timer

function updateTimerDisplay() {

    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;

    document.getElementById("timerDisplay").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    document.getElementById("sessionCount").textContent =
        completedSessions;
}

// Select timer mode

function setTimerMode(mode) {

    clearInterval(timerInterval);

    isRunning = false;
    currentMode = mode;
    timerSeconds = timerModes[mode];

    document.getElementById("timerStatus").textContent =
        mode === "focus" ? "Ready to Focus?" :
        mode === "short" ? "Time for a Short Break!" :
        "Time for a Long Break!";

    updateTimerDisplay();
}
// Load previously saved timer settings

const savedTimerSettings = JSON.parse(
    localStorage.getItem("studyflowTimerSettings") || "null"
);
if (savedTimerSettings) {
    timerModes = {
        focus: savedTimerSettings.focus,
        short: savedTimerSettings.short,
        long: savedTimerSettings.long
    };

    document.getElementById("focusDuration").value =
        timerModes.focus / 60;

    document.getElementById("shortDuration").value =
        timerModes.short / 60;

    document.getElementById("longDuration").value =
        timerModes.long / 60;
}

// Start timer

function startTimer() {

    if (isRunning) return;

    if (timerSeconds <= 0) {
        timerSeconds = timerModes[currentMode];
        updateTimerDisplay();
    }

    isRunning = true;

    document.getElementById("timerStatus").textContent =
        "Stay Focused!";

    timerInterval = setInterval(() => {

        timerSeconds--;

        updateTimerDisplay();

        if (timerSeconds <= 0) {
            finishTimer();
        }

    }, 1000);
}

// Pause timer

function pauseTimer() {

    clearInterval(timerInterval);
    isRunning = false;

    document.getElementById("timerStatus").textContent =
        "Timer Paused";
}

// Reset timer

function resetTimer() {

    clearInterval(timerInterval);
    isRunning = false;

    timerSeconds = timerModes[currentMode];

    document.getElementById("timerStatus").textContent =
        "Timer Reset";

    updateTimerDisplay();
}

// Finish timer

function finishTimer() {

    clearInterval(timerInterval);
    isRunning = false;

    if (currentMode === "focus") {

        completedSessions++;

        localStorage.setItem(
            "studyflowCompletedSessions",
            completedSessions
        );

        // Every fourth focus session gets a long break

        if (completedSessions % 4 === 0) {
            setTimerMode("long");
        } else {
            setTimerMode("short");
        }

        alert("Focus session completed! Time for a break.");

    } else {

        setTimerMode("focus");

        alert("Break completed! Ready for another focus session?");
    }

    updateTimerDisplay();
    displayAnalytics();
}

// Initial display

updateTimerDisplay();

// PROGRESS ANALYTICS

function displayAnalytics() {

    // Assignment statistics

    const total = assignments.length;

    const completed = assignments.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("analyticsTotal").textContent = total;

    document.getElementById("analyticsCompleted").textContent = completed;

    document.getElementById("analyticsPending").textContent = pending;

    document.getElementById("assignmentProgress").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% Completed";
        
    // Coding statistics

    const totalMinutes = codingSessions.reduce(
        (sum, session) => sum + session.minutes,
        0
    );

    document.getElementById("analyticsCoding").textContent =
        (totalMinutes / 60).toFixed(1) + "h";


    // Timetable statistics

    document.getElementById("analyticsActivities").textContent =
        schedules.length;


    // Focus sessions

    document.getElementById("analyticsSessions").textContent =
        completedSessions;


    // Language distribution

    const languageTotals = {};

    codingSessions.forEach(session => {

        languageTotals[session.language] =
            (languageTotals[session.language] || 0) +
            session.minutes;

    });

    const languageList =
        document.getElementById("languageAnalytics");

    languageList.innerHTML = "";

    const languages = Object.entries(languageTotals);

    const maxMinutes = Math.max(
        1,
        ...languages.map(item => item[1])
    );

    languages.forEach(([language, minutes]) => {

        const percentage =
            (minutes / maxMinutes) * 100;

        const row = document.createElement("div");

        row.className = "language-row";

        const label = document.createElement("p");

        label.textContent =
            language + " - " + minutes + " minutes";

        const bar = document.createElement("div");

        bar.className = "language-bar";

        const fill = document.createElement("div");

        fill.className = "language-fill";

        fill.style.width = percentage + "%";

        bar.appendChild(fill);

        row.append(label, bar);

        languageList.appendChild(row);

    });

}

// Display analytics when app opens

displayAnalytics();
displayWeeklyChart();

const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
    sidebar.classList.toggle("menu-open", !isExpanded);
});

document.querySelectorAll(".sidebar-menu a").forEach(link => {
    link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        sidebar.classList.remove("menu-open");
    });
});

function displayWeeklyChart() {

    const chart = document.getElementById("weeklyChart");

    chart.innerHTML = "";

    const today = new Date();
    const weekData = [];

    // Get the last 7 days
    for (let i = 6; i >= 0; i--) {

        const date = new Date(today);
        date.setDate(today.getDate() - i);

        const dateKey = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");

        const count = assignments.filter(task => {

            if (!task.completedAt) return false;

            const completedDate = new Date(task.completedAt);

            const completedKey = [
                completedDate.getFullYear(),
                String(completedDate.getMonth() + 1).padStart(2, "0"),
                String(completedDate.getDate()).padStart(2, "0")
            ].join("-");

            return completedKey === dateKey;

        }).length;

        weekData.push({
            day: date.toLocaleDateString("en-IN", {
                weekday: "short"
            }),
            count: count
        });
    }

    const maxCount = Math.max(
        1,
        ...weekData.map(item => item.count)
    );

    weekData.forEach(item => {

        const column = document.createElement("div");
        column.className = "day-column";

        const number = document.createElement("small");
        number.textContent = item.count;

        const bar = document.createElement("div");
        bar.className = "day-bar";

        bar.style.height =
            (item.count / maxCount * 100) + "%";

        const label = document.createElement("span");
        label.textContent = item.day;

        column.append(number, bar, label);

        chart.appendChild(column);
    });
}
