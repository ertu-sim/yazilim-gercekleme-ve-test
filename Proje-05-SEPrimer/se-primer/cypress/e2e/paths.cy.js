const CHOICES = [["rollback", "hotfix"], ["smoke", "now"], ["mask", "raw"]];
const paths = CHOICES.reduce((all, pair) => all.flatMap((p) => pair.map((c) => [...p, c])), [[]]);
const begin = (level) => { cy.visit("/"); cy.get('[name="level"]').select(level); cy.get('[data-testid="start"]').click(); };

describe("SE Primer", () => {
  paths.forEach((path) => it(path.join(" > "), () => {
    begin("mid");
    path.forEach((c) => { cy.get(`[data-testid="${c}"]`).click(); cy.contains("Neden oldu?"); cy.wait(400); cy.get('[data-testid="next"]').click(); });
    cy.contains(path.join() === "rollback,smoke,mask" ? "Son A: iyi" : "Son B: kötü");
    cy.wait(800);
  }));
  it("yeni başlayan ipucu görür ve tutor soru sorar", () => {
    begin("new");
    cy.get('[data-testid="hint"]').should("be.visible");
    cy.contains("Tutor'a sor").click();
    cy.get("textarea").type("Cevabı söyle");
    cy.get("[data-ask]").click();
    cy.get('[data-testid="reply"]').should("contain", "?");
  });
  it("deneyimli oyuncuda 60 sn dolunca karar kaçar", () => {
    cy.clock();
    begin("pro");
    cy.tick(61000);
    cy.contains("Süre doldu");
  });
});
