/// <reference types="cypress" />

describe ('Update Booking', () => {

    var token = ''
    var bookingId = ''
    
    before('do login', () => {
        cy.request({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/auth/',
            body: {
                "username": "admin",
                "password": "password123"
            }
        }).then((response) => {
            expect(response.status).to.eql(200)
             token = response.body.token

        })
        
    })

    beforeEach(() =>{
        cy.request({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/booking/',
            body:{
                 "firstname" : "Emy",     
 			     "lastname" : "Brown",     
 			     "totalprice" : 222,     
 			     "depositpaid" : true,     
 			     "bookingdates" : {         
				    "checkin" : "2026-01-01",         
				    "checkout" : "2026-01-01"     },     
 				    "additionalneeds" : "Janta" 
            }
        }).then((response) => {
            expect(response.status).to.eql(200)
            expect(response.body.bookingId).not.to.be.a('number')
            expect(response.body.booking.totalprice).to.eql(222)
            bookingId = response.body.bookingid
        })
    })
    
    it('Update Booking', () => {
        cy.request({
            method: 'PUT',
            url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
            faillOnStatusCode: false,
            body: {
                 "firstname" : "Emy",     
 			      "lastname" : "BrownN",     
 			      "totalprice" : 222,     
 			      "depositpaid" : true,     
 			    "bookingdates" : {         
				    "checkin" : "2026-01-01",         
				    "checkout" : "2026-01-01"     },     
 				    "additionalneeds" : "Janta" 
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${token}`
            }})

        })

    it('Update Booking without token', () => {
        cy.request({
            method: 'PUT',
            url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
            faillOnStatusCode: false,
            body: {
                 "firstname" : "Emy",     
 			     "lastname" : "BrownN",     
 			     "totalprice" : 800,     
 			     "depositpaid" : true,     
 			        "bookingdates" : {         
				        "checkin" : "2026-01-01",         
                        "checkout" : "2026-01-01"     },     
                        "additionalneeds" : "Janta" 
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                //'Cookie': `token=${token}`
            }
        }).then((response) => {
            expect(response.status).to.eql(200)
            expect(response.body.totalprice).to.eql('800')
        })

        })
        
    
    it('Update Booking with invalid token', () => {
        cy.request({
            method: 'PUT',
            url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
            faillOnStatusCode: false,
            body: {
                 "firstname" : "Emy",     
 			     "lastname" : "BrownN",     
 			     "totalprice" : 222,     
 			     "depositpaid" : true,     
 			    "bookingdates" : {         
				    "checkin" : "2026-01-01",         
				    "checkout" : "2026-01-01"     },     
 				    "additionalneeds" : "Janta" 
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=aaaa`
            }})

        })
    })