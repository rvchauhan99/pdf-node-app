// Import functions from load.js
const { generateSamplePDF, runTest } = require('./load');

// Import html-pdf-node from load2.js
const html_to_pdf = require('html-pdf-node');
const fs = require('fs');

// Execute load.js PDF generation
async function executeLoad1() {
    console.log('Executing PDF generation from load.js...');
    const result = await generateSamplePDF();
    if (result.success) {
        console.log('PDF generated successfully at:', result.filePath);
    } else {
        console.error('Failed to generate PDF:', result.error);
    }
}

// Execute load2.js PDF generation
async function executeLoad2() {
    console.log('Executing PDF generation from load2.js...');
    const options = { format: 'A4' };
    const file = { content: "<h1>Welcome to html-pdf-node</h1>" };
    
    try {
        const pdfBuffer = await html_to_pdf.generatePdf(file, options);
        fs.writeFileSync('output2.pdf', pdfBuffer);
        console.log('PDF generated successfully at: output2.pdf');
    } catch (error) {
        console.error('Failed to generate PDF:', error);
    }
}

// Execute both functions
async function main() {
    await executeLoad1();
    await executeLoad2();
}

// Run the main function
main().catch(console.error);
            