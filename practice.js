/*Node Js Practice Questions 
Crypto Tool js 
Takes input from command line 
Encrypts text with crypto.create Hash("sha256")
Output encrypted value 
*/
import readline from "readline";
import crypto from "crypto";
let text="";
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,
});
rl.question("Enter The Value For Hashing:",(text)=>{
    const randomvalues= crypto.randomBytes(8).toString("hex");
const hashvalue=crypto.createHash("sha256").update(text).digest("hex");
console.log(hashvalue);
rl.close();
})



