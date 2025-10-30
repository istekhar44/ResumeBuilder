        // --- Global Variables ---
        
        // Default resume data structure
        let resumeData = {
            personal: { name: '', email: '', phone: '', linkedin: '', portfolio: '', summary: '' },
            education: [],
            experience: [],
            projects: [],
            certifications: [], // Added
            volunteer: [],      // Added
            skills: ''
        };
        
        // --- Modal Handling ---
        
        function showModal(id) {
            document.getElementById(id).classList.remove('hidden');
        }

        function closeModal(id) {
            document.getElementById(id).classList.add('hidden');
        }

        function showMessageModal(title, message) {
            document.getElementById('message-title').textContent = title;
            document.getElementById('message-body').textContent = message;
            showModal('message-modal');
        }

        // Close modal buttons
        document.querySelectorAll('.modal-close-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                btn.closest('.fixed').classList.add('hidden');
            });
        });

        // Show ATS modal listener
        document.getElementById('ats-check-btn').addEventListener('click', () => {
            showModal('ats-modal');
        });
        
        // --- Dynamic Form & Preview Rendering ---
        
        // Main function to update resumeData object from form inputs
        function updateDataFromForm() {
            resumeData.personal = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                linkedin: document.getElementById('linkedin').value,
                portfolio: document.getElementById('portfolio').value,
                summary: document.getElementById('summary').value
            };
            
            resumeData.skills = document.getElementById('skills').value;

            // Update dynamic lists
            resumeData.education = [];
            document.querySelectorAll('.education-item').forEach(item => {
                resumeData.education.push({
                    school: item.querySelector('[data-key="school"]').value,
                    degree: item.querySelector('[data-key="degree"]').value,
                    dates: item.querySelector('[data-key="dates"]').value,
                    location: item.querySelector('[data-key="location"]').value
                });
            });

            resumeData.experience = [];
            document.querySelectorAll('.experience-item').forEach(item => {
                resumeData.experience.push({
                    company: item.querySelector('[data-key="company"]').value,
                    role: item.querySelector('[data-key="role"]').value,
                    dates: item.querySelector('[data-key="dates"]').value,
                    location: item.querySelector('[data-key="location"]').value,
                    bullets: item.querySelector('[data-key="bullets"]').value
                });
            });
            
            resumeData.projects = [];
            document.querySelectorAll('.project-item').forEach(item => {
                resumeData.projects.push({
                    title: item.querySelector('[data-key="title"]').value,
                    link: item.querySelector('[data-key="link"]').value,
                    description: item.querySelector('[data-key="description"]').value,
                });
            });
            
            // Added for new sections
            resumeData.certifications = [];
            document.querySelectorAll('.certification-item').forEach(item => {
                resumeData.certifications.push({
                    name: item.querySelector('[data-key="name"]').value,
                    organization: item.querySelector('[data-key="organization"]').value,
                    date: item.querySelector('[data-key="date"]').value,
                });
            });
            
            resumeData.volunteer = [];
            document.querySelectorAll('.volunteer-item').forEach(item => {
                resumeData.volunteer.push({
                    organization: item.querySelector('[data-key="organization"]').value,
                    role: item.querySelector('[data-key="role"]').value,
                    dates: item.querySelector('[data-key="dates"]').value,
                    bullets: item.querySelector('[data-key="bullets"]').value
                });
            });
        }

        // Main function to update the live preview from resumeData object
        function renderPreview() {
            const p = resumeData.personal || {}; // Ensure 'p' is defined even if personal is null
            
            // Personal
            document.getElementById('preview-name').textContent = p.name || 'Your Name';
            const contactHTML = [p.email, p.phone, p.linkedin, p.portfolio].filter(Boolean).map(item => `<span>${item}</span>`).join(' &bull; ');
            document.getElementById('preview-contact').innerHTML = contactHTML;

            // Summary
            const summaryContainer = document.getElementById('preview-summary-container');
            if (p.summary) {
                document.getElementById('preview-summary').innerText = p.summary;
                summaryContainer.classList.remove('hidden');
            } else {
                summaryContainer.classList.add('hidden');
            }

            // Skills
            const skillsContainer = document.getElementById('preview-skills-container');
            const skillsList = document.getElementById('preview-skills');
            if (resumeData.skills) {
                skillsList.innerHTML = resumeData.skills.split(',')
                    .map(s => s.trim())
                    .filter(Boolean)
                    .map(skill => `<span class="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">${skill}</span>`)
                    .join('');
                skillsContainer.classList.remove('hidden');
            } else {
                skillsList.innerHTML = '';
                skillsContainer.classList.add('hidden');
            }
            
            // Experience
            const expContainer = document.getElementById('preview-experience-container');
            const expList = document.getElementById('preview-experience-list');
            if (resumeData.experience && resumeData.experience.length > 0) { // Check if defined
                expList.innerHTML = resumeData.experience.map(item => `
                    <div class="mt-3">
                        <div class="flex justify-between items-baseline">
                            <h3>${item.role || 'Job Role'}</h3>
                            <span class="text-sm font-medium text-gray-600">${item.dates || 'Dates'}</span>
                        </div>
                        <div class="flex justify-between items-baseline">
                            <p class="font-medium text-gray-700">${item.company || 'Company Name'}</p>
                            <span class="text-sm text-gray-500">${item.location || 'Location'}</span>
                        </div>
                        <ul class="list-disc list-inside mt-2 text-gray-700 space-y-1">
                            ${(item.bullets || '').split('\n').filter(Boolean).map(bullet => `<li>${bullet}</li>`).join('')}
                        </ul>
                    </div>
                `).join('');
                expContainer.classList.remove('hidden');
            } else {
                expList.innerHTML = '';
                expContainer.classList.add('hidden');
            }
            
            // Projects
            const projContainer = document.getElementById('preview-projects-container');
            const projList = document.getElementById('preview-projects-list');
            if (resumeData.projects && resumeData.projects.length > 0) { // Check if defined
                projList.innerHTML = resumeData.projects.map(item => `
                    <div class="mt-3">
                        <div class="flex justify-between items-baseline">
                            <h3>${item.title || 'Project Title'}</h3>
                            ${item.link ? `<a href="${item.link}" target="_blank" class="text-sm text-blue-600 hover:underline">View Project</a>` : ''}
                        </div>
                        <p class="mt-1 text-gray-700">${item.description || 'Project description...'}</p>
                    </div>
                `).join('');
                projContainer.classList.remove('hidden');
            } else {
                projList.innerHTML = '';
                projContainer.classList.add('hidden');
            }

            // Certifications
            const certContainer = document.getElementById('preview-certifications-container');
            const certList = document.getElementById('preview-certifications-list');
            if (resumeData.certifications && resumeData.certifications.length > 0) { // Check if defined
                certList.innerHTML = resumeData.certifications.map(item => `
                    <div>
                        <div class="flex justify-between items-baseline">
                            <h3>${item.name || 'Certification Name'}</h3>
                            <span class="text-sm font-medium text-gray-600">${item.date || 'Date'}</span>
                        </div>
                        <p class="font-medium text-gray-700">${item.organization || 'Issuing Organization'}</p>
                    </div>
                `).join('');
                certContainer.classList.remove('hidden');
            } else {
                certList.innerHTML = '';
                certContainer.classList.add('hidden');
            }

            // Volunteer
            const volContainer = document.getElementById('preview-volunteer-container');
            const volList = document.getElementById('preview-volunteer-list');
            if (resumeData.volunteer && resumeData.volunteer.length > 0) { // Check if defined
                volList.innerHTML = resumeData.volunteer.map(item => `
                    <div class="mt-3">
                        <div class="flex justify-between items-baseline">
                            <h3>${item.role || 'Volunteer Role'}</h3>
                            <span class="text-sm font-medium text-gray-600">${item.dates || 'Dates'}</span>
                        </div>
                        <p class="font-medium text-gray-700">${item.organization || 'Organization Name'}</p>
                        <ul class="list-disc list-inside mt-2 text-gray-700 space-y-1">
                            ${(item.bullets || '').split('\n').filter(Boolean).map(bullet => `<li>${bullet}</li>`).join('')}
                        </ul>
                    </div>
                `).join('');
                volContainer.classList.remove('hidden');
            } else {
                volList.innerHTML = '';
                volContainer.classList.add('hidden');
            }

            // Education
            const eduContainer = document.getElementById('preview-education-container');
            const eduList = document.getElementById('preview-education-list');
            if (resumeData.education && resumeData.education.length > 0) { // Check if defined
                eduList.innerHTML = resumeData.education.map(item => `
                    <div>
                        <div class="flex justify-between items-baseline">
                            <h3>${item.degree || 'Degree'}</h3>
                            <span class="text-sm font-medium text-gray-600">${item.dates || 'Dates'}</span>
                        </div>
                        <div class="flex justify-between items-baseline">
                            <p class="font-medium text-gray-700">${item.school || 'School Name'}</p>
                            <span class="text-sm text-gray-500">${item.location || 'Location'}</span>
                        </div>
                    </div>
                `).join('');
                eduContainer.classList.remove('hidden');
            } else {
                eduList.innerHTML = '';
                eduContainer.classList.add('hidden');
            }
        }
        
        // Function to re-render the dynamic FORM sections from resumeData
        function renderForm() {
            // Personal
            const p = resumeData.personal || {};
            document.getElementById('name').value = p.name || '';
            document.getElementById('email').value = p.email || '';
            document.getElementById('phone').value = p.phone || '';
            document.getElementById('linkedin').value = p.linkedin || '';
            document.getElementById('portfolio').value = p.portfolio || '';
            document.getElementById('summary').value = p.summary || '';
            
            // Skills
            document.getElementById('skills').value = resumeData.skills || '';
            
            // Education
            const eduList = document.getElementById('education-form-list');
            eduList.innerHTML = (resumeData.education || []).map((item, index) => `
                <div class="education-item border p-4 rounded-lg relative space-y-3 bg-gray-50">
                    <button type="button" class="remove-item-btn absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold" data-type="education" data-index="${index}">&times;</button>
                    <input type="text" data-key="school" value="${item.school || ''}" placeholder="School/University" class="w-full p-2 border border-gray-300 rounded-lg">
                    <input type="text" data-key="degree" value="${item.degree || ''}" placeholder="Degree (e.g., B.S. in Computer Science)" class="w-full p-2 border border-gray-300 rounded-lg">
                    <div class="grid grid-cols-2 gap-3">
                        <input type="text" data-key="dates" value="${item.dates || ''}" placeholder="Dates (e.g., 2020 - 2024)" class="w-full p-2 border border-gray-300 rounded-lg">
                        <input type="text" data-key="location" value="${item.location || ''}" placeholder="Location (e.g., New York, NY)" class="w-full p-2 border border-gray-300 rounded-lg">
                    </div>
                </div>
            `).join('');

            // Experience
            const expList = document.getElementById('experience-form-list');
            expList.innerHTML = (resumeData.experience || []).map((item, index) => `
                <div class="experience-item border p-4 rounded-lg relative space-y-3 bg-gray-50">
                    <button type="button" class="remove-item-btn absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold" data-type="experience" data-index="${index}">&times;</button>
                    <input type="text" data-key="company" value="${item.company || ''}" placeholder="Company" class="w-full p-2 border border-gray-300 rounded-lg">
                    <input type="text" data-key="role" value="${item.role || ''}" placeholder="Job Role" class="w-full p-2 border border-gray-300 rounded-lg">
                    <div class="grid grid-cols-2 gap-3">
                        <input type="text" data-key="dates" value="${item.dates || ''}" placeholder="Dates (e.g., Jan 2022 - Present)" class="w-full p-2 border border-gray-300 rounded-lg">
                        <input type="text" data-key="location" value="${item.location || ''}" placeholder="Location (e.g., Remote)" class="w-full p-2 border border-gray-300 rounded-lg">
                    </div>
                    <textarea data-key="bullets" placeholder="Accomplishments (one per line)..." class="w-full p-2 border border-gray-300 rounded-lg h-24 resize-none">${item.bullets || ''}</textarea>
                </div>
            `).join('');
            
            // Projects
            const projList = document.getElementById('projects-form-list');
            projList.innerHTML = (resumeData.projects || []).map((item, index) => `
                <div class="project-item border p-4 rounded-lg relative space-y-3 bg-gray-50">
                    <button type="button" class="remove-item-btn absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold" data-type="projects" data-index="${index}">&times;</button>
                    <input type="text" data-key="title" value="${item.title || ''}" placeholder="Project Title" class="w-full p-2 border border-gray-300 rounded-lg">
                    <input type="text" data-key="link" value="${item.link || ''}" placeholder="Project Link" class="w-full p-2 border border-gray-300 rounded-lg">
                    <textarea data-key="description" placeholder="Project description..." class="w-full p-2 border border-gray-300 rounded-lg h-20 resize-none">${item.description || ''}</textarea>
                </div>
            `).join('');

            // Certifications
            const certList = document.getElementById('certifications-form-list');
            certList.innerHTML = (resumeData.certifications || []).map((item, index) => `
                <div class="certification-item border p-4 rounded-lg relative space-y-3 bg-gray-50">
                    <button type="button" class="remove-item-btn absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold" data-type="certifications" data-index="${index}">&times;</button>
                    <input type="text" data-key="name" value="${item.name || ''}" placeholder="Certification Name" class="w-full p-2 border border-gray-300 rounded-lg">
                    <div class="grid grid-cols-2 gap-3">
                        <input type="text" data-key="organization" value="${item.organization || ''}" placeholder="Issuing Organization" class="w-full p-2 border border-gray-300 rounded-lg">
                        <input type="text" data-key="date" value="${item.date || ''}" placeholder="Date (e.g., 2024)" class="w-full p-2 border border-gray-300 rounded-lg">
                    </div>
                </div>
            `).join('');

            // Volunteer Experience
            const volList = document.getElementById('volunteer-form-list');
            volList.innerHTML = (resumeData.volunteer || []).map((item, index) => `
                <div class="volunteer-item border p-4 rounded-lg relative space-y-3 bg-gray-50">
                    <button type="button" class="remove-item-btn absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold" data-type="volunteer" data-index="${index}">&times;</button>
                    <input type="text" data-key="organization" value="${item.organization || ''}" placeholder="Organization" class="w-full p-2 border border-gray-300 rounded-lg">
                    <input type="text" data-key="role" value="${item.role || ''}" placeholder="Role" class="w-full p-2 border border-gray-300 rounded-lg">
                    <input type="text" data-key="dates" value="${item.dates || ''}" placeholder="Dates (e.g., Jan 2022 - Present)" class="w-full p-2 border border-gray-300 rounded-lg">
                    <textarea data-key="bullets" placeholder="Responsibilities (one per line)..." class="w-full p-2 border border-gray-300 rounded-lg h-24 resize-none">${item.bullets || ''}</textarea>
                </div>
            `).join('');
        }
        
        // --- Event Listeners for Dynamic Content ---
        
        // Add item buttons
        document.getElementById('add-education-btn').addEventListener('click', () => {
            if (!resumeData.education) resumeData.education = []; // Ensure array exists
            resumeData.education.push({});
            renderForm();
            renderPreview(); // Also update preview
        });
        
        document.getElementById('add-experience-btn').addEventListener('click', () => {
            if (!resumeData.experience) resumeData.experience = []; // Ensure array exists
            resumeData.experience.push({});
            renderForm();
            renderPreview(); // Also update preview
        });
        
        document.getElementById('add-project-btn').addEventListener('click', () => {
            if (!resumeData.projects) resumeData.projects = []; // Ensure array exists
            resumeData.projects.push({});
            renderForm();
            renderPreview(); // Also update preview
        });
        
        document.getElementById('add-certification-btn').addEventListener('click', () => {
            if (!resumeData.certifications) resumeData.certifications = []; // Ensure array exists
            resumeData.certifications.push({});
            renderForm();
            renderPreview(); // Also update preview
        });
        
        document.getElementById('add-volunteer-btn').addEventListener('click', () => {
            if (!resumeData.volunteer) resumeData.volunteer = []; // Ensure array exists
            resumeData.volunteer.push({});
            renderForm();
            renderPreview(); // Also update preview
        });
        
        // Remove item buttons (using event delegation)
        document.getElementById('resume-form').addEventListener('click', (e) => {
            if (e.target.classList.contains('remove-item-btn')) {
                const type = e.target.dataset.type;
                const index = parseInt(e.target.dataset.index, 10);
                
                if (type && !isNaN(index) && resumeData[type]) {
                    resumeData[type].splice(index, 1);
                    renderForm(); // Re-render form
                    renderPreview(); // Re-render preview
                }
            }
        });

        // Main live-update listener
        document.getElementById('resume-form').addEventListener('input', () => {
            updateDataFromForm();
            renderPreview();
        });

        // --- PDF Download ---
        
        document.getElementById('download-pdf-btn').addEventListener('click', () => {
            const { jsPDF } = window.jspdf;
            const resumeElement = document.getElementById('resume-preview');
            
            // Temporarily remove shadow for cleaner PDF
            const originalShadow = resumeElement.style.boxShadow;
            resumeElement.style.boxShadow = 'none';

            html2canvas(resumeElement, {
                scale: 2, // Improve quality
                useCORS: true,
                windowWidth: resumeElement.scrollWidth,
                windowHeight: resumeElement.scrollHeight
            }).then(canvas => {
                // Restore shadow
                resumeElement.style.boxShadow = originalShadow;

                const imgData = canvas.toDataURL('image/png');
                
                // Calculate dimensions for PDF
                // Using US Letter size (8.5 x 11 inches)
                const pdfWidth = 215.9; // mm
                const pdfHeight = 279.4; // mm
                
                // Calculate image dimensions to fit PDF
                const imgProps = canvas;
                const imgWidth = imgProps.width;
                const imgHeight = imgProps.height;
                
                const ratio = imgHeight / imgWidth;
                let finalImgWidth = pdfWidth;
                let finalImgHeight = pdfWidth * ratio;

                // If image height is still too tall, scale by height
                if (finalImgHeight > pdfHeight) {
                    finalImgHeight = pdfHeight;
                    finalImgWidth = pdfHeight / ratio;
                }
                
                // Center the image on the PDF
                const x = (pdfWidth - finalImgWidth) / 2;
                const y = 0; // Start at top

                const pdf = new jsPDF({
                    orientation: 'p',
                    unit: 'mm',
                    format: 'letter'
                });
                
                pdf.addImage(imgData, 'PNG', x, y, finalImgWidth, finalImgHeight);
                pdf.save('resume.pdf');
            }).catch(err => {
                console.error("Error generating PDF:", err);
                showMessageModal("PDF Error", "Could not generate PDF. Please try again.");
                // Restore shadow on error
                resumeElement.style.boxShadow = originalShadow;
            });
        });

        // --- ATS Checker (Gemini AI) ---
        
        // Function to extract text from the resume preview
        function getResumeText() {
            const preview = document.getElementById('resume-preview');
            // Use innerText to get a reasonable text representation
            return preview.innerText;
        }

        async function runATSCheck() {
            const jobDescription = document.getElementById('job-description').value;
            const resumeText = getResumeText();
            
            if (!jobDescription) {
                document.getElementById('ats-result').innerHTML = '<p class="text-red-500">Please paste a job description first.</p>';
                document.getElementById('ats-result-container').classList.remove('hidden');
                return;
            }
            
            document.getElementById('ats-loading').classList.remove('hidden');
            document.getElementById('ats-result-container').classList.add('hidden'); // Hide old results
            document.getElementById('ats-result').innerHTML = '';

            const systemPrompt = `You are an expert ATS (Applicant Tracking System) reviewer and professional resume writer. Your task is to analyze a resume against a job description.

Provide a concise, actionable analysis in Markdown format. Follow this structure:
1.  **Overall Match Score:** (e.g., 75/100).
2.  **Keyword Analysis:** List key missing keywords from the job description and suggest where to add them.
3.  **Strengths:** What parts of the resume match the job well.
4.  **Areas for Improvement:** Specific, actionable advice on how to tailor the resume better (e.g., "Rephrase bullet point 'X' to 'Y' to highlight 'Z' skill").
5.  **Formatting & Readability:** A brief note on ATS-friendliness (e.g., "Clear formatting, easy to parse.").`;
            
            const userQuery = `JOB DESCRIPTION:
---
${jobDescription}
---

RESUME:
---
${resumeText}
---

Provide your ATS analysis based on the system instructions.`;
            
            
            const apiKey = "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"; // <--- !!! ADD YOUR GEMINI API KEY HERE !!!
            
            if (apiKey === "") {
                document.getElementById('ats-result').innerHTML = `<p class="text-red-500"><strong>API Key Missing.</strong><br>Please add your own Gemini API key in the &lt;script&gt; section of this HTML file (around line 700) to use the ATS checker.</p>`;
                document.getElementById('ats-loading').classList.add('hidden');
                document.getElementById('ats-result-container').classList.remove('hidden');
                return;
            }

            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
            
            const payload = {
                contents: [{ parts: [{ text: userQuery }] }],
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                },
            };
            
            try {
                // Implement exponential backoff for retries
                let response;
                let retries = 0;
                const maxRetries = 3;
                let delay = 1000;

                while (retries < maxRetries) {
                    response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (response.ok) {
                        break; // Success
                    }
                    
                    if (response.status === 429 || response.status >= 500) {
                        // Throttling or server error, wait and retry
                        console.warn(`Attempt ${retries + 1} failed with status ${response.status}. Retrying in ${delay}ms...`);
                        await new Promise(res => setTimeout(res, delay));
                        delay *= 2; // Exponential backoff
                        retries++;
                    } else {
                        // Client error (e.g., 400), don't retry
                        throw new Error(`API request failed with status ${response.status}: ${response.statusText}`);
                    }
                }
                
                if (!response.ok) {
                    throw new Error(`API request failed after ${maxRetries} attempts with status ${response.status}`);
                }
                
                const result = await response.json();
                const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

                if (text) {
                    // Simple markdown-to-HTML converter
                    let html = text
                        .replace(/</g, "&lt;").replace(/>/g, "&gt;") // 1. Escape HTML
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // 2. Bold
                        .replace(/\*(.*?)\*/g, '<em>$1</em>')     // 3. Italic
                        .replace(/^(#+\s.*)/gm, (match, p1) => { // 4. Headers
                            const level = p1.match(/^#+/)[0].length;
                            return `<h${level + 1} class="text-lg font-semibold mt-4 mb-2">${p1.replace(/^#+\s/, '')}</h${level + 1}>`;
                        })
                        .replace(/^(\d\.\s.*)/gm, (match) => `<li>${match.replace(/^\d\.\s/, '')}</li>`) // 5. Ordered list items
                        .replace(/^(?!\s*<li>)(\-\s.*|\*\s.*)/gm, (match) => `<li>${match.replace(/^[\-\*]\s/, '')}</li>`) // 6. Unordered list items
                        .replace(/(\<\/li\>)\n?<li>/g, '$1<li>') 
                        .replace(/(<li>.*<\/li\>)/gs, (match) => `<ul class="list-disc list-inside space-y-1 mb-2">${match}</ul>`) // 7. Wrap <ul>
                        .replace(/<ul(.*?)<li/g, '<ul$1<li') // Fix spacing
                        .replace(/<\/li><\/ul>/g, '</li></ul>') // Fix spacing
                        .replace(/(\n<br\s*\/?>\n*){2,}/g, '<br><br>') // 8. Reduce multiple line breaks
                        .replace(/\n/g, '<br>'); // 9. Newlines

                    // Fix adjacent lists (simple version)
                    html = html.replace(/<\/ul>\s*<ul class="list-disc list-inside space-y-1 mb-2">/g, '');
                    html = html.replace(/<\/ol>\s*<ol class="list-decimal list-inside space-y-1 mb-2">/g, '');


                    document.getElementById('ats-result').innerHTML = html;
                } else {
                    console.error("API Response Error:", result);
                    throw new Error("No text content in API response. Check console for details.");
                }
                
            } catch (error) {
                console.error("ATS Check Error:", error);
                document.getElementById('ats-result').innerHTML = `<p class="text-red-500">An error occurred: ${error.message}. Please check the console and ensure your API key is correct and has access to the Gemini API.</p>`;
            } finally {
                document.getElementById('ats-loading').classList.add('hidden');
                document.getElementById('ats-result-container').classList.remove('hidden');
            }
        }
        
        document.getElementById('run-ats-check-btn').addEventListener('click', runATSCheck);

        // --- Initial Load ---
        // Render the empty form and preview on initial page load
        renderForm();
        renderPreview();
        
    