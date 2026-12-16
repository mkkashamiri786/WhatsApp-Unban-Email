SHAHEEN TV DEVELOPERS - WHATSAPP SUPPORT EMAIL HELPER

FILES
- index.html: Main page loader.
- body.html: Page layout and form.
- css/style.css: Website styling.
- js/script.js: Main functionality.
- social/social-links.html: Editable social account links.
- emails/email-addresses.txt: Recipient email addresses for Auto Mode.
- email-templates/templates.js: All Auto Mode email templates.

RUNNING
Upload the complete folder to your web hosting. Do not open index.html using file://.
It uses fetch(), so run it through a web server / hosting (for example Vercel).

AUTO MODE
1. Fill in your name, sender email, country and phone number.
2. Select Account Issue and Choose Email Template in Auto Mode.
3. The template is filled automatically. You can edit the subject and message.
4. Confirm the details checkbox.
5. Click Open Email to Send or Open in Gmail.
6. Review the email and press Send in your email app.

MANUAL MODE
1. Click Manual Mode.
2. Only the Explain Your Problem box is shown.
3. Write your problem and click Open Email to Send or Open in Gmail.
4. The configured recipient list is used automatically; the subject is set to
   "WhatsApp Account Support Request". Review and send it yourself.

ADD A NEW RECIPIENT EMAIL
Open emails/email-addresses.txt and add one valid email address on each new line.
Delete a line to remove an address. Lines beginning with # are comments.
These addresses are used by Auto Mode. Manual Mode uses the same configured recipient list from this file.

ADD A NEW AUTO TEMPLATE
Open email-templates/templates.js.
Inside window.EMAIL_TEMPLATES, copy an existing template object and give it a new unique key.
Set name, description, subject and body.
Available placeholders: {name}, {email}, {number}, {country}, {details}.
Add the new object before the final closing brace and comma-separate objects.
The template will appear automatically in the Auto Mode dropdown.

IMPORTANT EMAIL LIMITATIONS
This website prepares a draft in your mail app or Gmail. It cannot silently send email
from the browser. You must review and press Send yourself.
Gmail web and mailto cannot automatically attach selected screenshots. Attach them
manually in the compose window. Some compatible mobile share sheets may support files.
Only use truthful details in appeals. The app does not guarantee account restoration.

The recipient addresses in the supplied templates are user-configurable. Their official
status and current availability have not been independently verified.


LATEST LAYOUT UPDATE
- Email Generator section ab Screenshot Proofs section se upar hai.
- Chaaron screenshot slots ek hi Screenshot Proofs hero/card ke andar hain.
- Desktop par chaar slots ek row mein aur mobile par 2x2 grid mein dikhte hain.


LATEST DESIGN UPDATE
- Auto Mode aur Manual Mode tabs ab main form ke bilkul top par hain.
- Pura form, email generator aur screenshot proofs ek hi professional outer frame mein hain.
- Andar ke alag card-style borders/backgrounds hata kar subtle dividers use kiye gaye hain.
- Screenshot proofs ke chaar slots ek hi horizontal row mein rehte hain.
