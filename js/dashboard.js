document.addEventListener('DOMContentLoaded', () => {
  // 1. Dashboard Tab Navigation
  const tabButtons = document.querySelectorAll('.dashboard-tab-btn');
  const contentPanels = document.querySelectorAll('.dashboard-content-panel');

  if (tabButtons.length > 0 && contentPanels.length > 0) {
    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Deactivate all
        tabButtons.forEach(btn => btn.classList.remove('active'));
        contentPanels.forEach(panel => panel.classList.remove('active'));

        // Activate selected
        button.classList.add('active');
        const targetTab = button.getAttribute('data-tab');
        const activePanel = document.getElementById(`panel-${targetTab}`);
        if (activePanel) {
          activePanel.classList.add('active');
        }
      });
    });
  }

  // 2. Project Milestone Simulator (updates progress bar width)
  const milestoneSteps = document.querySelectorAll('.timeline-step');
  const progressBar = document.querySelector('.timeline-progress-bar');
  
  if (milestoneSteps.length > 0 && progressBar) {
    // Dynamic tracker based on active elements
    const updateTimelineProgress = () => {
      const completedCount = document.querySelectorAll('.timeline-step.completed').length;
      const totalSteps = milestoneSteps.length;
      
      // Calculate width percentage
      let progressPercent = 0;
      if (completedCount > 0) {
        progressPercent = ((completedCount - 0.5) / (totalSteps - 1)) * 100;
      }
      
      progressBar.style.width = `${progressPercent}%`;
    };

    // Initialize progress bar
    updateTimelineProgress();

    // Click on steps to mock state changes
    milestoneSteps.forEach((step, index) => {
      step.style.cursor = 'pointer';
      step.addEventListener('click', () => {
        // Toggle completed/active up to this index
        milestoneSteps.forEach((s, idx) => {
          s.classList.remove('active', 'completed');
          if (idx < index) {
            s.classList.add('completed');
          } else if (idx === index) {
            s.classList.add('active');
          }
        });
        updateTimelineProgress();
      });
    });
  }

  // 3. Concept Design Approvals
  const approveButtons = document.querySelectorAll('.btn-approve');
  const reviseButtons = document.querySelectorAll('.btn-revise');

  approveButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.approval-card');
      const badge = card.querySelector('.approval-status-badge');
      const actions = card.querySelector('.approval-actions');

      if (badge && actions) {
        badge.textContent = 'Approved';
        badge.className = 'approval-status-badge approved';
        actions.innerHTML = `
          <div style="color: #25D366; font-size: 0.9rem; font-family: var(--font-subheading); font-weight: 600; display: flex; align-items: center; gap: 0.25rem; width: 100%; justify-content: center; padding: 0.5rem 0;">
            Approved ✓
          </div>
        `;
      }
    });
  });

  reviseButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.approval-card');
      const badge = card.querySelector('.approval-status-badge');
      
      const feedback = prompt('Please enter your revision requests and design notes:');
      if (feedback !== null && feedback.trim() !== '') {
        const actions = card.querySelector('.approval-actions');
        badge.textContent = 'Revision Requested';
        badge.className = 'approval-status-badge';
        badge.style.backgroundColor = 'rgba(184, 124, 104, 0.1)';
        badge.style.color = 'var(--accent-clay)';
        
        if (actions) {
          actions.innerHTML = `
            <div style="font-size: 0.8rem; color: var(--text-secondary); width: 100%; border-top: 1px dashed var(--border-color); padding-top: 0.75rem;">
              <span style="font-weight: 700; color: var(--accent-clay);">Revision Notes:</span> "${feedback}"
              <button class="btn btn-secondary btn-sm" style="margin-top: 0.5rem; width: 100%;" onclick="location.reload()">Reset Approval Status</button>
            </div>
          `;
        }
      }
    });
  });

  // 4. Meeting Scheduler Mock
  const schedulerForm = document.getElementById('dashboard-scheduler');
  if (schedulerForm) {
    schedulerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dateVal = document.getElementById('sched-date').value;
      const timeVal = document.getElementById('sched-time').value;
      
      if (dateVal && timeVal) {
        alert(`Meeting successfully scheduled! \nDate: ${dateVal} \nTime: ${timeVal} \nOur designers will send a Google Meet invite to your registered email shortly.`);
        schedulerForm.reset();
      } else {
        alert('Please select a valid date and time slot.');
      }
    });
  }
});
