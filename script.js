const input = document.getElementById("wordInput");
const output = document.getElementById("output");

document.getElementById("palindromeBtn").addEventListener("click", findPalindromes);
document.getElementById("anagramBtn").addEventListener("click", findAnagrams);

// Normalize word
function normalizeWord(word){
return word.toLowerCase().trim();
}

// Check palindrome
function isPalindrome(word){

let normalized = normalizeWord(word);

let reversed = normalized.split('').reverse().join('');

return normalized === reversed && normalized !== "";

}

// Find palindromes
function findPalindromes(){

let words = input.value.split(",").map(w => w.trim()).filter(w => w !== "");

let palindromes = words.filter(word => isPalindrome(word));

if(palindromes.length === 0){

output.innerHTML = "<h3>No Palindromes Found</h3>";

}
else{

output.innerHTML = "<h3>Palindromes:</h3>" + palindromes.join(", ");

}

}

// Group anagrams
function groupAnagrams(words){

let groups = {};

words.forEach(word => {

let key = normalizeWord(word).split('').sort().join('');

if(!groups[key]){
groups[key] = [];
}

groups[key].push(word);

});

return groups;

}

// Find anagrams
function findAnagrams(){

let words = input.value.split(",").map(w => w.trim()).filter(w => w !== "");

let groups = groupAnagrams(words);

let result = "<h3>Anagram Groups:</h3>";

let found = false;

for(let key in groups){

if(groups[key].length > 1){

result += "<p>" + groups[key].join(", ") + "</p>";

found = true;

}

}

if(!found){
result += "<p>No Anagrams Found</p>";
}

output.innerHTML = result;

}
