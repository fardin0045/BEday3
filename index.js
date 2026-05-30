let express = require('express');
var mongoose = require('mongoose');
let enquiryModel = require('./models/enquiry.model');
require('dotenv').config();

let app = express();

app.use(express.json());

console.log('INDEX FILE LOADED');

app.get('/', (req, res) => {
  console.log('HOME HIT');
  res.send('HOME WORKING');
});

app.get('/api', (req, res) => {
  console.log('API HIT');
  res.send('SERVER WORKING');
});
//Insert
app.post('/api/enquiry-insert', (req, res) => {
  let { name, email, phone, message } = req.body;
  let enquiry = new enquiryModel({
    name: name,
    email: email,
    phone: phone,
    message: message,
  });
  enquiry
    .save()
    .then(() => {
      res.send({ status: 1, message: 'Enquiry Saved Successfully' });
    })
    .catch((err) => {
      console.log(err);

      res.send({
        status: 0,
        message: err.message,
      });
    });
});
//Read
app.get('/api/enquiry-list', async (req, res) => {
  let enquiryList = await enquiryModel.find();
  res
    .status(200)
    .json({ status: 1, message: 'Enquiry list', data: [enquiryList] });
});
//Delete
app.delete('/api/enquiry-delete/:id', async (req, res) => {
  let enquiryId = req.params.id;
  let deleteEnquiry = await enquiryModel.deleteOne({ _id: enquiryId });
  res.send({
    status: 1,
    message: 'Deleted Successfully',
    deleteEnquiry,
  });
});
//Update
app.put('/api/enquiry-update/:id', async (req, res) => {
  let enquiryId = req.params.id;
  let { name, email, phone, message } = req.body;
  let UpdateEnquiry = {
    name: name,
    email: email,
    phone: phone,
    message: message,
  };
  let updateOne = await enquiryModel.updateOne(
    { _id: enquiryId },
    UpdateEnquiry,
  );
  res.send({
    status: 1,
    message: 'Updated Successfully',
    UpdateEnquiry,
  });
});
mongoose.connect(process.env.DB_URL).then(() => {
  console.log('Connected to MongoDb');

  app.listen(process.env.PORT, () => {
    console.log(`Server is Running on ${process.env.PORT}`);
  });
});
