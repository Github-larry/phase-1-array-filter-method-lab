//Code your solution here
//findMatching
function findMatching(drivers, name) {
    return drivers.filter(driver => driver.toLowerCase() === name.toLowerCase());
}
// Takes an array of driver names and a string, returns names that start with the given letters
function fuzzyMatch(drivers, letters) {
    return drivers.filter(driver => driver.toLowerCase().startsWith(letters.toLowerCase()));
}

//matchName
//Takes an array of driver objects and a string, returns objects whose name matches exactly
function matchName(drivers, name) {
    return drivers.filter(driver => driver.name === name);
}

// Export the functions for testing
module.exports = { findMatching, fuzzyMatch, matchName };
