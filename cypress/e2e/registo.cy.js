describe('Pet Store Register', () => {
  it('New Account', () => {
    //cy.visit('https://example.cypress.io');
    //cy.visit('https://mochajs.org');
    //cy.information('Stella', '4520') -> 1st time running
    cy.information('Stella' + Date.now(), '4520')
    
    cy.account('Stella','Claudino','stella@dog.com','912470352','Luxúria pecado mortal', 'numero 10',
        'Sertanejo', 'Sofrencia', '254014','Nenhures', )
    
    cy.profile('japanese', 'DOGS', '')

  })
})

describe('Compra Loggado', () => {
  beforeEach(() => {
         cy.login('Stella', '4520');
     });
      it('Login', () => {
         cy.contains('Welcome Stella!').invoke('text').should('contains', 'Welcome Stella!');
         //cy.get("#WelcomeContent").should("be.visible");
 
     });
 
     it('Product Search', () => {
         cy.productSearch('Angelfish');

})
 

        
     });

























//Codigo Joana do Before Each:
// describe('PetStoreTests', () => {
 
//     beforeEach(() => {
//         cy.login('dakeluzu', '1234');
//     });
 
//     it('Login', () => {
//         cy.contains('Welcome Kay!').invoke('text').should('contains', 'Welcome Kay!');
//     });
 
//     it('Product Search', () => {
//         cy.productSearch('Persian');
        
//     });
 
// });