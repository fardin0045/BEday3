const enquiryModel = require("../../models/enquiry.model");
let home = async (req, res) =>{
    res.send("Home Page");
}
let enquiryRead =  async (req, res) => {
  let enquiryList = await enquiryModel.find();
  res
    .status(200)
    .json({ status: 1, message: 'Enquiry list', data: enquiryList });
}
let enquiryInsert = async (req, res) => {
  let { name, email, phone, message } = req.body;
  let enquiry = new enquiryModel({
    name,
     email,
     phone,
      message,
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
} 

let enquiryDelete =  async (req, res) => {
  let enquiryId = req.params.id;
  let deleteEnquiry = await enquiryModel.deleteOne({ _id: enquiryId });
  res.send({
    status: 1,
    message: 'Deleted Successfully',
    deleteEnquiry,
  });
};

let enquiryUpdate = async (req, res) => {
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
};

module.exports ={home,enquiryRead,enquiryInsert,enquiryDelete,enquiryUpdate}