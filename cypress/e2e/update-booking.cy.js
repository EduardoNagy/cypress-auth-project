/// <reference types="cypress"/>

describe ('Update booking', () => { 
    
    var token = '' //variável de uso global (fora dos meus cenários de teste)
    var bookingid = ''

    before ('login', () => {
        cy.request ({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/auth',
            body: {
                "username": "admin",     
                "password": "password123" 
            }
        })
            .then((Response) => {
                expect(Response.status).equal(200)
                token = Response.body.token
        })
       
    })

    beforeEach ('Create booking', () => {
        cy.request({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/booking',
            body: {     
                "firstname" : "Eduardo",     
                "lastname" : "Fausto",     
                "totalprice" : 2000,     
                "depositpaid" : true,     
                "bookingdates" : 
                {         
                    "checkin" : "2026-01-01",         
                    "checkout" : "2026-01-07"     
                },     
                "additionalneeds" : "Breakfast" 
            }

        })
            .then((response) => {
                expect(response.status).equal(200)
                expect(response.body.bookingid).to.be.a('number')
                expect(response.body.booking.totalprice).equal(2000)
                bookingid = response.body.bookingid

        })
    })

    it ('Update booking - success', () => {
        cy.request({
            method: 'PUT',
            url:`https://restful-booker.herokuapp.com/booking/${bookingid}`,
            body:{
                	"firstname" : "Eduardo alterado",     
                    "lastname" : "Fausto alterado",     
                    "totalprice" : 3900,     
                    "depositpaid" : true,     
                    "bookingdates" : 
                    {         
                        "checkin" : "2026-01-01",         
                        "checkout" : "2026-01-10"     
                    },     
                    "additionalneeds" : "Breakfast" 
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${token}`,
                //'Cookie': 'token=' + token
            }
        })
        .then((response) => {
            expect(response.status).equal(200)
            expect(response.body.totalprice).equal(3900)
            expect(response.body.firstname).equal('Eduardo alterado')
            expect(response.body.lastname).equal('Fausto alterado')
            expect(response.body.bookingdates.checkin).equal('2026-01-01')
        })        
    })

    it ('Update booking - without token', () => {
        cy.request({
            method: 'PUT',
            url:`https://restful-booker.herokuapp.com/booking/${bookingid}`,
            failOnStatusCode: false,
            body:{
                	"firstname" : "Eduardo alterado",     
                    "lastname" : "Fausto alterado",     
                    "totalprice" : 3900,     
                    "depositpaid" : true,     
                    "bookingdates" : 
                    {         
                        "checkin" : "2026-01-01",         
                        "checkout" : "2026-01-10"     
                    },     
                    "additionalneeds" : "Breakfast" 
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                //'Cookie': 'token=' + token
            }
        })        
    })

       it ('Update booking - invalid token', () => {
        cy.request({
            method: 'PUT',
            url:`https://restful-booker.herokuapp.com/booking/${bookingid}`,
            failOnStatusCode: false,
            body:{
                	"firstname" : "Eduardo alterado",     
                    "lastname" : "Fausto alterado",     
                    "totalprice" : 3900,     
                    "depositpaid" : true,     
                    "bookingdates" : 
                    {         
                        "checkin" : "2026-01-01",         
                        "checkout" : "2026-01-10"     
                    },     
                    "additionalneeds" : "Breakfast" 
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': 'token=123edu'
            }
        })        
    })

})