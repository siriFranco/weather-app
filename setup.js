const fs = require('fs');
const path = require('path');

const structure = {
  'weather-app': {
    'src': {
      'controllers': {
        'weatherController.js': ''
      },
      'services': {
        'weatherService.js': ''
      },
      'routes': {
        'weatherRoutes.js': ''
      },
      'utils': {
        'formatWeather.js': ''
      },
      'config': {
        'apiConfig.js': ''
      },
      'app.js': ''
    },
    'public': {
      'index.html': '',
      'styles.css': '',
      'app.js': ''
    },
    'tests': {
      'weather.test.js': ''
    },
    '.env': '',
    '.gitignore': '',
    'package.json': '',
    'README.md': ''
  }
};

function createStructure(base, obj) {
  for (let name in obj) {
    const fullPath = path.join(base, name);
    if (typeof obj[name] === 'object') {
      fs.mkdirSync(fullPath, { recursive: true });
      createStructure(fullPath, obj[name]);
    } else {
      fs.writeFileSync(fullPath, obj[name]);
    }
  }
}

createStructure('.', structure);
console.log('✅ Proyecto creado automáticamente');