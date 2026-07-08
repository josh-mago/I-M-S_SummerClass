const { add, subtract } = require("../math.js");

const result = () => {
    console.log("------------");
    console.log(add(50, 50));
    console.log("------------");
}

module.exports = { result };