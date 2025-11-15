// Wait for the DOM to be fully loaded before running any scripts
document.addEventListener('DOMContentLoaded', () => {

    // --- Get all the interactive elements from the page ---

    // 4. Emergency Route Features
    const emergencyBtn = document.getElementById('emergency-btn');
    const emergencyModal = document.getElementById('emergency-modal');
    const modalCancelBtn = document.getElementById('modal-cancel-btn');
    const modalConfirmBtn = document.getElementById('modal-confirm-btn');

    // 3. Smart Predictor Features
    const leaveTimeSelect = document.getElementById('leave-time-select');
    const datetimePicker = document.getElementById('datetime-picker');

    // 2. Primary Controls & 5. Data Display
    const findRouteBtn = document.getElementById('find-route-btn');
    const routeResultsPanel = document.getElementById('route-results');


    // --- Add Event Listeners ---

    /**
     * EMERGENCY MODAL LOGIC
     * Show the modal when the main emergency button is clicked.
     */
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', () => {
            emergencyModal.classList.remove('hidden');
        });
    }

    /**
     * Hide the modal if the "Cancel" button is clicked.
     */
    if (modalCancelBtn) {
        modalCancelBtn.addEventListener('click', () => {
            emergencyModal.classList.add('hidden');
        });
    }

    /**
     * Hide the modal if the "Confirm" button is clicked.
     * In a real app, this would also trigger the emergency route API call.
     */
    if (modalConfirmBtn) {
        modalConfirmBtn.addEventListener('click', () => {
            console.log('EMERGENCY ROUTE CONFIRMED! Calling API...');
            // Add your emergency API logic here
            emergencyModal.classList.add('hidden');
            
            // You could also clear the map and show a dedicated "EMERGENCY" UI
            alert('Emergency route requested! Follow the map directions immediately.');
        });
    }


    /**
     * SMART PREDICTOR LOGIC
     * Show or hide the Date/Time picker based on the dropdown selection.
     */
    if (leaveTimeSelect) {
        leaveTimeSelect.addEventListener('change', () => {
            if (leaveTimeSelect.value === 'leave-at' || leaveTimeSelect.value === 'arrive-by') {
                // Show the date/time picker
                datetimePicker.classList.remove('hidden');
            } else {
                // Hide it if "Leave Now" is selected
                datetimePicker.classList.add('hidden');
            }
        });
    }

    /**
     * ROUTE RESULTS LOGIC (Simulation)
     * Show the results panel when the "Find Route" button is clicked.
     * In a real app, this would happen after the API call returns data.
     */
    if (findRouteBtn) {
        findRouteBtn.addEventListener('click', () => {
            console.log('Finding route...');
            // In a real app, you'd make an API call here.
            // For this demo, we'll just show the hidden results panel.
            routeResultsPanel.classList.remove('hidden');
        });
    }

});