import { VElement } from '../framework/VElement.js';
import { Router } from '../framework/Router.js';
import { Store } from '../framework/Store.js';


export const store = new Store({
    todos: [],
    filter: 'all'
});

const router = new Router({
    '/': () => store.updateState({ filter: 'all' }),
    '/active': () => store.updateState({ filter: 'active' }),
    '/completed': () => store.updateState({ filter: 'completed' })
});

function render() {
    try {
        const { todos, filter } = store.getState();
        const filteredTodos = todos.filter(todo => {
            if (filter === 'all') return true;
            if (filter === 'active') return !todo.completed;
            return todo.completed;
        });

        const noCompletedTodos = todos.filter(todo => !todo.completed).length;
        const CompletedTodo = todos.filter(todo => todo.completed).length;

        const todoItems = filteredTodos.map(todo =>
            new VElement('li', { class: `${todo.editing ? 'editing' : ''} ${todo.completed ? 'completed' : ''}` }, [
                todo.editing ?
                new VElement('input', {
                    class: 'edit',
                    type: 'text',
                    value: todo.text,
                    onblur: (event) => handleEditBlur(event, todo.id),
                    onkeypress: (event) => handleEditKeyPress(event, todo.id)
                }) :
                new VElement('div', { class: 'view' }, [
                    new VElement('input', {
                        class: 'toggle',
                        type: 'checkbox',
                        id: `toggle-${todo.id}`,
                        checked: todo.completed,
                        onchange: () => toggleTodo(todo.id)
                    }),
                    new VElement('label', {
                        for: `toggle-${todo.id}`,
                        ondblclick: () => editTodo(todo.id)
                    }, [todo.text]),
                    new VElement('button', {
                        class: 'destroy',
                        onclick: () => deleteTodo(todo.id)
                    })
                ])
            ])
        );

        const todoList = new VElement('main', { class: 'main' }, [
            new VElement('div', {class:`${todos.length > 0 ? 'toggle-all-container' : 'hidden'}`}, [
                new VElement('input', {class:'toggle-all', id:'toggle-all', type:'checkbox', onclick : () => checkAll()}),
                new VElement('label', {for:'toggle-all'}, 'Mark all as complete')
            ]),
            new VElement('ul', { class: 'todo-list' }, todoItems)
        ]);

        const checkAll = () => {
            todos.forEach(todo => toggleTodo(todo.id));
        }

        const footerFilters = [
            { name: 'All', path: '/' },
            { name: 'Active', path: '/active' },
            { name: 'Completed', path: '/completed' }
        ].map(f => 
            new VElement('li', {}, [
                new VElement('a', {
                    class: filter === f.path.slice(1) ? 'selected' : '',
                    onclick: () => router.navigate(f.path)
                }, [f.name])
            ])
        );

        const app = new VElement('section', {class : 'todoapp'}, [
            new VElement('header', { class: 'header' }, [
                new VElement('h1', {}, ['todos']),
                new VElement('input', { class: 'new-todo', id: 'todo-input', type: 'text', placeholder: 'What needs to be done?', onkeypress: handleKeyPress }, [])
            ]),
            todoList,
            new VElement('footer', { class: `${todos.length > 0 ? 'footer' : 'hidden'}` }, [
                new VElement('span', { class: 'todo-count' }, [`${noCompletedTodos} items left`]),
                new VElement('ul', { class: 'filters' }, footerFilters),
                new VElement('button', { class: `${CompletedTodo > 0 ? 'clear-completed' : 'hidden'}`, onclick: () => clearCompleted() }, ['Clear completed'])
            ])
        ]);

        const footer = new VElement('footer', {class : 'info'}, [
            new VElement('p', {}, 'Double-click to edit a todo'),
            new VElement('p', {}, 'Created by the TodoMVC Team'),
            new VElement('p', {}, [
                'Part of ',
                new VElement('a', {href : "http://todomvc.com"}, 'TodoMVC')
            ])
        ])

        const root = document.getElementById('root');
        root.innerHTML = '';  
        
        function toggleTodo(id) {
            const todos = store.getState().todos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            );
            store.updateState({ todos });
        }
        
        function deleteTodo(id) {
            const todos = store.getState().todos.filter(todo => todo.id !== id);
            store.updateState({ todos });
        }

        function clearCompleted() {
            const todos = store.getState().todos.filter(todo =>!todo.completed);
            store.updateState({ todos });
        }
        
        function editTodo(id) {
            const todos = store.getState().todos.map(todo =>
                todo.id === id ? { ...todo, editing: true } : todo
            );
            store.updateState({ todos });
        }
        root.appendChild(app.render());
        root.appendChild(footer.render());
    } catch (error) {
        console.error('Error rendering app:', error);
    }
}

function addTodo(event) {
    event.preventDefault();
    const input = document.getElementById('todo-input');
    const text = input.value.trim();
    if (text) {
        store.updateState({
            todos: [...store.getState().todos, { id: Date.now(), text, completed: false, editing: false }]
        });
        input.value = '';
    }
}

function handleEditKeyPress(event, id) {
    if (event.key === 'Enter') {
        event.preventDefault();
        saveEdit(id, event.target.value);
        event.target.blur();
    }
}

function handleEditBlur(event, id) {
    saveEdit(id, event.target.value);
}

function saveEdit(id, newText) {
    if (newText === undefined || newText.trim() === '') {
        console.error('New text is undefined or empty');
        return;
    }

    const todos = store.getState().todos.map(todo =>
        todo.id === id ? { ...todo, text: newText.trim(), editing: false } : todo
    );
    store.updateState({ todos });
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        addTodo(event);
    }
}

function startApp() {
    store.subscribe(render);
    router.route(window.location.pathname || '/');
    render();
}

export { startApp, render };
