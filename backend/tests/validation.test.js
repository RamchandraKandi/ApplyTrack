import test from "node:test";
import assert from "node:assert/strict";

const statuses = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];
function validateApplication(body) {
  const company = String(body.company || "").trim();
  const role = String(body.role || "").trim();
  if (!company || company.length > 100) return false;
  if (!role || role.length > 100) return false;
  if (!statuses.includes(body.status || "Applied")) return false;
  if (body.jobLink && !/^https?:\/\/\S+$/i.test(body.jobLink)) return false;
  if (body.notes && String(body.notes).length > 1000) return false;
  return true;
}

test("accepts a valid application", () => {
  assert.equal(validateApplication({ company: "Frigga Cloud", role: "Developer Intern", status: "Applied" }), true);
});
test("rejects a missing company", () => {
  assert.equal(validateApplication({ company: " ", role: "Developer" }), false);
});
test("rejects an unsupported status", () => {
  assert.equal(validateApplication({ company: "Acme", role: "Engineer", status: "Hired maybe" }), false);
});
test("rejects a URL without http or https", () => {
  assert.equal(validateApplication({ company: "Acme", role: "Engineer", jobLink: "example.com" }), false);
});
test("rejects notes longer than 1000 characters", () => {
  assert.equal(validateApplication({ company: "Acme", role: "Engineer", notes: "x".repeat(1001) }), false);
});
