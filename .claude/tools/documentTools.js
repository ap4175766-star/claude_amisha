const docs = {
  "deposition.md":
    "This deposition covers the testimony of Angela Smith, P.E.",
  "report.pdf":
    "The report details the state of a 20m condenser tower.",
  "financials.docx":
    "These financials outline the project's budget and expenditures",
};

function readDocument(docId) {
  if (!docs[docId]) {
    throw new Error(`Doc ${docId} not found`);
  }

  return docs[docId];
}

function editDocument(docId, oldStr, newStr) {
  if (!docs[docId]) {
    throw new Error(`Doc ${docId} not found`);
  }

  docs[docId] = docs[docId].replace(oldStr, newStr);

  return docs[docId];
}

module.exports = {
  readDocument,
  editDocument,
};