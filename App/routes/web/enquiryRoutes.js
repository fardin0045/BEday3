let express = require('express');
const { enquiryInsert, enquiryRead, enquiryDelete, enquiryUpdate, home } = require('../../controllers/web/userEnquiryController');

let enquiryRoutes = express.Router();
//Home
enquiryRoutes.get('/',home)
//Insert
enquiryRoutes.post('/enquiry-insert',enquiryInsert);
//Read
enquiryRoutes.get('/enquiry-list',enquiryRead);
//Delete
enquiryRoutes.delete('/enquiry-delete/:id',enquiryDelete);
//Update
enquiryRoutes.put('/enquiry-update/:id',enquiryUpdate);


module.exports = enquiryRoutes;