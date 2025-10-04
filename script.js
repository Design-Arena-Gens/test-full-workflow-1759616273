console.log('Test project loaded successfully!');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM content loaded');
    
    const heading = document.querySelector('h1');
    if (heading) {
        heading.style.color = '#007bff';
    }
});