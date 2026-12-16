🦅 SHAHEEN TV DEVELOPERS

WhatsApp Support Email Helper

A professional web-based tool designed to help users prepare WhatsApp account support and appeal emails using Auto Mode and Manual Mode.

📁 Project Structure

SHAHEEN-TV-EMAIL-HELPER/ │ ├── index.html ├── body.html │ ├── css/ │ └── style.css │ ├── js/ │ └── script.js │ ├── social/ │ └── social-links.html │ ├── emails/ │ └── email-addresses.txt │ └── email-templates/ └── templates.js 

🚀 Installation & Setup

Download or clone this repository.

Upload the complete project folder to your web hosting.

Deploy it using a hosting platform such as Vercel.

Open your deployed website URL in a browser.

Important: Do not open index.html directly using file://. The project uses JavaScript fetch() functionality and must run through a web server or hosting environment.

⚙️ Features & Usage

1. Auto Mode

Auto Mode helps users generate structured WhatsApp support emails using predefined templates.

How to use:

Enter your name.

Enter your sender email address.

Select your country.

Enter your phone number.

Select an Account Issue.

Choose an Email Template.

The subject and message will be generated automatically.

Edit the subject or message if needed.

Confirm the details checkbox.

Click Open Email to Send or Open in Gmail.

Review your email and press Send from your email application.

2. Manual Mode

Manual Mode allows users to write their support requests without selecting an automatic template.

How to use:

Select Manual Mode.

Enter your problem in the Explain Your Problem box.

Write your support request.

Click Open Email to Send or Open in Gmail.

Review the prepared email and send it manually.

Manual Mode automatically uses:

Configured recipient email addresses.

Subject: WhatsApp Account Support Request

Your manually written problem description.

📸 Screenshot Proofs

The website includes a dedicated Screenshot Proofs section.

Four screenshot upload slots.

All four slots are inside one Screenshot Proofs section.

Desktop layout: Four slots in a single row.

Mobile layout: Responsive 2×2 grid.

Note: Gmail web and standard mailto: links cannot automatically attach selected screenshots. You must attach screenshots manually in your email compose window.

📧 Manage Recipient Email Addresses

You can easily add or remove recipient email addresses.

File location:

emails/email-addresses.txt 

Instructions:

Add one valid email address per line.

Delete an existing line to remove an address.

Lines beginning with # are treated as comments.

Example:

support@example.com help@example.com # This is a comment 

The configured recipient list is used by both Auto Mode and Manual Mode.

📝 Add New Auto Email Templates

You can create your own email templates.

File location:

email-templates/templates.js 

Inside window.EMAIL_TEMPLATES:

Copy an existing template object.

Give it a new unique key.

Add a template name.

Add a description.

Write the email subject.

Write the email body.

Add the new object before the final closing brace.

Available Placeholders:

PlaceholderDescription{name}User's name{email}Sender email{number}WhatsApp phone number{country}User's country{details}Problem description 

New templates automatically appear in the Auto Mode dropdown.

🎨 Latest UI & Design Updates

The website includes the following layout improvements:

Auto Mode and Manual Mode tabs are positioned at the top of the main form.

The entire form, Email Generator and Screenshot Proofs are inside one professional outer frame.

Unnecessary individual card borders and backgrounds have been removed.

Subtle dividers provide a cleaner layout.

Email Generator appears above Screenshot Proofs.

All four screenshot slots remain in one horizontal row on desktop.

Mobile devices display screenshot slots in a responsive 2×2 grid.

⚠️ Important Notes & Limitations

This website prepares email drafts; it does not silently send emails.

Users must review and manually press Send in their email application.

Gmail and mailto: cannot automatically attach selected screenshots.

Some compatible mobile share sheets may support file attachments.

Always provide accurate and truthful information in WhatsApp support appeals.

Account restoration is not guaranteed.

Recipient email addresses are configurable and their official status or current availability has not been independently verified.

👨‍💻 Developer & Credits

SHAHEEN TV DEVELOPERS

Developed and maintained by Muhammad Kashif Sultan.

Website: https://shaheeninfo.vercel.app

YouTube: https://youtube.com/@shaheentvofficial

Telegram: https://t.me/shaheen_dev_786

WhatsApp Channel: https://whatsapp.com/channel/0029VbC00DNGk1FsWn1fqL1j

📜 License

This project is provided for personal and educational use. Users are responsible for the accuracy of the information and recipient addresses they configure.

© 2026 SHAHEEN TV DEVELOPERS. All Rights Reserved.