// script.js
// Purpose: Redirect to gallery page when "Explore Memories" is clicked

document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('enter-btn');

    // Safety check + debug hint
    if (!button) {
        console.error('Could not find button with id="enter-btn"');
        console.info('Make sure the button in HTML has exactly: id="enter-btn"');
        return;
    }

    console.log('Button found – click handler attached');

    button.addEventListener('click', () => {
        console.log('Button clicked → redirecting to gallery.html');
        
        // The actual redirect
        window.location.href = 'gallery.html';

        // Optional alternatives (uncomment one if the main line doesn't work in your environment):
        // window.location.assign('gallery.html');
        // window.location = 'gallery.html';
    });
});