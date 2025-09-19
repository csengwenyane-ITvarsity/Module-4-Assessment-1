// Enable drag and drop for images with class 'draggable' and allow them to stay where dropped
window.onload = function() {
    var draggables = document.querySelectorAll('.draggable');
    draggables.forEach(function(img) {
        img.draggable = true;
        img.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', null); // for Firefox
            img.classList.add('dragging');
            // Store offset
            var rect = img.getBoundingClientRect();
            e.dataTransfer.setData('offsetX', e.clientX - rect.left);
            e.dataTransfer.setData('offsetY', e.clientY - rect.top);
        });
    });

    document.body.addEventListener('dragover', function(e) {
        e.preventDefault();
    });

    document.body.addEventListener('drop', function(e) {
        var dragging = document.querySelector('.dragging');
        if (dragging) {
            e.preventDefault();
            var offsetX = parseInt(e.dataTransfer.getData('offsetX')) || 0;
            var offsetY = parseInt(e.dataTransfer.getData('offsetY')) || 0;
            dragging.style.position = 'absolute';
            dragging.style.left = (e.clientX - offsetX) + 'px';
            dragging.style.top = (e.clientY - offsetY) + 'px';
            dragging.classList.remove('dragging');
        }
    });
};