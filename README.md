# Bulk Mailer

Send one email, with PDF attachments, to a list of recipients. Paste emails or upload an Excel file. Each person sends from their own Gmail account, with no passwords.

Runs on Google Apps Script (GitHub Pages can't send email).

## Use the shared link

Open the link, sign in with Google and approve access. You will see an "unverified app" screen: choose **Advanced → Go to Bulk Mailer**.

## Set up your own copy

1. Go to [script.google.com](https://script.google.com) → **New project**.
2. Paste `Code.gs` into `Code.gs`.
3. Add an HTML file named `Index` and paste `Index.html` into it.
4. Project Settings → tick **Show "appsscript.json" manifest file**, then paste `appsscript.json` into it.
5. **Deploy → New deployment → Web app**
   - Execute as: **User accessing the web app**
   - Who has access: **Anyone with a Google account**
6. Copy the web app URL and share it.

## Limits

- Free Gmail: about 100 recipients per day. Google Workspace: about 1,500.
- Total attachments up to 20 MB.
