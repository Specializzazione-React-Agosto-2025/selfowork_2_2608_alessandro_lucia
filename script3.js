const specialChars = ["!", "@", "#", "$", "%", "&", "*"];
export const carspeciali =function specialCheck(password) {
    return specialChars.some(char => password.includes(char));
}