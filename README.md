# Framework Documentation

This framework is a lightweight JavaScript library for building user interfaces. It provides a simple and intuitive API for creating components, handling events, and managing application state.

### Features
 - Component-based architecture
 - Event handling
 - State management
 - Routing

### Start 

To start using this framework, you should initialize the application and add VElement to it and finally render the application:
```js
// app.js VElement(tag: any, attrs: any, children: any)
const app = new VElement()

// add your components to the application and Render the application
const root = document.getElementById('root');
root.innerHTML = ''; 

root.appendChild(app.render())
```

### Creating an Element
To create an element, you instantiate a new VElement. The constructor takes three arguments: the tag name, an object of attributes, and an array of children.

In this example, we're creating a `div` element:
```js
const div = new VElement("div", {}, [])
```

### Creating an Event
To create an event, you use the `on` keyword on a VElement attribute. This object takes two values [key: value]: the key is the event and the value is a callback function.

```js
const clear = new VElement('button', { class: `${CompletedTodo > 0 ? 'clear-completed' : 'hidden'}`, onclick: () => clearCompleted() }, ['Clear completed'])
clear
```

In this example, we're creating a `click` event on the `clear` button 
that calls `clearCompleted()` function.

### Nesting Elements
To nest elements, you use the array of children in the VElement. This takes any number of VElement instances.

```js
const app = new VElement('header', { class: 'header' }, [
                new VElement('h1', {}, ['todos']),
                new VElement('input', { class: 'new-todo', id: 'todo-input', type: 'text', placeholder: 'What needs to be done?', onkeypress: handleKeyPress }, [])
            ]),
```

In this example, we're adding the `h1` and `input` tags as children of the `header` element.


### Adding Attributes to an Element
To add attributes to an element, you pass an object of attributes as the second argument to the VElement constructor.

```js
const title = new VElement("h1", {id: "title"}, []);
```

In this example, we're creating an `h1` element with an `id` of `title`.

### Routing system

The routing system in our framework allows you to manage different views in your single-page application. To implement this, you need to use the new Router class of the application instance. This class should be called just before rendering the application.


```js
const router = new Router({
    '/': () => store.updateState({ filter: 'all' }),
    '/active': () => store.updateState({ filter: 'active' }),
    '/completed': () => store.updateState({ filter: 'completed' })
});

// Render the application

```
In the above example, three routes are defined: "/", "/active", and "/completed". When the user navigates to these paths, the corresponding callback functions (`store.updateState({ filter: 'all' })`) are executed.

In the above example, a `Link` Component named "active" is created and bound to the "/active" route. When this link is clicked, the application will navigate to the "/active" route.

### Why Things Work the Way They Work
This framework uses a component-based architecture, which promotes reusability and separation of concerns. Each component is responsible for its own state and behavior, and can be composed with other components to build complex user interfaces.

The event handling system allows you to easily attach behavior to user interactions, and the state management system ensures that your application's state is always in sync with the UI.

The routing system allows you to build single-page applications with multiple views, without the need for a backend server.