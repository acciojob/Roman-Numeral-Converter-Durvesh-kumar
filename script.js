function convertToRoman(num) {
 // Write your code here
 let result = '';
 
 const romanNumerals = {
    0:['M', 1000],
    1:['D', 500],
    2:['C', 100],
    3:['L', 50],
    4:['X', 10],
    5:['V', 5],
    6:['I', 1]
 }

 for (const [numeral, value] of Object.values(romanNumerals)) {
    while (num >= value) {
        result += numeral;
        num -= value;
    }
 }
 return result.replace('DCCCC', 'CM')
          .replace('CCCC', 'CD')
          .replace('LXXXX', 'XC')
          .replace('XXXX', 'XL')
          .replace('VIIII', 'IX')
          .replace('IIII', 'IV');
}
// You can test your code by running the above function and printing it to console by pressing the run button at the top. To run it with input 36, uncomment the following line

// console.log(convertToRoman(36));




// do not edit below this line
module.exports = convertToRoman
