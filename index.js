let express = require('express');
var mongoose = require('mongoose');
let enquiryModel = require('./App/models/enquiry.model');
const { enquiryRead, enquiryDelete, enquiryUpdate, enquiryInsert } = require('./App/controllers/web/userEnquiryController');
const enquiryRoutes = require('./App/routes/web/enquiryRoutes');
require('dotenv').config();

let cors = require('cors')
let app = express();
app.use(cors());

app.use(express.json());

app.use("/web/api/user",enquiryRoutes)


mongoose.connect(process.env.DB_URL).then(() => {
  console.log('Connected to MongoDb');

  app.listen(process.env.PORT, () => {
    console.log(`Server is Running on ${process.env.PORT}`);
  });
});

