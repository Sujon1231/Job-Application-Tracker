const jobs = [
    {
        id: 1,
        company: "Mobille First Corp",
        position: "React Native Developer",
        location: "Remote",
        type: "Full-time",
        salary: "$130,000 - $175,000",
        description: "Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.",
        status: "NOT APPLIED"
    },
    {
        id: 2,
        company: "WebFlow Agency",
        position: "Web Designer & Developer",
        location: "Los Angeles, CA",
        type: "Part-time",
        salary: "$80,000 - $120,000",
        description: "Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.",
        status: "NOT APPLIED"
    },
    {
        id: 3,
        company: "DataViz Solutions",
        position: "Data Visualization Specialist",
        location: "Remote",
        type: "Full-time",
        salary: "$130,000 - $175,000",
        description: "Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.",
        status: "NOT APPLIED"
    },
    {
        id: 4,
        company: "CloudFirst Inc",
        position: "Backend Developer",
        location: "Seattle, WA",
        type: "Full-time",
        salary: "$140,000 - $190,000",
        description: "Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.",
        status: "NOT APPLIED"
    },
    {
        id: 5,
        company: "Innovation Labs",
        position: "UI/UX Engineer",
        location: "Austin, TX",
        type: "Full-time",
        salary: "$110,000 - $150,000",
        description: "Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.",
        status: "NOT APPLIED"
    },
    {
        id: 6,
        company: "MegaCorp Solutions",
        position: "JavaScript Developer",
        location: "New York, NY",
        type: "Full-time",
        salary: "$130,000 - $170,00",
        description: "Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.",
        status: "NOT APPLIED"
    },
    {
        id: 7,
        company: "StartupXYZ",
        position: "Full Stack Engineer",
        location: "Remote",
        type: "Full-time",
        salary: "$120,000 - $160,000",
        description: "Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.",
        status: "NOT APPLIED"
    },
    {
        id: 8,
        company: "TechCorp Industries",
        position: "Senior Frontend Developer",
        location: "San Francisco, CA",
        type: "Full-time",
        salary: "$130,000 - $175,000",
        description: "We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.",
        status: "NOT APPLIED"
    },
]

const jobList = document.getElementById('job-list');

const totalCount = document.getElementById('total-count');

const interviewCount = document.getElementById('interview-count');

const rejectedCount = document.getElementById('rejected-count');

const availableJobCount = document.getElementById('available-job-count');

const emptyMessage = document.getElementById('empty-message');

const tabAll = document.getElementById('tab-all');
const tabInterview = document.getElementById('tab-interview');
const tabRejected = document.getElementById('tab-rejected');



function renderJobs(jobArray) {

    jobList.innerHTML = "";

    if (jobArray.length === 0) {
        emptyMessage.classList.remove("hidden");
    } else {
        emptyMessage.classList.add("hidden");
    }

    jobArray.forEach(job => {

        const card = document.createElement("div");

        card.className = "relative bg-white rounded-[8px] p-[20px] border border-[#F1F2F4] shadow-sm";

        let statusColor = "bg-[#EEF4FF] text-[#1E3A8A]";

        if (job.status === "INTERVIEW") {
            statusColor = "bg-[#ECFDF5] text-[#10B981]";
        }
        else if (job.status === "REJECTED") {
            statusColor = "bg-[#FEF2F2] text-[#EF4444]";
        }

        card.innerHTML = `
            <button data-action="delete" data-id="${job.id}"
                class="border-2 border-[#F1F2F4] hover:border-red-200 hover:bg-red-100 py-2 px-[9.60px] rounded-full text-[#64748B] hover:text-red-400 absolute top-6 right-6">
                <i class="fa-regular fa-trash-can bg-transparent"></i>
            </button>

            <h2 class="text-[18px] font-semibold text-[#002C5C] bg-white">
                ${job.company}
            </h2>

            <p class="text-[14px] text-[#64748B] bg-white">
                ${job.position}
            </p>

            <p class="text-[14px] text-[#64748B] mt-4 bg-white">
                ${job.location} • ${job.type} • ${job.salary}
            </p>

            <div id="" class="mt-4 bg-white ">
                <span class="px-3 py-2 rounded font-medium text-[14px] ${statusColor} bg-white">
                    ${job.status}
                </span>
            </div>

            <p class="text-[14px] text-[#64748B] mt-4 bg-white">
                ${job.description}
            </p>

            <div class="flex gap-3 mt-4 bg-white">

                <button data-action="interview" data-id="${job.id}"
                    class="bg-white border border-[#10B981] text-[#10B981] hover:bg-[#ECFDF5] font-medium text-[14px] px-4 py-2 rounded-[6px]">
                    INTERVIEW
                </button>

                <button data-action="rejected" data-id="${job.id}"
                    class="bg-white border border-[#EF4444] text-[#EF4444] hover:bg-[#FEF2F2] font-medium text-[14px] px-4 py-2 rounded-[6px]">
                    REJECTED
                </button>

            </div>
        `;

        jobList.appendChild(card);
    });

    availableJobCount.innerText = `${jobArray.length} jobs`;
}


function updateCounts() {

    const total = jobs.length;

    const interview = jobs.filter(job =>
        job.status === "INTERVIEW"
    ).length;

    const rejected = jobs.filter(job =>
        job.status === "REJECTED"
    ).length;

    totalCount.innerText = total;
    interviewCount.innerText = interview;
    rejectedCount.innerText = rejected;
}



let currentTab = "all";

function filterJobs() {

    let filteredJobs = [];

    if (currentTab === "all") {
        filteredJobs = jobs;
    }

    else if (currentTab === "interview") {
        filteredJobs = jobs.filter(job =>
            job.status === "INTERVIEW"
        );
    }

    else if (currentTab === "rejected") {
        filteredJobs = jobs.filter(job =>
            job.status === "REJECTED"
        );
    }

    renderJobs(filteredJobs);

    // Active tab design
    const tabs = [tabAll, tabInterview, tabRejected];

    tabs.forEach(tab => {
        tab.classList.remove("bg-[#3B82F6]", "text-white");
        tab.classList.add("bg-white", "text-[#64748B]");
    });

    let activeTab = tabAll;

    if (currentTab === "interview") {
        activeTab = tabInterview;
    }
    else if (currentTab === "rejected") {
        activeTab = tabRejected;
    }

    activeTab.classList.remove("bg-white", "text-[#64748B]");
    activeTab.classList.add("bg-[#3B82F6]", "text-white");
}




tabAll.addEventListener("click", function () {
    currentTab = "all";
    filterJobs();
    
});

tabInterview.addEventListener("click", function () {
    currentTab = "interview";
    filterJobs();
});

tabRejected.addEventListener("click", function () {
    currentTab = "rejected";
    filterJobs();
});


jobList.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    // Interview Button
    if (action === "interview") {

        const selectedJob = jobs.find(job => job.id === id);

        if (selectedJob) {
            selectedJob.status = "INTERVIEW";

        }
    }

    // Rejected Button
    else if (action === "rejected") {

        const selectedJob = jobs.find(job => job.id === id);

        if (selectedJob) {
            selectedJob.status = "REJECTED";
        }
    }

    // Delete Button
    else if (action === "delete") {

        const index = jobs.findIndex(job => job.id === id);

        if (index !== -1) {
            jobs.splice(index, 1);
        }
    }

    updateCounts();
    filterJobs();

});

