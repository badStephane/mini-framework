class VElement {
    constructor(tag, attrs, children) {
        this.tag = tag;
        this.attrs = attrs;
        this.children = Array.isArray(children) ? children : (children ? [children] : []);
    }

    render() {
        const element = document.createElement(this.tag);
        Object.keys(this.attrs).forEach(attr => {
            if (attr.startsWith('on') && attr !== 'onclick') {
                const eventType = attr.substring(2).toLowerCase();
                element.addEventListener(eventType, this.attrs[attr]);
            } else if (attr === 'onclick') {
                element.onclick = (event) => {
                    event.preventDefault();
                    this.attrs[attr](event);
                };
            } else {
                element.setAttribute(attr, this.attrs[attr]);
            }
        });

        
        this.children.forEach(child => {
            const childElement = child instanceof VElement ? child.render() : document.createTextNode(child);
            element.appendChild(childElement);
        });
        return element;
    }
}




class Router {
    constructor(routes) {
        this.routes = routes;
        window.onpopstate = () => this.route(window.location.pathname);
    }

    route(path) {
        const action = this.routes[path];
        if (action) action();
    }

    navigate(path) {
        history.pushState({}, "", path);
        this.route(path);
    }
}


class Store {
    constructor(initialState) {
        this.state = initialState;
        this.listeners = [];
    }

    getState() {
        return this.state;
    }

    updateState(updater) {
        this.state = {...this.state, ...updater};
        this.listeners.forEach(listener => listener(this.state));
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => this.listeners = this.listeners.filter(l => l !== listener);
    }
}


function attachEvents(element, events) {
    for (const [event, handler] of Object.entries(events)) {
        element.addEventListener(event, handler);
    }
}
