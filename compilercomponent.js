import React, { useState } from 'react';

const templates = {
    basic: {
        html: '<div>Hello, World!</div>',
        css: 'div { color: blue; }',
        js: 'console.log("Hello from JS!");'
    },
    blog: {
        html: '<div class="blog"><h1>My Blog</h1><p>Welcome to my blog!</p></div>',
        css: '.blog { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; }',
        js: ''
    }
};

const CompilerComponent = ({ onCompile }) => {
    const [htmlCode, setHtmlCode] = useState('');
    const [cssCode, setCssCode] = useState('');
    const [jsCode, setJsCode] = useState('');

    const loadTemplate = (templateName) => {
        const template = templates[templateName];
        if (template) {
            setHtmlCode(template.html);
            setCssCode(template.css);
            setJsCode(template.js);
        }
    };

    const handleCompile = () => {
        const compiledCode = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Compiled Website</title>
    <style>
        ${cssCode}
    </style>
</head>
<body>
    ${htmlCode}
    <script>
        ${jsCode}
    </script>
</body>
</html>
        `;
        if (onCompile) {
            onCompile(compiledCode);
        }
    };

    return (
        <div>
            <h2>Website Compiler</h2>
            <div>
                <h3>Templates</h3>
                <button onClick={() => loadTemplate('basic')}>Basic Template</button>
                <button onClick={() => loadTemplate('blog')}>Blog Template</button>
            </div>
            <div>
                <h3>HTML</h3>
                <textarea
                    value={htmlCode}
                    onChange={(e) => setHtmlCode(e.target.value)}
                    placeholder="Enter your HTML code here..."
                />
            </div>
            <div>
                <h3>CSS</h3>
                <textarea
                    value={cssCode}
                    onChange={(e) => setCssCode(e.target.value)}
                    placeholder="Enter your CSS code here..."
                />
            </div>
            <div>
                <h3>JavaScript</h3>
                <textarea
                    value={jsCode}
                    onChange={(e) => setJsCode(e.target.value)}
                    placeholder="Enter your JavaScript code here..."
                />
            </div>
            <button onClick={handleCompile}>Compile</button>
        </div>
    );
};

export default CompilerComponent;
