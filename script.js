// (Activity #1 and #2 now use the generic project modal — handlers added inside main DOMContentLoaded)

// Project add/delete and dynamic rendering
(function() {
    const addBtn = document.getElementById('add-project-btn');
    const formModal = document.getElementById('project-form-modal');
    const closeFormBtn = document.getElementById('close-project-form');
    const cancelFormBtn = document.getElementById('cancel-project-btn');
    const projectForm = document.getElementById('project-form');
    const showcaseGrid = document.querySelector('.showcase-grid');
    const projectModal = document.getElementById('project-modal');
    const projectMediaContainer = document.getElementById('project-media-container');
    const projectModalDesc = document.getElementById('project-modal-description');
    const closeProjectModal = document.getElementById('close-project-modal');
    const API_BASE = 'http://localhost:3000/api/projects'; // change if you have a different backend

    // Add handlers so the static sample cards use the generic project modal
    const activity1Card = document.getElementById('activity-1');
    const activity2Card = document.getElementById('activity-2');
    const activity3Card = document.getElementById('activity-3');
    const activity4Card = document.getElementById('activity-4');

    if (activity1Card) {
        activity1Card.addEventListener('click', function(e) {
            e.stopPropagation();
            const project = {
                id: 'activity-1',
                title: 'Project #1',
                description: 'Advertisement & Multimedia Project',
                fileData: 'activity-1.mp4',
                fileType: 'video/mp4'
            };
            openProjectModal(project);
        });
    }

    if (activity2Card) {
        activity2Card.addEventListener('click', function(e) {
            e.stopPropagation();
            const project = {
                id: 'activity-2',
                title: 'Project #2',
                description: 'Design & Development Initiative',
                fileData: 'angel.png',
                fileType: 'image/png'
            };
            openProjectModal(project);
        });
    }

    if (activity3Card) {
        activity3Card.addEventListener('click', function(e) {
            e.stopPropagation();
            const project = {
                id: 'activity-3',
                title: 'Project #3',
                description: 'Additional Project',
                fileData: '3.png',
                fileType: 'image/png'
            };
            openProjectModal(project);
        });
    }

    if (activity4Card) {
        activity4Card.addEventListener('click', function(e) {
            e.stopPropagation();
            const project = {
                id: 'activity-4',
                title: 'Project #4',
                description: 'Another Project',
                fileData: '4.png',
                fileType: 'image/png'
            };
            openProjectModal(project);
        });
    }

    function getProjects() {
        // Prefer server API; fallback to localStorage
        return []; // placeholder: initial fetch happens asynchronously
    }

    function saveProjects(list) {
        // If backend available, prefer sending to server. localStorage used as fallback handled elsewhere.
        localStorage.setItem('projects', JSON.stringify(list));
    }

    function createCardElement(project) {
        const card = document.createElement('div');
        card.className = 'showcase-card';
        card.dataset.id = project.id;

        const imgWrap = document.createElement('div');
        imgWrap.className = 'showcase-image';

        if (project.fileData && project.fileType.startsWith('video')) {
            const vid = document.createElement('video');
            vid.src = project.fileData;
            vid.className = 'activity-image';
            vid.muted = true;
            vid.playsInline = true;
            vid.loop = true;
            vid.autoplay = true;
            imgWrap.appendChild(vid);
        } else if (project.fileData) {
            const img = document.createElement('img');
            img.src = project.fileData;
            img.alt = project.title || 'Project';
            img.className = 'activity-image';
            imgWrap.appendChild(img);
        } else {
            const placeholder = document.createElement('div');
            placeholder.className = 'placeholder-icon';
            placeholder.textContent = '📁';
            imgWrap.appendChild(placeholder);
        }

        const footer = document.createElement('div');
        footer.className = 'showcase-footer';

        const info = document.createElement('div');
        info.className = 'activity-info';

        const number = document.createElement('span');
        number.className = 'activity-number';
        number.textContent = project.title || 'Project';

        const desc = document.createElement('p');
        desc.className = 'activity-desc';
        desc.textContent = project.description || '';

        const actions = document.createElement('div');
        actions.className = 'activity-actions';

        const viewBtn = document.createElement('button');
        viewBtn.className = 'btn btn-secondary view-project-btn';
        viewBtn.textContent = 'View';
        viewBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            openProjectModal(project);
        });

        // Removed delete button

        actions.appendChild(viewBtn);

        info.appendChild(number);
        info.appendChild(desc);
        footer.appendChild(info);
        footer.appendChild(actions);

        card.appendChild(imgWrap);
        card.appendChild(footer);

        // clicking card also opens viewer
        card.addEventListener('click', function() {
            openProjectModal(project);
        });

        return card;
    }

    function renderProjects() {
        // Remove previously injected dynamic cards (we mark them)
        const existingDynamic = showcaseGrid.querySelectorAll('.showcase-card[data-id]');
        existingDynamic.forEach(n => n.remove());

        // Fetch projects from API first, fallback to localStorage
        fetch(API_BASE)
            .then(res => {
                if (!res.ok) throw new Error('API unavailable');
                return res.json();
            })
            .then(projects => {
                projects.forEach(p => {
                    const el = createCardElement(p);
                    showcaseGrid.appendChild(el);
                });
            })
            .catch(() => {
                const projects = JSON.parse(localStorage.getItem('projects') || '[]');
                projects.forEach(p => {
                    const el = createCardElement(p);
                    showcaseGrid.appendChild(el);
                });
            });
    }

    function deleteProject(id) {
        // Try server delete, fallback to localStorage
        fetch(API_BASE + '/' + encodeURIComponent(id), { method: 'DELETE' })
            .then(res => {
                if (!res.ok) throw new Error('Delete failed');
                renderProjects();
            })
            .catch(() => {
                const projects = JSON.parse(localStorage.getItem('projects') || '[]').filter(p => p.id !== id);
                saveProjects(projects);
                renderProjects();
            });
    }

    function openProjectModal(project) {
        // clear
        projectMediaContainer.innerHTML = '';
        projectModalDesc.innerHTML = '';

        if (project.fileData && project.fileType.startsWith('video')) {
            const vid = document.createElement('video');
            vid.controls = true;
            vid.src = project.fileData;
            vid.className = 'modal-image';
            projectMediaContainer.appendChild(vid);
        } else if (project.fileData) {
            const img = document.createElement('img');
            img.src = project.fileData;
            img.className = 'modal-image';
            projectMediaContainer.appendChild(img);
        }

        const title = document.createElement('h3');
        title.className = 'modal-desc-title';
        title.textContent = project.title || 'Project';

        const p = document.createElement('p');
        p.textContent = project.description || '';

        projectModalDesc.appendChild(title);
        projectModalDesc.appendChild(p);

        // Removed Edit and Delete buttons

        projectModal.classList.add('active');
    }

    // Open/close form modal
    if (addBtn) addBtn.addEventListener('click', function() { formModal.classList.add('active'); });
    closeFormBtn.addEventListener('click', function() { formModal.classList.remove('active'); });
    cancelFormBtn.addEventListener('click', function() { formModal.classList.remove('active'); });

    // Close form modal when clicking outside
    formModal.addEventListener('click', function(e) { if (e.target === formModal) formModal.classList.remove('active'); });

    // Close project modal
    closeProjectModal.addEventListener('click', function() { projectModal.classList.remove('active'); projectMediaContainer.innerHTML = ''; });
    projectModal.addEventListener('click', function(e) { if (e.target === projectModal) projectModal.classList.remove('active'); });

    // Escape key closes both
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            formModal.classList.remove('active');
            projectModal.classList.remove('active');
        }
    });

    projectForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const editingId = document.getElementById('project-id').value || '';
        const title = document.getElementById('project-title').value.trim();
        const desc = document.getElementById('project-desc').value.trim();
        const fileInput = document.getElementById('project-file');
        const file = fileInput.files[0];

        function store(dataUrl, fileType) {
            const project = {
                id: editingId || Date.now().toString(),
                title: title || 'Untitled Project',
                description: desc || '',
                fileData: dataUrl || null,
                fileType: fileType || ''
            };

            const method = editingId ? 'PUT' : 'POST';
            const url = editingId ? (API_BASE + '/' + encodeURIComponent(editingId)) : API_BASE;

            fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(project)
            })
            .then(res => {
                if (!res.ok) throw new Error('API save failed');
                return res.json();
            })
            .then(() => {
                document.getElementById('project-id').value = '';
                renderProjects();
                projectForm.reset();
                formModal.classList.remove('active');
            })
            .catch(() => {
                const projects = JSON.parse(localStorage.getItem('projects') || '[]');
                if (editingId) {
                    const idx = projects.findIndex(p => p.id === editingId);
                    if (idx > -1) projects[idx] = project;
                } else {
                    projects.push(project);
                }
                saveProjects(projects);
                document.getElementById('project-id').value = '';
                renderProjects();
                projectForm.reset();
                formModal.classList.remove('active');
            });
        }

        if (file) {
            const reader = new FileReader();
            reader.onload = function(evt) {
                store(evt.target.result, file.type);
            };
            reader.readAsDataURL(file);
        } else {
            store(null, '');
        }
    });

    // initial render
    renderProjects();
})();

// Handle old activity modal close buttons
document.addEventListener('DOMContentLoaded', function() {
    const activityModal = document.getElementById('activity-modal');
    const activity2Modal = document.getElementById('activity-2-modal');
    const closeBtn = document.getElementById('close-btn');
    const closeBtn2 = document.getElementById('close-btn-2');

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            if (activityModal) activityModal.classList.remove('active');
        });
    }

    if (closeBtn2) {
        closeBtn2.addEventListener('click', function() {
            if (activity2Modal) activity2Modal.classList.remove('active');
        });
    }

    // Close modals when clicking outside
    if (activityModal) {
        activityModal.addEventListener('click', function(e) {
            if (e.target === activityModal) activityModal.classList.remove('active');
        });
    }

    if (activity2Modal) {
        activity2Modal.addEventListener('click', function(e) {
            if (e.target === activity2Modal) activity2Modal.classList.remove('active');
        });
    }
});

