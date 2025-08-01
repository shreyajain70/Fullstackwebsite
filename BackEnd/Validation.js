const Validator = require("validator");

const UserValidation = (req) => {
    const { FirstName, LastName, PhoneNumber, EmailId } = req.body;
    if (!FirstName || !LastName) {
        throw new Error("Names are not valid")
    }
    else if (!Validator.isEmail(EmailId)) {
        throw new Error("Email id not valid")
    }
}
module.exports = UserValidation;