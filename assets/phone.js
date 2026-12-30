// Phones open the computer layout straight away, without "Desktop site". Pinch to zoom still works.
// To go back to the normal phone layout, delete this file and its line in index.html.
if(Math.min(screen.width,screen.height)<700)document.querySelector('meta[name=viewport]').content='width=910';
