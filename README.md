# Todo App

A powerful, feature-rich to-do list application with local storage functionality. Built with Next.js and React.

## ✨ Features

✅ **Add Tasks** - Create new tasks with ease
✅ **Mark Complete** - Check off completed tasks  
✅ **Delete Tasks** - Remove tasks you no longer need
✅ **Local Storage** - All data persists in browser
✅ **Real-time Updates** - Instant UI updates
✅ **Filter Tasks** - View all, active, or completed tasks
✅ **Task Counter** - See how many tasks you have
✅ **Search Tasks** - Find tasks quickly
✅ **Task Priority** - Set high, medium, or low priority
✅ **Due Dates** - Add deadlines to tasks
✅ **Categories** - Organize tasks by category
✅ **Dark Theme** - Beautiful modern dark interface
✅ **Progress Tracking** - See completion percentage
✅ **Keyboard Shortcuts** - Add tasks with Enter key
✅ **Responsive Design** - Works on all devices
✅ **Export Data** - Download tasks as JSON
✅ **Import Data** - Upload previously exported tasks
✅ **Sort Options** - Sort by date, priority, or due date

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Ckilmow/todo-app.git
cd todo-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 📖 How to Use

### Basic Operations
1. **Add a Task**: Type in the input field and press Enter or click the Add button
2. **Mark Complete**: Click the checkbox next to a task to mark it as done
3. **Delete Task**: Click the delete button (trash icon) to remove a task
4. **Filter**: Use the filter buttons to view all, active, or completed tasks
5. **Clear Completed**: Remove all completed tasks at once

### Advanced Features
1. **Set Priority**: Click the ⚙️ button to expand advanced options and select priority level
2. **Add Due Date**: Set a deadline for your task
3. **Categorize**: Assign tasks to categories (Work, Personal, Shopping, Health, Other)
4. **Search**: Use the search bar to find specific tasks
5. **Sort**: Sort by date, priority, or due date
6. **Export Data**: Click export to download your tasks as JSON
7. **Import Data**: Upload previously saved tasks

## 🎨 Project Structure

```
todo-app/
├── pages/
│   ├── _app.js
│   ├── _document.js
│   └── index.js
├── styles/
│   └── globals.css
├── public/
├── package.json
├── README.md
└── .gitignore
```

## 💾 Local Storage

The app uses browser's `localStorage` API to persist tasks. This means:
- Tasks are saved automatically
- Data persists between browser sessions
- No backend or database needed
- Works offline
- Maximum storage: ~5-10MB depending on browser

## 🔨 Building for Production

```bash
npm run build
npm run start
```

## 🛠️ Technologies Used

- **Next.js** - React framework
- **React** - UI library
- **Local Storage API** - Data persistence
- **CSS3** - Modern styling with gradients and animations
- **Responsive Design** - Mobile-first approach

## ⌨️ Keyboard Shortcuts

- **Enter** - Add new task from input field

## 📊 Task Statistics

- Total number of tasks
- Completed tasks count
- Active tasks count
- Completion percentage
- Progress bar visualization

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 🐛 Known Issues

None currently. Please report issues on GitHub.

## 🚀 Future Enhancements

- [ ] Recurring tasks
- [ ] Desktop notifications
- [ ] Cloud sync
- [ ] Collaboration features
- [ ] Dark/Light theme toggle
- [ ] Subtasks
- [ ] Time tracking
- [ ] Custom themes
- [ ] Mobile app
