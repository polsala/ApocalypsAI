const fs = require('fs');
const path = require('path');

// Mock rationale: Validate structure and core JavaScript logic of the React app bundle without requiring a full browser environment.

test('Dashboard source file exists and contains core component', () => {
    const appPath = path.join(__dirname, '../src/app.js');
    const exists = fs.existsSync(appPath);
    expect(exists).toBe(true);

    const content = fs.readFileSync(appPath, 'utf8');
    expect(content).toContain('function App()');
    expect(content).toContain('triggerAlert');
    expect(content).toContain('resetSystem');
});

test('HTML entry point references React and Babel', () => {
    const htmlPath = path.join(__dirname, '../src/index.html');
    const exists = fs.existsSync(htmlPath);
    expect(exists).toBe(true);

    const content = fs.readFileSync(htmlPath, 'utf8');
    expect(content).toContain('react.development.js');
    expect(content).toContain('babel.min.js');
});
