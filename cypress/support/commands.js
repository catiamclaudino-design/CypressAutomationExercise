// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


Cypress.Commands.add('login', (email, password) => { 

    cy.visit('https://petstore.octoperf.com/actions/Account.action?signonForm=');
    //https://petstore.octoperf.com/actions/Account.action;jsessionid=0170F090BE9796A4777C35667194FB49?signonForm=
    cy.get('[name="username"]').type(email);
    cy.get('#Catalog [name="password"]').clear();
    cy.get('#Catalog [name="password"]').type(password);
    cy.contains('Login').click();
})

Cypress.Commands.add('information', (id, password) => { 

 cy.visit('https://petstore.octoperf.com/actions/Account.action?newAccountForm=');
    cy.get('[name="username"]').click();
    cy.get('[name="username"]').type(id);
    cy.get('[name="username"]')
      .should('have.value', id)
    
    cy.get('#Catalog [name="password"]').click();
    cy.get('#Catalog [name="password"]').type(password);
    cy.get('#Catalog [name="password"]')
      .should('have.value', password)
    
    cy.get('#Catalog [name="repeatedPassword"]').click();
    cy.get('#Catalog [name="repeatedPassword"]').type(password);
 
    cy.get('#Catalog [name="repeatedPassword"]')
      .should('have.value', password)
})



Cypress.Commands.add('account', (Name, lastName,email, phone, address1, address2, city, state, zip, country) => { 

    cy.get('#Catalog [name="account.firstName"]').click()
        .type(Name)
        .should('have.value', Name)

    cy.get('#Catalog [name="account.lastName"]').click()
        .type(lastName)
        .should('have.value', lastName)
    
    cy.get('#Catalog [name="account.email"]').click();
    cy.get('#Catalog [name="account.email"]').type(email);
    cy.get('#Catalog [name="account.email"]')
      .should('have.value', email)
    
    cy.get('#Catalog [name="account.phone"]').click();
    cy.get('#Catalog [name="account.phone"]').type(phone);

    cy.get('#Catalog [name="account.phone"]')
      .should('have.value', phone)
    
    cy.get('#Catalog [name="account.address1"]').click();
    cy.get('#Catalog [name="account.address1"]').type(address1);
    // The address 1 input field now has the value 'miseria'.
    cy.get('#Catalog [name="account.address1"]')
      .should('have.value', address1)
    
    cy.get('#Catalog [name="account.address2"]').click();
    cy.get('#Catalog [name="account.address2"]').type(address2);
    cy.get('#Catalog [name="account.address2"]')
      .should('have.value', address2)
    
    cy.get('#Catalog [name="account.city"]').click();
    cy.get('#Catalog [name="account.city"]').type(city);
    cy.get('#Catalog [name="account.city"]')
      .should('have.value', city)
    
    cy.get('#Catalog [name="account.state"]').click();
    cy.get('#Catalog [name="account.state"]').type(state);
    cy.get('#Catalog [name="account.state"]')
      .should('have.value', state)
    
    cy.get('#Catalog tr:nth-child(10) td:nth-child(2)').click();
    cy.get('#Catalog [name="account.zip"]').click();
    cy.get('#Catalog [name="account.zip"]').type(zip

    );

    cy.get('#Catalog [name="account.zip"]')
      .should('have.value', zip)
    
    cy.get('#Catalog [name="account.country"]').click();
    cy.get('#Catalog [name="account.country"]').type(country);


})

Cypress.Commands.add('profile', (language, category, option, ) => { 

    cy.get('#Catalog [name="account.languagePreference"]').select(language);
    cy.get('#Catalog [name="account.languagePreference"]')
      .should('have.value', language)
    
    cy.get('#Catalog [name="account.favouriteCategoryId"]').select(category);

    cy.get('#Catalog [name="account.favouriteCategoryId"]').should('have.value', category)

    cy.get('#Catalog option:nth-child(2)').should('be.selected')
    
    cy.get('#Catalog [name="account.listOption"]').check();
    cy.get('#Catalog [name="account.listOption"]').should('be.checked');
    
    cy.get('#Catalog [name="account.bannerOption"]').check();
    cy.get('#Catalog [name="account.bannerOption"]').should('be.checked');
    cy.get('#Catalog [name="newAccount"]').click();
  
})



Cypress.Commands.add('productSearch', (product) => {
    //simular teclas ex: enter
    //cy.get('#Catalog [name="keyword"]').type(product)
    //cy.get('#Catalog [name="keyword"]').type('fish{enter}')
    //search on F12 [name="searchProducts"]
    //cy.get('#Catalog [name="searchProducts"]').click();
    //cy.press(Cypress.Keyboard.Keys.ENTER)
    cy.get('[name="keyword"]').type(`${product}{enter}`)
 
})



Cypress.Commands.add('productSearch', (product) => {
  cy.get('[name="keyword"]')
    .clear()
    .type(`${product}{enter}`);
});



//Cypress.Commands.add('productSearch', (product) => {
    //cy.get('#SearchContent [name="keyword"]')
    // .click();
    // .type(`${product}{enter}`);
    //i é case insentive
    //cy.get('#Catalog').invoke('text').should('match', /product/i);;
