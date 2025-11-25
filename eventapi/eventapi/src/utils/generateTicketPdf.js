const fs = require('fs');
const PDFDocument = require('pdfkit');

const generateTicketPdf = (ticketData, filePath) => {
    const doc = new PDFDocument({
        size: 'A7', // Smaller size for tickets
        margin: 20
    });

    doc.pipe(fs.createWriteStream(filePath));

    // Add event image if provided
    if (ticketData.picture) {
        doc.image(ticketData.picture, {
            fit: [250, 150], // Adjust size to fit ticket
            align: 'center',
            valign: 'top'
        });
        doc.moveDown(0.5); // Add some space after the image
    }

    // Add title with styling
    doc.fontSize(20).font('Helvetica-Bold').text('Event Ticket', {
        align: 'center',
        underline: true
    });
    doc.moveDown(0.5);

    // Add event details with styling
    doc.fontSize(14).font('Helvetica-Bold').text(`Event: ${ticketData.event}`);
    doc.fontSize(12).font('Helvetica').text(`User: ${ticketData.user}`);
    doc.fontSize(12).font('Helvetica').text(`Type: ${ticketData.type}`);
    doc.fontSize(12).font('Helvetica').text(`Quantity: ${ticketData.quantity}`);
    doc.fontSize(12).font('Helvetica').text(`Date: ${ticketData.date}`);
    
    // Add a footer with placeholder information
    doc.moveDown(2);
    doc.fontSize(10).font('Helvetica-Oblique').text('Thank you for using our ticketing system.', {
        align: 'center'
    });
    doc.fontSize(10).font('Helvetica-Oblique').text('Visit us at www.youreventwebsite.com', {
        align: 'center'
    });

    // End the PDF document
    doc.end();
};

module.exports = generateTicketPdf;
