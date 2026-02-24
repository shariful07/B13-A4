let interviewList = [];
let rejectedList = []
let currentStatus = 'all'

let total = document.getElementById('total');
let totalJobs = document.getElementById('totalJobs')
let interviewCount = document.getElementById('interviewCount')
let rejectedCount = document.getElementById('rejectedCount');

const allFilterBtn = document.getElementById('all-filter-btn')
const interviewFilterBtn = document.getElementById('interview-filter-btn')
const rejectedFilterBtn = document.getElementById('rejected-filter-btn')

const allCardSection = document.getElementById('allCards');
const mainContainer = document.querySelector('main')
const filterSection = document.getElementById('filtered-section')


function calculateCount() {
    total.innerText = allCardSection.children.length
    interviewCount.innerText = interviewList.length
    rejectedCount.innerText = rejectedList.length
    totalJobs.innerText = total.innerText + ' Jobs';
    if (currentStatus === 'all-filter-btn') {
        totalJobs.innerText = total.innerText + ' Jobs';
    }
    else if (currentStatus === 'interview-filter-btn') {
        totalJobs.innerText = interviewCount.innerText + ' of ' + total.innerText + ' Jobs';
    }
    else if (currentStatus === 'rejected-filter-btn') {
        totalJobs.innerText = rejectedCount.innerText + ' of ' + total.innerText + ' Jobs';
    }
}

calculateCount()

function toggleStyle(id) {
    allFilterBtn.classList.add('bg-white', 'text-[#64748B]')
    interviewFilterBtn.classList.add('bg-white', 'text-[#64748B]')
    rejectedFilterBtn.classList.add('bg-white', 'text-[#64748B]')

    allFilterBtn.classList.remove('bg-[#3B82F6]', 'text-white')
    interviewFilterBtn.classList.remove('bg-[#3B82F6]', 'text-white')
    rejectedFilterBtn.classList.remove('bg-[#3B82F6]', 'text-white')

    const selected = document.getElementById(id);
    currentStatus = id

    selected.classList.remove('bg-white', 'text-[#64748B]');
    selected.classList.add('bg-[#3B82F6]', 'text-white')

    if (id == 'interview-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden')
        renderInterview()
    }
    else if (id == 'all-filter-btn') {
        allCardSection.classList.remove('hidden');
        filterSection.classList.add('hidden')
    }
    else if (id == 'rejected-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden')
        renderRejected()
    }
    calculateCount()
}

mainContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('interview-btn')) {
        const parentNode = e.target.parentNode.parentNode;
        const companyName = parentNode.querySelector('.company-name').innerText;
        const position = parentNode.querySelector('.position').innerText;
        const location = parentNode.querySelector('.location').innerText;
        const type = parentNode.querySelector('.type').innerText;
        const salary = parentNode.querySelector('.salary').innerText;
        const description = parentNode.querySelector('.description').innerText;
        const status = parentNode.querySelector('.btn-sts').innerText;

        parentNode.querySelector('.btn-sts').innerText = 'Interview'

        const cardInfo = {
            companyName,
            position,
            location,
            type,
            salary,
            description,
            status: 'Interview'
        }
        const interviewExist = interviewList.find(item => item.companyName == cardInfo.companyName);

        if (!interviewExist) {
            interviewList.push(cardInfo);
        }

        rejectedList = rejectedList.filter(item => item.companyName != cardInfo.companyName)
        if (currentStatus == 'rejected-filter-btn') {
            renderRejected()
        }

        calculateCount()
    }
    else if (e.target.classList.contains('rejected-btn')) {
        const parentNode = e.target.parentNode.parentNode;
        const companyName = parentNode.querySelector('.company-name').innerText;
        const position = parentNode.querySelector('.position').innerText;
        const location = parentNode.querySelector('.location').innerText;
        const type = parentNode.querySelector('.type').innerText;
        const salary = parentNode.querySelector('.salary').innerText;
        const description = parentNode.querySelector('.description').innerText;
        const status = parentNode.querySelector('.btn-sts').innerText;

        parentNode.querySelector('.btn-sts').innerText = 'Rejected'

        const cardInfo = {
            companyName,
            position,
            location,
            type,
            salary,
            description,
            status: 'Rejected'
        }
        const rejectedExist = rejectedList.find(item => item.companyName == cardInfo.companyName);



        if (!rejectedExist) {
            rejectedList.push(cardInfo);
        }
        interviewList = interviewList.filter(item => item.companyName != cardInfo.companyName)
        if (currentStatus == 'interview-filter-btn') {
            renderInterview()
        }
        else if (currentStatus == 'rejected-filter-btn') {
            renderRejected()
        }
        calculateCount()
    }
    else if (e.target.classList.contains('delete-btn')) {
        const card = e.target.parentNode.parentNode.parentNode.parentNode;
        const companyName = card.querySelector('.company-name').innerText;
        interviewList = interviewList.filter(item => item.companyName != companyName);
        rejectedList = rejectedList.filter(item => item.companyName != companyName);
 
        const allCards = allCardSection.querySelectorAll('.card');
        for (const c of allCards) {
            if (c.querySelector('.company-name').innerText === companyName) {
                c.remove();
            }
        }
        card.remove();
        calculateCount();
    }
})

function renderInterview() {
    filterSection.innerHTML = '';
    if (interviewList.length === 0) {
        renderNoJobs();
        return;
    }
    for (const item of interviewList) {
        const div = document.createElement('div');
        div.className = 'card bg-white border border-[#E6E7E9] rounded-lg mb-4';
        div.innerHTML = `
           <div class="flex justify-between p-5">
                        <div>
                            <h3 class="company-name card-title text-xl text-[#002C5C] mb-2">${item.companyName}</h3>
                            <p class="position text-sm text-[#64748B] mb-3">${item.position}</p>
                            <p class="text-sm text-[#64748B] mb-3">
                                <span class="location">${item.location}</span> •
                                <span class="type">${item.type}</span> •
                                <span class="salary">${item.salary}</span>
                            </p>
                            <p class="btn bg-[#EEF4FF] uppercase mb-3 btn-sts">${item.status}</p>
                            <p class="description text-sm text-[#64748B] mb-3">${item.description}</p>
                            <div class="flex gap-2">
                                <button class="interview-btn btn btn-outline btn-accent uppercase">Interview</button>
                                <button class="rejected-btn btn btn-outline btn-error uppercase">Rejected</button>
                            </div>
                        </div>
                        <div>
                            <button class="delete-btn cursor-pointer">
                                <img class="delete-btn" src="./images/delete.png" alt="Delete">
                            </button>
                        </div>
                    </div>
        `;
        filterSection.appendChild(div);
    };
}
function renderRejected() {
    filterSection.innerHTML = '';
    if (rejectedList.length === 0) {
        renderNoJobs();
        return;
    }
    for (const item of rejectedList) {
        const div = document.createElement('div');
        div.className = 'card bg-white border border-[#E6E7E9] rounded-lg mb-4';
        div.innerHTML = `
           <div class="flex justify-between p-5">
                        <div>
                            <h3 class="company-name card-title text-xl text-[#002C5C] mb-2">${item.companyName}</h3>
                            <p class="position text-sm text-[#64748B] mb-3">${item.position}</p>
                            <p class="text-sm text-[#64748B] mb-3">
                                <span class="location">${item.location}</span> •
                                <span class="type">${item.type}</span> •
                                <span class="salary">${item.salary}</span>
                            </p>
                            <p class="btn bg-[#EEF4FF] uppercase mb-3 btn-sts">${item.status}</p>
                            <p class="description text-sm text-[#64748B] mb-3">${item.description}</p>
                            <div class="flex gap-2">
                                <button class="interview-btn btn btn-outline btn-accent uppercase">Interview</button>
                                <button class="rejected-btn btn btn-outline btn-error uppercase">Rejected</button>
                            </div>
                        </div>
                        <div>
                            <button class="delete-btn cursor-pointer">
                                <img class="delete-btn" src="./images/delete.png" alt="Delete">
                            </button>
                        </div>
                    </div>
        `;
        filterSection.appendChild(div);
    };
}

function renderNoJobs() {
    filterSection.innerHTML = `
        <div class="bg-white border border-[#E6E7E9] rounded-lg py-16 px-10 text-center flex flex-col justify-center items-center">
            <span class="mb-3"><img src="./images/file.png" alt=""></span>
            <h3 class="card-title text-xl text-[#002C5C] mb-2">No jobs available</h3>
            <p>Check back soon for new job opportunities</p>
        </div>
    `;
}

