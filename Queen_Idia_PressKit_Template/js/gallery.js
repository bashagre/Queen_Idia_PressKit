
document.querySelectorAll('.image-grid').forEach(grid => {
    const folder = grid.dataset.folder;
    fetch(folder + '/images.json')
        .then(r => r.json())
        .then(images => {
            images.forEach(img => {
                const i = document.createElement('img');
                i.src = folder + '/' + img;
                grid.appendChild(i);
            });
        });
});
