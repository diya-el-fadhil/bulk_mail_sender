/**
 * Bulk Mailer — Google Apps Script backend.
 * Each visitor sends from THEIR OWN Gmail account (no passwords involved).
 */

var EMAIL_RE = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/;

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Bulk Mailer')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Who is using the app and how many emails they can still send today. */
function getInfo() {
  return {
    email: Session.getActiveUser().getEmail(),
    quota: MailApp.getRemainingDailyQuota()
  };
}

/**
 * Sends one batch of recipients.
 * payload = { recipients: [], subject, body, fromName, files: [{name, data(base64)}] }
 */
function sendBatch(payload) {
  var recipients = payload.recipients || [];
  if (!payload.subject || !payload.body) {
    throw new Error('Subject and message are required.');
  }
  if (MailApp.getRemainingDailyQuota() < recipients.length) {
    throw new Error('Daily Gmail sending limit reached. Try again tomorrow.');
  }

  var blobs = (payload.files || []).map(function (f) {
    return Utilities.newBlob(Utilities.base64Decode(f.data), 'application/pdf', f.name);
  });

  var results = [];
  recipients.forEach(function (to) {
    if (!EMAIL_RE.test(to)) {
      results.push({ email: to, ok: false, error: 'Invalid email address' });
      return;
    }
    try {
      var options = { to: to, subject: payload.subject, body: payload.body, attachments: blobs };
      if (payload.fromName) options.name = payload.fromName;
      MailApp.sendEmail(options);
      results.push({ email: to, ok: true });
    } catch (err) {
      results.push({ email: to, ok: false, error: String(err) });
    }
  });
  return results;
}
