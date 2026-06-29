const mongoose = require('mongoose');
const path = require('path');
const dotenv = require('dotenv');

// Load env configuration
dotenv.config({ path: path.join(__dirname, '../backend/.env') });

const User = require('../backend/src/models/User');
const Project = require('../backend/src/models/Project');
const Task = require('../backend/src/models/Task');
const Comment = require('../backend/src/models/Comment');
const Notification = require('../backend/src/models/Notification');

const seedData = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/smart-task-portal';
    console.log(`Connecting to database: ${connStr}`);
    await mongoose.connect(connStr);
    console.log('Connected. Starting database cleaning...');

    // Clear existing collections
    await User.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});
    await Comment.deleteMany({});
    await Notification.deleteMany({});
    console.log('Collections cleared.');

    // 1. Seed Users
    console.log('Creating user accounts...');
    const adminUser = await User.create({
      name: 'Sahil Admin',
      email: 'admin@smarttask.com',
      password: 'password123',
      role: 'admin',
      avatar: '/uploads/avatar-admin.png',
    });

    const standardUser = await User.create({
      name: 'Alex Developer',
      email: 'user@smarttask.com',
      password: 'password123',
      role: 'user',
      avatar: '/uploads/avatar-user.png',
    });

    console.log(`Admin user created: ${adminUser.email}`);
    console.log(`Standard user created: ${standardUser.email}`);

    // 2. Seed Projects
    console.log('Creating sample projects...');
    const project1 = await Project.create({
      name: 'Smart Task & Team Portal',
      description: 'Build a premium full-stack industry-level task management application with React, Express, and MongoDB.',
      owner: adminUser._id,
      members: [standardUser._id],
      status: 'active',
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days out
    });

    const project2 = await Project.create({
      name: 'Legacy Migration',
      description: 'Archive workspace project representing database updates completed in phase one.',
      owner: adminUser._id,
      members: [],
      status: 'archived',
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    });

    console.log(`Project created: ${project1.name}`);
    console.log(`Project created: ${project2.name}`);

    // 3. Seed Tasks
    console.log('Creating project tasks...');
    const task1 = await Task.create({
      title: 'Configure Mongoose database connection',
      description: 'Implement database.js and set up schema declarations for collections.',
      project: project1._id,
      assignedTo: standardUser._id,
      createdBy: adminUser._id,
      status: 'completed',
      priority: 'high',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    });

    const task2 = await Task.create({
      title: 'Build Drag & Drop Kanban board',
      description: 'Enable HTML5 drag and drop listeners, columns highlighting, and framer-motion transitions.',
      project: project1._id,
      assignedTo: standardUser._id,
      createdBy: adminUser._id,
      status: 'in-progress',
      priority: 'urgent',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    });

    const task3 = await Task.create({
      title: 'Write project presentation details',
      description: 'Construct presentation.md outlining backend routes and software design diagrams.',
      project: project1._id,
      assignedTo: adminUser._id,
      createdBy: adminUser._id,
      status: 'todo',
      priority: 'medium',
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    });

    console.log(`Tasks initialized in ${project1.name}`);

    // 4. Seed Comments
    console.log('Adding discussion comments...');
    await Comment.create({
      task: task2._id,
      user: adminUser._id,
      content: 'Make sure the columns trigger database status updates synchronously upon drops.',
    });

    await Comment.create({
      task: task2._id,
      user: standardUser._id,
      content: 'Added drag start event handlers. Works smoothly on both Firefox and Chrome browsers.',
    });

    // 5. Seed Notifications
    console.log('Adding notification logs...');
    await Notification.create({
      recipient: standardUser._id,
      sender: adminUser._id,
      project: project1._id,
      task: task2._id,
      type: 'task_assigned',
      message: `You have been assigned the task "${task2.title}"`,
    });

    console.log('Database seeding process completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding process encountered failures:', error);
    process.exit(1);
  }
};

seedData();
