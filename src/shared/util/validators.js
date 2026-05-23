/*
This file is to provide the type of validation 
and check for the validation of the input from the user
*/

const VALIDATOR_TYPE_REQUIRE = 'REQUIRE'; //to check if the import is not empty
const VALIDATOR_TYPE_MINLENGTH = 'MINLENGTH'; //to check if the import is not less than the min length
const VALIDATOR_TYPE_MAXLENGTH = 'MAXLENGTH'; //to check if the import is not more than the max length
const VALIDATOR_TYPE_MIN = 'MIN'; //to check if the import is not less than the min value
const VALIDATOR_TYPE_MAX = 'MAX'; //to check if the import is not more than the max value
const VALIDATOR_TYPE_EMAIL = 'EMAIL'; //to check if the import is an email
const VALIDATOR_TYPE_FILE = 'FILE'; // to check if the import is a file

export const VALIDATOR_REQUIRE = () => ({ type: VALIDATOR_TYPE_REQUIRE });
export const VALIDATOR_FILE = () => ({ type: VALIDATOR_TYPE_FILE });
export const VALIDATOR_MINLENGTH = (val) => ({
  type: VALIDATOR_TYPE_MINLENGTH,
  val: val
});
export const VALIDATOR_MAXLENGTH = (val) => ({
  type: VALIDATOR_TYPE_MAXLENGTH,
  val: val
});
export const VALIDATOR_MIN = (val) => ({ type: VALIDATOR_TYPE_MIN, val: val });
export const VALIDATOR_MAX = (val) => ({ type: VALIDATOR_TYPE_MAX, val: val });
export const VALIDATOR_EMAIL = () => ({ type: VALIDATOR_TYPE_EMAIL });

export const validate = (value, validators) => {
  let isValid = true;
  for (const validator of validators) {
    if (validator.type === VALIDATOR_TYPE_REQUIRE) {
      isValid = isValid && value.trim().length > 0;
    }
    if (validator.type === VALIDATOR_TYPE_MINLENGTH) {
      isValid = isValid && value.trim().length >= validator.val;
    }
    if (validator.type === VALIDATOR_TYPE_MAXLENGTH) {
      isValid = isValid && value.trim().length <= validator.val;
    }
    if (validator.type === VALIDATOR_TYPE_MIN) {
      isValid = isValid && +value >= validator.val;
    }
    if (validator.type === VALIDATOR_TYPE_MAX) {
      isValid = isValid && +value <= validator.val;
    }
    if (validator.type === VALIDATOR_TYPE_EMAIL) {
      isValid = isValid && /^\S+@\S+\.\S+$/.test(value);
    }
  }
  return isValid;
};
