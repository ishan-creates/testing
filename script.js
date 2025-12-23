// Data for countries
const countriesData = [
    {
        id: "korea",
        name: "Korea",
        flag: "korea.png",
        title: "Study in Korea",
        description: "South Korea offers world-class education with cutting-edge technology, vibrant culture, and affordable tuition fees. Known for its academic excellence in STEM fields, Korea provides a unique blend of traditional heritage and modern innovation, making it an increasingly popular destination for international students.",
        benefits: [
            "World-class education with globally recognized degrees",
            "World-class STEM education with focus on technology and innovation",
            "Opportunities for research and innovation",
            "Post-study work opportunities (OPT for up to 3 years)",
            "Cultural diversity and international exposure"
        ],
        process: [
            "University selection and shortlisting",
            "Document preparation including academic transcripts and study plan",
            "Language profeciency proof korean TOPIK or English TOEFL/IELTS",
            "online application submission through university portals",
            "interview process if required by the university",
            "Admission acceptance and tution payment",
            "student visa (D-2)application at korean embassy",
            "pre departure orientation and accomodation arrangement"
        ],
        stats: [
            { value: "4,000+", label: "Universities" },
            { value: "1M+", label: "International Students" },
            { value: "90%", label: "Visa Success Rate" },
            { value: "$25K-70K", label: "Average Tuition/Year" }
        ]
    },
    {
        id: "uk",
        name: "United Kingdom",
        flag: "https://flagcdn.com/w320/gb.png",
        title: "Study in United Kingdom",
        description: "UK universities are globally recognized for their academic excellence and research facilities, with shorter degree programs compared to other countries. The UK offers a rich cultural experience and strong post-study work opportunities.",
        benefits: [
            "World-renowned universities with centuries of tradition",
            "Shorter duration programs (3-year bachelor's, 1-year master's)",
            "Strong research opportunities and funding",
            "Post-study work visa for 2 years (Graduate Route)",
            "Rich cultural heritage and diverse student community"
        ],
        process: [
            "University and course selection",
            "UCAS application preparation",
            "English proficiency test (IELTS/PTE)",
            "Student visa (Tier 4) application",
            "Pre-departure briefing and accommodation support"
        ],
        stats: [
            { value: "160+", label: "Universities" },
            { value: "500K+", label: "International Students" },
            { value: "95%", label: "Visa Success Rate" },
            { value: "£15K-35K", label: "Average Tuition/Year" }
        ]
    },
    {
        id: "canada",
        name: "Canada",
        flag: "https://flagcdn.com/w320/ca.png",
        title: "Study in Canada",
        description: "Canada is known for its high-quality education, affordable tuition fees, and welcoming environment for international students. Canadian degrees are globally recognized and provide excellent pathways to permanent residency.",
        benefits: [
            "High-quality education at affordable costs",
            "Safe, multicultural, and welcoming environment",
            "Opportunity to work while studying (20 hours/week)",
            "Post-graduation work permit (up to 3 years)",
            "Pathway to permanent residency"
        ],
        process: [
            "University/college selection",
            "Application submission with required documents",
            "English/French proficiency tests",
            "Study permit application",
            "Pre-arrival services and settlement support"
        ],
        stats: [
            { value: "200+", label: "Universities & Colleges" },
            { value: "642K+", label: "International Students" },
            { value: "92%", label: "Study Permit Success" },
            { value: "CAD$20K-40K", label: "Average Tuition/Year" }
        ]
    },
    {
        id: "australia",
        name: "Australia",
        flag: "https://flagcdn.com/w320/au.png",
        title: "Study in Australia",
        description: "Australia offers world-class education in a vibrant, multicultural environment. With its excellent quality of life, post-study work opportunities, and globally recognized qualifications, Australia is a top choice for international students.",
        benefits: [
            "World-class education with globally recognized qualifications",
            "Excellent quality of life and student support services",
            "Opportunity to work part-time (40 hours/fortnight)",
            "Post-study work visa (2-4 years depending on qualification)",
            "Pathway to permanent residency options"
        ],
        process: [
            "Course and institution selection",
            "Application and offer letter processing",
            "English proficiency test (IELTS/PTE/TOEFL)",
            "Student visa (subclass 500) application",
            "Pre-departure orientation and arrival assistance"
        ],
        stats: [
            { value: "43", label: "Universities" },
            { value: "700K+", label: "International Students" },
            { value: "94%", label: "Visa Success Rate" },
            { value: "AUD$25K-45K", label: "Average Tuition/Year" }
        ]
    },
    {
        id: "germany",
        name: "Germany",
        flag: "https://flagcdn.com/w320/de.png",
        title: "Study in Germany",
        description: "Germany is renowned for its tuition-free or low-cost education at public universities, exceptional engineering and technical programs, and strong economy. Most programs are taught in English, making it accessible to international students.",
        benefits: [
            "Tuition-free education at public universities",
            "World-class engineering and technical programs",
            "Strong economy with excellent job opportunities",
            "18-month post-study job seeker visa",
            "Central location for exploring Europe"
        ],
        process: [
            "University and program selection",
            "Application through Uni-Assist or directly",
            "German/English language proficiency proof",
            "Student visa and residence permit application",
            "Blocked account setup and health insurance"
        ],
        stats: [
            { value: "400+", label: "Higher Education Institutions" },
            { value: "350K+", label: "International Students" },
            { value: "88%", label: "Visa Success Rate" },
            { value: "€0-20K", label: "Average Tuition/Year" }
        ]
    },
    {
        id: "france",
        name: "France",
        flag: "https://flagcdn.com/w320/fr.png",
        title: "Study in France",
        description: "France is known for its prestigious Grandes Écoles, affordable tuition fees, and rich cultural heritage. With many programs taught in English and opportunities to learn French, France offers a unique study abroad experience.",
        benefits: [
            "Prestigious education system with Grandes Écoles",
            "Affordable tuition fees at public universities",
            "Rich cultural experience and heritage",
            "Post-study work visa for job search",
            "Opportunity to learn French, a global language"
        ],
        process: [
            "Campus France registration",
            "University application and admission",
            "French/English language proficiency",
            "Student visa application",
            "OFII registration upon arrival"
        ],
        stats: [
            { value: "3,500+", label: "Higher Education Institutions" },
            { value: "365K+", label: "International Students" },
            { value: "90%", label: "Visa Success Rate" },
            { value: "€2K-20K", label: "Average Tuition/Year" }
        ]
    }
];

// Data for services
const servicesData = [
    {
        id: "ielts",
        title: "IELTS Preparation",
        description: "The International English Language Testing System (IELTS) is the world's most popular English language proficiency test for higher education and global migration. It's accepted by over 11,000 organizations worldwide.",
        features: [
            "Comprehensive study materials and practice tests",
            "Expert instructors with proven track records",
            "Weekly mock tests with detailed feedback",
            "Focus on all four modules: Listening, Reading, Writing, and Speaking",
            "Flexible scheduling options (weekend, weekday, intensive courses)",
            "Personalized coaching for weak areas",
            "Test-taking strategies and time management techniques"
        ],
        formTitle: "Enroll for IELTS Preparation"
    },
    {
        id: "pte",
        title: "PTE Preparation",
        description: "The Pearson Test of English (PTE) Academic is a computer-based English language test accepted by universities, colleges, and governments around the world. It provides fast results, typically within 48 hours.",
        features: [
            "Computer-based test preparation with realistic practice",
            "Focus on speaking, writing, reading, and listening skills",
            "AI-based scoring familiarization",
            "Test strategies for each question type",
            "Regular mock tests with detailed performance analytics",
            "Personalized feedback and improvement plans",
            "Fast results orientation and test scheduling assistance"
        ],
        formTitle: "Enroll for PTE Preparation"
    },
    {
        id: "toefl",
        title: "TOEFL Preparation",
        description: "The Test of English as a Foreign Language (TOEFL) is a standardized test to measure the English language ability of non-native speakers wishing to enroll in English-speaking universities.",
        features: [
            "Comprehensive coverage of all test sections",
            "American English focus with authentic materials",
            "Integrated skills practice (reading, listening, speaking, writing)",
            "Test-taking strategies for computer-based format",
            "Regular full-length practice tests",
            "Speaking and writing evaluation with detailed feedback",
            "University score requirements guidance"
        ],
        formTitle: "Enroll for TOEFL Preparation"
    },
    {
        id: "sat",
        title: "SAT Preparation",
        description: "The SAT is a standardized test widely used for college admissions in the United States. It assesses mathematical, reading, and writing skills that are needed for academic success in college.",
        features: [
            "Comprehensive Math, Evidence-Based Reading, and Writing preparation",
            "Test strategies for each section",
            "Practice with official SAT question types",
            "Regular full-length practice tests with detailed analysis",
            "Focus on time management and test-taking techniques",
            "College admission score targeting",
            "Optional essay preparation and practice"
        ],
        formTitle: "Enroll for SAT Preparation"
    }
];

// Data for testimonials
const testimonialsData = {
    photo: [
        {
            id: 1,
            name: "Priya Sharma",
            university: "Stanford University, USA",
            text: "Thanks to Rise Up, I got admission to my dream university in the USA with a scholarship. Their guidance was invaluable throughout the process - from selecting the right universities to visa interview preparation.",
            photo: "https://randomuser.me/api/portraits/women/32.jpg"
        },
        {
            id: 2,
            name: "Raj Patel",
            university: "University of Cambridge, UK",
            text: "The IELTS preparation course was excellent. I scored 8.0 overall and got my UK visa approved in the first attempt. The personalized attention and mock tests really made the difference.",
            photo: "https://randomuser.me/api/portraits/men/54.jpg"
        },
        {
            id: 3,
            name: "Aisha Khan",
            university: "University of Toronto, Canada",
            text: "Rise Up helped me navigate the complex Canadian study permit process. Their expertise and attention to detail ensured my application was strong. Now I'm pursuing my master's in Computer Science at UofT!",
            photo: "https://randomuser.me/api/portraits/women/68.jpg"
        },
        {
            id: 4,
            name: "David Chen",
            university: "University of Melbourne, Australia",
            text: "I was struggling with PTE preparation until I joined Rise Up. Their structured approach and expert guidance helped me achieve a score of 85. The counselors were always available to answer my questions.",
            photo: "https://randomuser.me/api/portraits/men/32.jpg"
        }
    ],
    video: [
        {
            id: 1,
            name: "Sofia Rodriguez",
            university: "Harvard University, USA",
            text: "Watch my journey from doubt to acceptance at Harvard with Rise Up's guidance.",
            videoId: "JDmmimj7hpE" // Placeholder - replace with actual testimonial video IDs
        },
        {
            id: 2,
            name: "Arjun Mehta",
            university: "Imperial College London, UK",
            text: "How Rise Up's SAT preparation helped me secure a scholarship at Imperial College.",
            videoId: "Mkbm2PAmycc" // Placeholder - replace with actual testimonial video IDs
        },
        {
            id: 3,
            name: "Lina Kim",
            university: "University of British Columbia, Canada",
            text: "My experience with Rise Up's visa consultation services for Canada.",
            videoId: "P1xlaM6OMOE" // Placeholder - replace with actual testimonial video IDs
        }
    ],
    written: [
        {
            id: 1,
            name: "Michael Brown",
            university: "MIT, USA",
            text: "Rise Up Education Consultancy transformed my study abroad dream into reality. Their counselors provided exceptional guidance at every step - from shortlisting universities aligned with my career goals to perfecting my application essays. The mock visa interviews were particularly helpful in building my confidence. Today, I'm pursuing my PhD at MIT, and I couldn't have done it without their support.",
            initials: "MB"
        },
        {
            id: 2,
            name: "Ananya Desai",
            university: "University of Oxford, UK",
            text: "As a student with average grades, I was unsure about my chances at top UK universities. Rise Up's counselors helped me highlight my extracurricular achievements and write compelling personal statements. Their strategic approach resulted in offers from three Russell Group universities! The pre-departure orientation was incredibly useful in preparing me for life in the UK.",
            initials: "AD"
        },
        {
            id: 3,
            name: "Carlos Gomez",
            university: "University of Sydney, Australia",
            text: "The PTE preparation course at Rise Up was structured perfectly for working professionals like me. The flexible timings, focused sessions, and regular mock tests helped me achieve my target score while balancing a full-time job. Their visa assistance was thorough and efficient. I'm now happily settled in Sydney, pursuing my MBA.",
            initials: "CG"
        },
        {
            id: 4,
            name: "Yuki Tanaka",
            university: "ETH Zurich, Switzerland",
            text: "Applying to European universities from Asia seemed daunting until I found Rise Up. Their counselors had up-to-date information on application processes, deadlines, and requirements. The documentation support was meticulous, and they helped me secure a research assistantship along with my admission. I highly recommend their services to any student aiming for Europe.",
            initials: "YT"
        }
    ]
};

// Data for universities
const universitiesData = {
    korea: [
        {
            name: "KAIST",
            country: "South Korea",
            rank: "#1",
            location: "Daejeon,Yuseong District",
            programs: "120+",
            fees: "$35,000/year",
            popularPrograms: "Engineering,computer scrienc,Life Sciences,Physics"
        },
        {
            name: "Yonsei University",
            country: "South Korea",
            rank: "#2",
            location: "Seol,Seodaemun District",
            programs: "180+",
            fees: "$30,000/year",
            popularPrograms: "Medicine,Business,Law,Music,Engineering"
        },
        {
            name: "POSTECH",
            country: "South Korea",
            rank: "#3",
            location: "Pohang,Gyeongsangbuk-do",
            programs: "80+",
            fees: "$30,000/year",
            popularPrograms: "Engineering, Computer Science, Physics, Economics"
        },
        {
            name: "University of Ulsan",
            country: "South Korea",
            rank: "#4",
            location: "Ulsan Metropolitan City",
            programs: "80+",
            fees: "$24000/year",
            popularPrograms:"Medicine, Automotive Engineering, Technology"
        },
        {
            name: "Sungkyunkwan University",
            country: "South korea",
            rank: "#10",
            location: "Seoul",
            programs: "150+",
            fees: "$22000/year",
            popularPrograms: "software, Business, Law, Engineering"
        }
    ],
    uk: [
        {
            name: "University of oxford",
            country: "UK",
            rank: "#1",
            location: "Oxford, England",
            programs: "250+",
            fees: "£28,000/year",
            popularPrograms: "Humanities, Sciences, Medicine, Law"
        },
        {
            name: "University of Cambridge",
            country: "UK",
            rank: "#2",
            location: "Cambridge, England",
            programs: "300+",
            fees: "£30,000/year",
            popularPrograms: "Sciences, Engineering, Humanities, Business"
        },
        {
            name: "Imperial College London",
            country: "UK",
            rank: "#3",
            location: "London, England",
            programs: "180+",
            fees: "£32,000/year",
            popularPrograms: "Engineering, Medicine, Business, Sciences"
        },
        {
            name: "London School of Economics",
            country: "UK",
            rank: "#5",
            location: "London, England",
            programs: "120+",
            fees: "£25,000/year",
            popularPrograms: "Economics, Social Sciences, Law, Business"
        },
        {
            name: "University College London",
            country: "UK",
            rank: "#4",
            location: "London, England",
            programs: "400+",
            fees: "£26,000/year",
            popularPrograms: "Medicine, Architecture, Arts, Engineering"
        }
    ],
    canada: [
        {
            name: "University of Toronto",
            country: "Canada",
            rank: "#1",
            location: "Toronto, Ontario",
            programs: "700+",
            fees: "CAD$45,000/year",
            popularPrograms: "Medicine, Engineering, Business, Computer Science"
        },
        {
            name: "University of British Columbia",
            country: "Canada",
            rank: "#2",
            location: "Vancouver, British Columbia",
            programs: "500+",
            fees: "CAD$42,000/year",
            popularPrograms: "Forestry, Business, Engineering, Sciences"
        },
        {
            name: "McGill University",
            country: "Canada",
            rank: "#3",
            location: "Montreal, Quebec",
            programs: "400+",
            fees: "CAD$40,000/year",
            popularPrograms: "Medicine, Law, Management, Engineering"
        },
        {
            name: "University of Alberta",
            country: "Canada",
            rank: "#5",
            location: "Edmonton, Alberta",
            programs: "400+",
            fees: "CAD$30,000/year",
            popularPrograms: "Engineering, Business, Nursing, Sciences"
        },
        {
            name: "University of Waterloo",
            country: "Canada",
            rank: "#4",
            location: "Waterloo, Ontario",
            programs: "300+",
            fees: "CAD$38,000/year",
            popularPrograms: "Computer Science, Engineering, Mathematics, Accounting"
        }
    ],
    australia: [
        {
            name: "University of Melbourne",
            country: "Australia",
            rank: "#1",
            location: "Melbourne, Victoria",
            programs: "400+",
            fees: "AUD$45,000/year",
            popularPrograms: "Business, Medicine, Law, Engineering"
        },
        {
            name: "Australian National University",
            country: "Australia",
            rank: "#2",
            location: "Canberra, ACT",
            programs: "350+",
            fees: "AUD$42,000/year",
            popularPrograms: "Political Science, Sciences, Engineering, Arts"
        },
        {
            name: "University of Sydney",
            country: "Australia",
            rank: "#3",
            location: "Sydney, New South Wales",
            programs: "400+",
            fees: "AUD$44,000/year",
            popularPrograms: "Medicine, Law, Business, Engineering"
        },
        {
            name: "University of Queensland",
            country: "Australia",
            rank: "#5",
            location: "Brisbane, Queensland",
            programs: "380+",
            fees: "AUD$40,000/year",
            popularPrograms: "Business, Medicine, Engineering, Sciences"
        },
        {
            name: "University of New South Wales",
            country: "Australia",
            rank: "#4",
            location: "Sydney, New South Wales",
            programs: "300+",
            fees: "AUD$43,000/year",
            popularPrograms: "Engineering, Business, Law, Architecture"
        }
    ]
};

// DOM Elements
const countriesGrid = document.querySelector('.countries-grid');
const countryDetailsContainer = document.querySelector('.country-details-container');
const serviceButtons = document.querySelectorAll('.service-btn');
const serviceDetailsContainer = document.querySelector('.service-details-container');
const testimonialTabs = document.querySelectorAll('.testimonial-tab');
const testimonialContentContainer = document.querySelector('.testimonial-content-container');
const countriesList = document.querySelector('.countries-list');
const universitiesContainer = document.querySelector('.universities-container');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load countries for Study Abroad section
    loadCountries();
    
    // Load first country details by default
    if (countriesData.length > 0) {
        loadCountryDetails(countriesData[0].id);
        // Set first country card as active
        document.querySelector('.country-card').classList.add('active');
    }
    
    // Load services
    loadServiceDetails('ielts');
    
    // Load testimonials
    loadTestimonials('photo');
    
    // Load universities
    loadUniversityCountries();
    loadUniversities('usa');
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize form submission
    initFormSubmission();
});

// Load countries for Study Abroad section
function loadCountries() {
    countriesData.forEach(country => {
        const countryCard = document.createElement('div');
        countryCard.className = 'country-card';
        countryCard.setAttribute('data-country', country.id);
        
        countryCard.innerHTML = `
            <div class="country-flag" style="background-image: url('${country.flag}')"></div>
            <div class="country-name">${country.name}</div>
        `;
        
        countryCard.addEventListener('click', function() {
            // Remove active class from all country cards
            document.querySelectorAll('.country-card').forEach(card => {
                card.classList.remove('active');
            });
            
            // Add active class to clicked card
            this.classList.add('active');
            
            // Load country details
            loadCountryDetails(country.id);
        });
        
        countriesGrid.appendChild(countryCard);
    });
}

// Load country details
function loadCountryDetails(countryId) {
    const country = countriesData.find(c => c.id === countryId);
    
    if (!country) return;
    
    const countryDetails = document.createElement('div');
    countryDetails.className = 'country-details active';
    countryDetails.id = `${countryId}-details`;
    
    // Generate stats HTML
    const statsHTML = country.stats.map(stat => `
        <div class="stat">
            <h4>${stat.value}</h4>
            <p>${stat.label}</p>
        </div>
    `).join('');
    
    // Generate benefits HTML
    const benefitsHTML = country.benefits.map(benefit => `<li>${benefit}</li>`).join('');
    
    // Generate process HTML
    const processHTML = country.process.map((step, index) => `<li>${index + 1}. ${step}</li>`).join('');
    
    countryDetails.innerHTML = `
        <div class="country-info">
            <h3>${country.title}</h3>
            <p>${country.description}</p>
            
            <h4>Key Benefits:</h4>
            <ul>${benefitsHTML}</ul>
            
            <h4>Application Process:</h4>
            <ul>${processHTML}</ul>
            
            <div class="country-stats">
                ${statsHTML}
            </div>
        </div>
    `;
    
    // Clear container and add new details
    countryDetailsContainer.innerHTML = '';
    countryDetailsContainer.appendChild(countryDetails);
}

// Load service details
function loadServiceDetails(serviceId) {
    const service = servicesData.find(s => s.id === serviceId);
    
    if (!service) return;
    
    const serviceDetails = document.createElement('div');
    serviceDetails.className = 'service-details active';
    serviceDetails.id = `${serviceId}-details`;
    
    // Generate features HTML
    const featuresHTML = service.features.map(feature => `<li>${feature}</li>`).join('');
    
    serviceDetails.innerHTML = `
        <div class="service-info">
            <div class="service-content">
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <ul>${featuresHTML}</ul>
            </div>
            
            <div class="service-form">
                <h4>${service.formTitle}</h4>
                <form id="${serviceId}-form" class="service-form-element" action="https://script.google.com/macros/s/AKfycbzOUuA27gQG7xrknZkBmFV-c968DQNQjtlnYqZnPZBTyFZCvuo7-voE_BeeNwlv9zu8/exec" method="POST">
                    <div class="form-group">
                        <label for="${serviceId}-name">Full Name</label>
                        <input type="text" id="${serviceId}-name" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="${serviceId}-email">Email Address</label>
                        <input type="email" id="${serviceId}-email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="${serviceId}-phone">Phone Number</label>
                        <input type="tel" id="${serviceId}-phone" name="phone" required>
                    </div>
                    <div class="form-group">
                        <label for="${serviceId}-service">Service Interested In</label>
                        <input type="text" id="${serviceId}-service" name="service" value="${service.title}" readonly>
                    </div>
                    <div class="form-group">
                        <label for="${serviceId}-message">Additional Message (Optional)</label>
                        <textarea id="${serviceId}-message" name="message"></textarea>
                    </div>
                    <button type="submit" class="submit-btn">Submit Enrollment Request</button>
                </form>
            </div>
        </div>
    `;
    
    // Clear container and add new details
    serviceDetailsContainer.innerHTML = '';
    serviceDetailsContainer.appendChild(serviceDetails);
    
    // Add event listener to the new form
    const form = document.getElementById(`${serviceId}-form`);
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

// Load testimonials
function loadTestimonials(type) {
    const testimonials = testimonialsData[type];
    
    if (!testimonials) return;
    
    const testimonialContent = document.createElement('div');
    testimonialContent.className = `testimonial-content ${type}-testimonials active`;
    
    let testimonialHTML = '';
    
    if (type === 'photo') {
        testimonialHTML = `
            <div class="testimonial-grid">
                ${testimonials.map(testimonial => `
                    <div class="testimonial-item">
                        <div class="testimonial-photo">
                            <img src="${testimonial.photo}" alt="${testimonial.name}">
                        </div>
                        <p class="testimonial-text">"${testimonial.text}"</p>
                        <p class="testimonial-author">- ${testimonial.name}</p>
                        <p class="testimonial-university">${testimonial.university}</p>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (type === 'video') {
        testimonialHTML = `
            <div class="testimonial-grid">
                ${testimonials.map(testimonial => `
                    <div class="video-testimonial-item">
                        <div class="video-container">
                        <iframe
                            src="https://www.youtube.com/embed/${testimonial.videoId}"
                                    title="${testimonial.name} Testimonial" 
                                    frameborder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowfullscreen>
                            </iframe>
                        </div>
                        <p class="testimonial-text">"${testimonial.text}"</p>
                        <p class="testimonial-author">- ${testimonial.name}</p>
                        <p class="testimonial-university">${testimonial.university}</p>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (type === 'written') {
        testimonialHTML = `
            <div class="testimonial-grid">
                ${testimonials.map(testimonial => `
                    <div class="written-testimonial-item">
                        <div class="quote-icon">
                            <i class="fas fa-quote-left"></i>
                        </div>
                        <p class="written-testimonial-text">"${testimonial.text}"</p>
                        <div class="written-testimonial-author">
                            <div class="author-avatar">
                                ${testimonial.initials}
                            </div>
                            <div class="author-info">
                                <h4>${testimonial.name}</h4>
                                <p>${testimonial.university}</p>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    testimonialContent.innerHTML = testimonialHTML;
    
    // Clear container and add new content
    testimonialContentContainer.innerHTML = '';
    testimonialContentContainer.appendChild(testimonialContent);
}

// Load university countries list
function loadUniversityCountries() {
    const universityCountries = ['korea', 'uk', 'canada', 'australia'];
    
    universityCountries.forEach(countryId => {
        const country = countriesData.find(c => c.id === countryId);
        
        if (!country) return;
        
        const countryBtn = document.createElement('button');
        countryBtn.className = 'country-university-btn';
        countryBtn.setAttribute('data-country', countryId);
        
        if (countryId === 'usa') {
            countryBtn.classList.add('active');
        }
        
        countryBtn.innerHTML = `
            <div class="flag-icon" style="background-image: url('${country.flag}')"></div>
            ${country.name}
        `;
        
        countryBtn.addEventListener('click', function() {
            // Remove active class from all country buttons
            document.querySelectorAll('.country-university-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Load universities for this country
            loadUniversities(countryId);
        });
        
        countriesList.appendChild(countryBtn);
    });
}

// Load universities for a specific country
function loadUniversities(countryId) {
    const universities = universitiesData[countryId];
    
    if (!universities) return;
    
    const universitiesGrid = document.createElement('div');
    universitiesGrid.className = 'universities-grid active';
    
    const universitiesHTML = universities.map(university => `
        <div class="university-item">
            <div class="university-header">
                <h4>${university.name}</h4>
                <p class="university-country">${university.country}</p>
                <div class="university-rank">${university.rank}</div>
            </div>
            <div class="university-info">
                <div class="university-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${university.location}</span>
                </div>
                <div class="university-detail">
                    <i class="fas fa-graduation-cap"></i>
                    <span>${university.programs} Programs</span>
                </div>
                <div class="university-detail">
                    <i class="fas fa-money-bill-wave"></i>
                    <span>${university.fees}</span>
                </div>
                <div class="university-detail">
                    <i class="fas fa-star"></i>
                    <span>${university.popularPrograms}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    universitiesGrid.innerHTML = universitiesHTML;
    
    // Clear container and add new grid
    universitiesContainer.innerHTML = '';
    universitiesContainer.appendChild(universitiesGrid);
}

// Initialize smooth scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize form submission
function initFormSubmission() {
    // Add event listeners to service buttons
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceId = this.getAttribute('data-service');
            
            // Remove active class from all service buttons
            serviceButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Load service details
            loadServiceDetails(serviceId);
        });
    });
    
    // Add event listeners to testimonial tabs
    testimonialTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const testimonialType = this.getAttribute('data-testimonial');
            
            // Remove active class from all tabs
            testimonialTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Load testimonials
            loadTestimonials(testimonialType);
        });
    });
    
    // Add event listener to contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Add event listeners to country links in footer
    document.querySelectorAll('.country-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const countryId = this.getAttribute('data-country');
            
            // Scroll to study abroad section
            const studyAbroadSection = document.getElementById('study-abroad');
            if (studyAbroadSection) {
                window.scrollTo({
                    top: studyAbroadSection.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Find and click the corresponding country card
                setTimeout(() => {
                    const countryCard = document.querySelector(`.country-card[data-country="${countryId}"]`);
                    if (countryCard) {
                        countryCard.click();
                    }
                }, 500);
            }
        });
    });
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    try {
        // Using the provided Google Apps Script URL
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            mode: 'no-cors' // Important for Google Apps Script
        });
        
        // With no-cors mode, we can't read the response
        // But we assume it was successful if no error was thrown
        alert('Thank you! Your form has been submitted successfully. We will contact you soon.');
        form.reset();
        
    } catch (error) {
        alert('There was an error submitting your form. Please try again.');
        console.error('Form submission error:', error);
    } finally {
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Mobile menu toggle (for responsive design)
function initMobileMenu() {
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    
    const headerContainer = document.querySelector('.header-container');
    const nav = document.querySelector('nav ul');
    
    // Insert mobile menu button
    headerContainer.appendChild(mobileMenuBtn);
    
    // Initially hide nav on mobile
    if (window.innerWidth <= 992) {
        nav.style.display = 'none';
    }
    
    // Toggle menu on button click
    mobileMenuBtn.addEventListener('click', function() {
        if (nav.style.display === 'flex') {
            nav.style.display = 'none';
        } else {
            nav.style.display = 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.backgroundColor = 'var(--primary-blue)';
            nav.style.padding = '20px';
            nav.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992) {
            nav.style.display = 'flex';
            nav.style.flexDirection = 'row';
            nav.style.position = 'static';
            nav.style.width = 'auto';
            nav.style.backgroundColor = 'transparent';
            nav.style.padding = '0';
            nav.style.boxShadow = 'none';
        } else {
            nav.style.display = 'none';
        }
    });
}

// Initialize mobile menu
initMobileMenu();