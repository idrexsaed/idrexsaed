document.addEventListener('DOMContentLoaded', () => {
    const clockElement = document.getElementById('clock');

    function updateClock() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    setInterval(updateClock, 1000);
    updateClock();

    const terminalIcon = document.getElementById('icon-terminal');
    terminalIcon.addEventListener('click', () => {
        createWindow('Terminal');
    });

    function createWindow(title) {
        const desktop = document.getElementById('desktop');

        const windowElement = document.createElement('div');
        windowElement.className = 'window';
        windowElement.style.top = `${Math.random() * 200}px`;
        windowElement.style.left = `${Math.random() * 200}px`;

        const titleBar = document.createElement('div');
        titleBar.className = 'title-bar';
        titleBar.textContent = title;

        const closeButton = document.createElement('button');
        closeButton.className = 'close-button';
        closeButton.textContent = 'X';
        closeButton.addEventListener('click', () => {
            desktop.removeChild(windowElement);
        });

        titleBar.appendChild(closeButton);
        windowElement.appendChild(titleBar);
        desktop.appendChild(windowElement);

        makeDraggable(windowElement);
    }

    function makeDraggable(element) {
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        const titleBar = element.querySelector('.title-bar');

        if (titleBar) {
            titleBar.onmousedown = dragMouseDown;
        } else {
            element.onmousedown = dragMouseDown;
        }

        function dragMouseDown(e) {
            e = e || window.event;
            e.preventDefault();
            pos3 = e.clientX;
            pos4 = e.clientY;
            document.onmouseup = closeDragElement;
            document.onmousemove = elementDrag;
        }

        function elementDrag(e) {
            e = e || window.event;
            e.preventDefault();
            pos1 = pos3 - e.clientX;
            pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;
            element.style.top = (element.offsetTop - pos2) + "px";
            element.style.left = (element.offsetLeft - pos1) + "px";
        }

        function closeDragElement() {
            document.onmouseup = null;
            document.onmousemove = null;
        }
    }
});
