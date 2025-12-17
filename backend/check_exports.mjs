import * as ctrl from './src/controllers/task.controller.js';
console.log('Exports from task.controller.js ->', Object.keys(ctrl));

// Also try to access the specific handler
console.log('has getTaskById:', typeof ctrl.getTaskById !== 'undefined');
