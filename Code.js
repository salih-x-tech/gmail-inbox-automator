function sortInbox() {
  var rules = [
    { query: "category:promotions in:inbox", label: "Newsletters" },
    { query: "from:(linkedin.com OR instagram.com) in:inbox", label: "Newsletters" },
    { query: "from:(github.com OR railway.app OR mongodb.com OR clickup.com) in:inbox", label: "GitHub & Dev Tools" },
    { query: "from:(coursera.org OR udemy.com) in:inbox", label: "Coursework/University" },
    { query: "subject:(internship OR \"job opportunity\" OR hiring) in:inbox", label: "Jobs & Internships" }
  ];

  rules.forEach(function(rule) {
    var label = GmailApp.getUserLabelByName(rule.label);
    var threads = GmailApp.search(rule.query, 0, 20);

    threads.forEach(function(thread) {
      thread.addLabel(label);
      thread.moveToArchive();
      thread.markRead();
    });

    Logger.log(rule.label + ": processed " + threads.length + " threads");
  });
}