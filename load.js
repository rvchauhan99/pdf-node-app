const { chromium } = require('playwright');
const path = require('path');

// Sample HTML template with some styling and different elements
const sampleTemplate = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 15px;
            padding: 0;
            color: #333;
        }
        .header {
            background-color: #f5f5f5;
            padding: 20px;
            margin-bottom: 20px;
            border-bottom: 2px solid #ddd;
        }
        .content {
            padding: 20px;
        }
        .info-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin-bottom: 20px;
        }
        .info-item {
            background: #f8f9fa;
            padding: 10px;
            border-radius: 4px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        th {
            background-color: #f5f5f5;
        }
        .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 12px;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Sample PDF Generation Test</h1>
        <p>Generated on: ${new Date().toLocaleString()}</p>
    </div>

    <div class="content">
        <div class="info-grid">
            <div class="info-item">
                <h3>Company Information</h3>
                <p>Name: Test Company</p>
                <p>Email: test@company.com</p>
                <p>Phone: +1234567890</p>
            </div>
            <div class="info-item">
                <h3>Project Details</h3>
                <p>Project ID: PRJ-001</p>
                <p>Status: Active</p>
                <p>Start Date: ${new Date().toLocaleDateString()}</p>
            </div>
        </div>

        <h2>Sample Data Table</h2>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Item</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>1</td>
                    <td>Item A</td>
                    <td>5</td>
                    <td>R 100</td>
                    <td>R 500</td>
                </tr>
                <tr>
                    <td>2</td>
                    <td>Item B</td>
                    <td>3</td>
                    <td>R 200</td>
                    <td>R 600</td>
                </tr>
                <tr>
                    <td>3</td>
                    <td>Item C</td>
                    <td>2</td>
                    <td>R 150</td>
                    <td>R 300</td>
                </tr>
            </tbody>
            <tfoot>
                <tr>
                    <td colspan="4"><strong>Grand Total</strong></td>
                    <td><strong>R 1,400</strong></td>
                </tr>
            </tfoot>
        </table>
    </div>

    <div class="footer">
        <p>This is a sample PDF generated using Playwright</p>
        <p>Page 1 of 1</p>
    </div>
</body>
</html>
`;

// Function to generate PDF
async function generateSamplePDF() {
    let browser;
    try {
        console.log('Starting PDF generation...');

        // Launch browser
        browser = await chromium.launch({
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        
        const context = await browser.newContext();
        const page = await context.newPage();

        // Set content
        await page.setContent(sampleTemplate, {
            waitUntil: 'networkidle'
        });

        console.log('Content loaded, generating PDF...');

        // Generate PDF
        const pdfBuffer = await page.pdf({
            format: 'A4',
            landscape: false,
            printBackground: true,
            margin: {
                top: '20px',
                right: '20px',
                bottom: '20px',
                left: '20px'
            },
            preferCSSPageSize: true
        });

        console.log('PDF generated successfully' ,  pdfBuffer);

        // Save PDF to file
        const fs = require('fs');
        const outputPath = path.join(__dirname, 'sample-output.pdf');
        fs.writeFileSync(outputPath, pdfBuffer);

        console.log(`PDF saved to: ${outputPath}`);

        return {
            success: true,
            filePath: outputPath,
            buffer: pdfBuffer
        };

    } catch (error) {
        console.error('Error generating PDF:', error);
        return {
            success: false,
            error: error.message
        };
    } finally {
        if (browser) {
            await browser.close();
            console.log('Browser closed');
        }
    }
}

// Test function to run the PDF generation
async function runTest() {
    console.log('Starting test...');
    const result = await generateSamplePDF();
    
    if (result.success) {
        console.log('Test completed successfully!');
        console.log('PDF file generated at:', result.filePath);
    } else {
        console.log('Test failed:', result.error);
    }
}

// Export the functions
module.exports = {
    generateSamplePDF,
    runTest
};

// Run the test if this file is run directly
if (require.main === module) {
    runTest().catch(console.error);
}
