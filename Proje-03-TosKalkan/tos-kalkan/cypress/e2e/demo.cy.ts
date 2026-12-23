describe("ToS Kalkan demo", () => {
  it("riskli sayfada puan ve doğrulanmış alıntılar", () => {
    cy.visit("/demo/risky.html");
    cy.contains("hukuki tavsiye vermez").should("be.visible");
    cy.contains("Risk puanı: 100/100").scrollIntoView();
    cy.get("#out article").should("have.length", 6);
    cy.contains("Alıntı doğrulandı").scrollIntoView();
    cy.wait(5000);
  });
  it("eksik metinde dürüst belirsizlik", () => {
    cy.visit("/demo/vague.html");
    cy.contains("Kesin konuşmak mümkün değil").scrollIntoView();
    cy.contains("başka belgelere atıf");
    cy.wait(5000);
  });
});
